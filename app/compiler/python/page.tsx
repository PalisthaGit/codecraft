"use client";
/*
 * Python Compiler page
 *
 * Lets visitors write and run Python in the browser — no server, no backend.
 * Python is executed by Skulpt (a JavaScript implementation of Python).
 *
 * Architecture (how execution works)
 * ───────────────────────────────────
 * We run Skulpt inside a Web Worker (/js/skulpt/skulpt-worker.js) so the
 * browser's main thread — and therefore the page UI — stays responsive even
 * when the user's code has an infinite loop.
 *
 * Message flow:
 *   Main  →  Worker  :  { type:'run', code }
 *   Worker →  Main   :  { type:'output', text }   — each print() call
 *                        { type:'input',  prompt } — Python called input()
 *                        { type:'done'  }           — code finished OK
 *                        { type:'timeout' }          — exceeded 5-second limit
 *                        { type:'error', message }   — Python exception
 *   Main  →  Worker  :  { type:'input-response', value } — user typed input
 *
 * When an execution finishes (or is aborted), we terminate the Worker so a
 * fresh one is created on the next Run — this guarantees clean state.
 *
 * Layout (mirrors the HTML compiler)
 * ────────────────────────────────────
 *   Brand bar   — CodingBanana logo + "Python Compiler" subtitle
 *   Toolbar     — Run / Clear  |  Output label  |  Dark toggle
 *   Split panes — editor (left), output (right), draggable divider
 *   Note bar    — brief description of supported features
 *
 * On mobile, the two panes become CODE / OUTPUT tabs.
 */

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";

// ── Starter code ──────────────────────────────────────────────────────────────
const DEFAULT_CODE = `# Type your Python code here and press Run (or Ctrl+Enter)
print("Hello, World!")
`;

// Each printed chunk has a kind so we can colour errors red.
type OutputChunk = { kind: "text" | "error"; text: string };

// ── Escape helper ─────────────────────────────────────────────────────────────
function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ── Python syntax highlighter ─────────────────────────────────────────────────
// Same color tokens as the JS highlighter in the HTML compiler.
function highlightPython(code: string, dark: boolean) {
  const C = dark
    ? { keyword: "#c792ea", string: "#c3e88d", comment: "#546e7a", number: "#f78c6c", text: "#e2e8f0" }
    : { keyword: "#7c3aed", string: "#166534", comment: "#9ca3af", number: "#b45309", text: "#1e293b" };

  const KEYWORDS = new Set([
    "and","as","assert","async","await","break","class","continue","def",
    "del","elif","else","except","finally","for","from","global","if",
    "import","in","is","lambda","nonlocal","not","or","pass","raise",
    "return","try","while","with","yield","True","False","None","print",
  ]);

  let result = "";
  let i = 0;

  while (i < code.length) {
    // Single-line comment
    if (code[i] === "#") {
      const end = code.indexOf("\n", i);
      const chunk = end === -1 ? code.slice(i) : code.slice(i, end);
      result += `<span style="color:${C.comment};font-style:italic">${esc(chunk)}</span>`;
      i += chunk.length;
    // Triple-quoted strings
    } else if (code.slice(i, i + 3) === '"""' || code.slice(i, i + 3) === "'''") {
      const q = code.slice(i, i + 3);
      let str = q; i += 3;
      while (i < code.length && code.slice(i, i + 3) !== q) str += code[i++];
      if (i < code.length) { str += q; i += 3; }
      result += `<span style="color:${C.string}">${esc(str)}</span>`;
    // Single-quoted strings
    } else if (code[i] === '"' || code[i] === "'") {
      const q = code[i];
      let str = q; i++;
      while (i < code.length && code[i] !== q && code[i] !== "\n") {
        if (code[i] === "\\") str += code[i++];
        str += code[i++];
      }
      if (i < code.length && code[i] === q) { str += q; i++; }
      result += `<span style="color:${C.string}">${esc(str)}</span>`;
    // Identifiers / keywords
    } else if (/[a-zA-Z_]/.test(code[i])) {
      let word = "";
      while (i < code.length && /[a-zA-Z0-9_]/.test(code[i])) word += code[i++];
      result += KEYWORDS.has(word)
        ? `<span style="color:${C.keyword}">${esc(word)}</span>`
        : esc(word);
    // Numbers
    } else if (/[0-9]/.test(code[i])) {
      let num = "";
      while (i < code.length && /[0-9._]/.test(code[i])) num += code[i++];
      result += `<span style="color:${C.number}">${esc(num)}</span>`;
    } else {
      result += esc(code[i++]);
    }
  }
  return result;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function PythonCompilerPage() {

  // ── Code + output state ──────────────────────────────────────────────────
  const [code, setCode]           = useState(DEFAULT_CODE);
  const [highlighted, setHighlighted] = useState("");
  const [output, setOutput]       = useState<OutputChunk[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // ── UI state ─────────────────────────────────────────────────────────────
  const [dark, setDark]           = useState(true);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [isMobile, setIsMobile]   = useState(false);
  const [mobileTab, setMobileTab] = useState<"code" | "output">("code");

  // ── input() state ────────────────────────────────────────────────────────
  // When Python calls input("prompt"), we show an <input> field here.
  const [waitingForInput, setWaitingForInput] = useState(false);
  const [inputValue, setInputValue]           = useState("");

  // ── Refs ──────────────────────────────────────────────────────────────────
  const textareaRef     = useRef<HTMLTextAreaElement>(null);
  const inputRef        = useRef<HTMLTextAreaElement>(null);


  // We keep a ref copy of the output so the Worker message handler can append
  // to it without reading stale React state.
  const outputBufRef = useRef<OutputChunk[]>([]);

  // The active Worker instance — we keep a ref so we can terminate it.
  const workerRef = useRef<Worker | null>(null);

  // ── Resizable split pane (desktop) ───────────────────────────────────────
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Colour tokens — same palette as the HTML compiler ────────────────────
  const editorBg = dark ? "#0d1117" : "#f8fafc";
  const surface  = dark ? "#1e293b" : "#ffffff";
  const border   = dark ? "#334155" : "#e5e7eb";
  const text     = dark ? "#e2e8f0" : "#0f172a";
  const subtext  = dark ? "#94a3b8" : "#64748b";

  // Editor typography — same as the HTML compiler
  const FONT      = "'JetBrains Mono', monospace";
  const FONT_SIZE = "14px";
  const LINE_H    = "1.8";
  const PAD       = "20px";

  // ── Mobile detection ──────────────────────────────────────────────────────
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // ── Syntax highlight whenever code or theme changes ───────────────────────
  useEffect(() => {
    setHighlighted(highlightPython(code, dark));
  }, [code, dark]);

  // ── Resizable divider (desktop) ───────────────────────────────────────────
  const onDividerMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const onMove = (ev: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.min(Math.max(pct, 20), 80));
    };
    const onUp = () => {
      setDragging(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, []);

  // ── Auto-focus the input field when Python calls input() ──────────────────
  useEffect(() => {
    if (waitingForInput) inputRef.current?.focus();
  }, [waitingForInput]);

  // ── Ctrl+Enter shortcut ───────────────────────────────────────────────────
  // We bridge via a custom DOM event so the keydown handler always calls the
  // latest version of runCode without stale closure captures.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !waitingForInput) {
        e.preventDefault();
        document.dispatchEvent(new CustomEvent("py-run"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [waitingForInput]);

  // ── Run Python code ───────────────────────────────────────────────────────
  const runCode = useCallback(() => {
    if (isRunning) return;

    // Reset state before each run
    outputBufRef.current = [];
    setOutput([]);
    setIsRunning(true);
    setWaitingForInput(false);
    setInputValue("");

    // On mobile, switch to the Output tab so the user sees results
    if (isMobile) setMobileTab("output");

    // Helper used in the Worker message handler below.
    // Appends a chunk to the buffer and triggers a re-render.
    function push(kind: OutputChunk["kind"], txt: string) {
      outputBufRef.current = [...outputBufRef.current, { kind, text: txt }];
      setOutput([...outputBufRef.current]);
    }

    // Create a fresh Worker for this run.
    // The Worker loads Skulpt via importScripts (cached after first run)
    // and runs Python in a separate OS thread, keeping the UI responsive.
    const worker = new Worker("/js/skulpt/skulpt-worker.js");
    workerRef.current = worker;

    // Handle messages back from the Worker
    worker.onmessage = (e: MessageEvent) => {
      const msg = e.data;

      if (msg.type === "output") {
        // A print() call produced text
        push("text", msg.text);

      } else if (msg.type === "input") {
        // Python called input("prompt") — show the prompt text and input field
        if (msg.prompt) push("text", msg.prompt);
        setWaitingForInput(true);

      } else if (msg.type === "done") {
        // Code finished successfully
        setIsRunning(false);
        setWaitingForInput(false);
        worker.terminate();
        workerRef.current = null;

      } else if (msg.type === "timeout") {
        // Execution ran for more than 5 seconds (infinite loop or slow code)
        push("error",
          "\n⏱ Stopped: script ran for more than 5 seconds.\n" +
          "Tip: check for an infinite loop — e.g. 'while True: pass'.\n"
        );
        setIsRunning(false);
        setWaitingForInput(false);
        worker.terminate();
        workerRef.current = null;

      } else if (msg.type === "error") {
        // Python threw an exception (SyntaxError, NameError, etc.)
        push("error", "\n" + msg.message + "\n");
        setIsRunning(false);
        setWaitingForInput(false);
        worker.terminate();
        workerRef.current = null;
      }
    };

    // Start execution
    worker.postMessage({ type: "run", code });
  }, [isRunning, code, isMobile]);

  // Listen for the custom Ctrl+Enter bridge event
  useEffect(() => {
    const run = () => runCode();
    document.addEventListener("py-run", run);
    return () => document.removeEventListener("py-run", run);
  }, [runCode]);

  // ── Submit user's answer to Python's input() ──────────────────────────────
  const submitInput = useCallback(() => {
    const val = inputValue;
    setInputValue("");
    setWaitingForInput(false);

    // Echo what the user typed as a line in the output (mimics a real terminal)
    outputBufRef.current = [...outputBufRef.current, { kind: "text", text: val + "\n" }];
    setOutput([...outputBufRef.current]);

    // Forward the value to the Worker so Skulpt's input() Promise resolves
    workerRef.current?.postMessage({ type: "input-response", value: val });
  }, [inputValue]);

  // ── Clear the editor ──────────────────────────────────────────────────────
  const clearEditor = useCallback(() => {
    setCode("");
    textareaRef.current?.focus();
  }, []);

  // ── Clear the output ──────────────────────────────────────────────────────
  const clearOutput = useCallback(() => {
    outputBufRef.current = [];
    setOutput([]);
  }, []);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      background: dark ? "#0f172a" : "#f8fafc",
      color: text,
      fontFamily: "Nunito, sans-serif",
      overflow: "hidden",
      maxWidth: "100vw",
    }}>

      {/* ── CSS animation for the spinning loader ── */}
      <style>{`@keyframes py-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* Brand bar                                                           */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div style={{
        padding: isMobile ? "12px 16px" : "16px 28px",
        background: dark ? "#0d1117" : "#ffffff",
        borderBottom: `1px solid ${border}`,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        minWidth: 0,
      }}>

        {/* Hamburger button */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{
            display: "flex", flexDirection: "column", gap: "5px",
            background: "transparent", border: "none", cursor: "pointer",
            padding: "4px", flexShrink: 0,
          }}
        >
          <span style={{ display: "block", width: "22px", height: "2px", background: subtext, borderRadius: "2px" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: subtext, borderRadius: "2px" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: subtext, borderRadius: "2px" }} />
        </button>

        {/* Logo + subtitle */}
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
            {/* Code bracket icon — same style as the HTML compiler */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6367ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <span style={{
              fontWeight: 800,
              fontSize: isMobile ? "18px" : "22px",
              color: text,
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}>
              CodingBanana
            </span>
          </div>
          <span style={{ fontSize: "12px", fontWeight: 600, color: subtext, whiteSpace: "nowrap" }}>
            Python Compiler
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* Slide-in sidebar menu                                               */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Semi-transparent backdrop — clicking closes the menu */}
      <div
        onClick={() => setMenuOpen(false)}
        style={{
          position: "fixed", inset: 0, zIndex: 40,
          background: "rgba(0,0,0,0.5)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.3s",
        }}
      />

      {/* Sidebar panel */}
      <div style={{
        position: "fixed", top: 0, left: 0, zIndex: 50,
        width: "256px", height: "100%",
        background: "#ffffff",
        boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
        display: "flex", flexDirection: "column",
        transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s ease-in-out",
      }}>

        {/* Sidebar header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: "64px", padding: "0 16px",
          borderBottom: "1px solid #e5e7eb", flexShrink: 0,
        }}>
          <span style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a" }}>CodingBanana</span>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: "8px", color: "#64748b" }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Sidebar nav */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "24px 16px" }}>

          {/* Back to home */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            style={{ display: "block", marginBottom: "24px", fontSize: "12px", fontWeight: 600, color: "#64748b", textDecoration: "none" }}
          >
            ← Home
          </Link>

          {/* Compilers section */}
          <p style={{ padding: "0 12px", marginBottom: "8px", fontSize: "11px", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6367ff" }}>
            Compilers
          </p>
          <ul style={{ listStyle: "none", margin: "0 0 24px 0", padding: 0 }}>
            <li>
              <Link
                href="/compiler/html"
                onClick={() => setMenuOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "6px", fontSize: "14px", fontWeight: 500, color: "#374151", textDecoration: "none" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f8fafc"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", border: "1.5px solid #d1d5db", flexShrink: 0, display: "inline-block" }} />
                HTML CSS JS
              </Link>
            </li>
            <li>
              <Link
                href="/compiler/python"
                onClick={() => setMenuOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "6px", fontSize: "14px", fontWeight: 600, background: "#6367ff14", color: "#6367ff", textDecoration: "none" }}
              >
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#6367ff", flexShrink: 0, display: "inline-block" }} />
                Python (this page)
              </Link>
            </li>
          </ul>

          {/* Tutorials section */}
          <p style={{ padding: "0 12px", marginBottom: "8px", fontSize: "11px", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6367ff" }}>
            Tutorials
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {[
              { href: "/html",       label: "HTML Basics"      },
              { href: "/css",        label: "CSS Fundamentals" },
              { href: "/javascript", label: "JavaScript"       },
            ].map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ display: "block", padding: "8px 12px", borderRadius: "6px", fontSize: "14px", fontWeight: 500, color: "#374151", textDecoration: "none" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f8fafc"; (e.currentTarget as HTMLElement).style.color = "#0f172a"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* Desktop toolbar  — Run / Clear  |  Output label  |  Dark toggle    */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {!isMobile && (
        <div style={{
          display: "flex", alignItems: "center", height: "52px",
          background: surface, borderBottom: `1px solid ${border}`,
          flexShrink: 0,
        }}>
          {/* Left half — editor controls */}
          <div style={{
            flex: 1, display: "flex", alignItems: "center",
            justifyContent: "space-between",
            borderRight: `1px solid ${border}`,
            padding: "0 16px",
          }}>
            <span style={{ fontSize: "12px", fontWeight: 700, color: subtext, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Python
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              {/* Run button — disabled while code is executing */}
              <button
                onClick={runCode}
                disabled={isRunning}
                title="Run (Ctrl+Enter)"
                style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  background: isRunning ? "#6367ff99" : "#6367ff",
                  color: "white", border: "none", borderRadius: "8px",
                  padding: "6px 18px",
                  cursor: isRunning ? "not-allowed" : "pointer",
                  fontSize: "13px", fontWeight: 700, fontFamily: "inherit",
                }}
              >
                {isRunning ? (
                  /* Spinner visible while code is executing */
                  <>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style={{ animation: "py-spin 0.8s linear infinite" }}>
                      <path d="M12 2a10 10 0 0 1 10 10h-2a8 8 0 0 0-8-8V2z" />
                    </svg>
                    Running…
                  </>
                ) : (
                  <>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>
                    Run
                  </>
                )}
              </button>

              {/* Clear editor */}
              <button
                onClick={clearEditor}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  fontSize: "12px", fontWeight: 600, color: subtext,
                  background: dark ? "#334155" : "#f1f5f9",
                  border: `1px solid ${border}`, borderRadius: "7px",
                  padding: "5px 10px", cursor: "pointer", fontFamily: "inherit",
                }}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Right half — output controls */}
          <div style={{
            flex: 1, display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
          }}>
            <span style={{ fontSize: "13px", fontWeight: 700, color: subtext, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Output
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                onClick={clearOutput}
                style={{ fontSize: "12px", fontWeight: 600, color: subtext, background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
              >
                Clear output
              </button>
              {/* Dark / Light mode toggle */}
              <button
                onClick={() => setDark(d => !d)}
                style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  background: dark ? "#334155" : "#f1f5f9",
                  border: `1px solid ${border}`, borderRadius: "8px",
                  padding: "5px 12px", cursor: "pointer",
                  fontSize: "12px", fontWeight: 700, color: subtext, fontFamily: "inherit",
                }}
              >
                {dark
                  ? <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>Light</>
                  : <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>Dark</>
                }
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* Mobile tab bar   CODE | OUTPUT | Dark toggle                        */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {isMobile && (
        <div style={{
          display: "flex", alignItems: "center",
          background: surface, borderBottom: `1px solid ${border}`,
          flexShrink: 0,
        }}>
          {(["code", "output"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setMobileTab(tab)}
              style={{
                flex: 1, height: "48px",
                background: "transparent", border: "none",
                borderBottom: mobileTab === tab ? "2px solid #6367ff" : "2px solid transparent",
                color: mobileTab === tab ? "#6367ff" : subtext,
                fontSize: "12px", fontWeight: 700, cursor: "pointer",
                fontFamily: "inherit", textTransform: "uppercase", letterSpacing: "0.06em",
              }}
            >
              {tab}
            </button>
          ))}
          {/* Dark/Light toggle */}
          <button
            onClick={() => setDark(d => !d)}
            style={{
              display: "flex", alignItems: "center",
              background: "transparent", border: "none",
              borderLeft: `1px solid ${border}`,
              height: "48px", padding: "0 14px",
              cursor: "pointer", fontSize: "12px", fontWeight: 700,
              color: subtext, fontFamily: "inherit", flexShrink: 0,
            }}
          >
            {dark
              ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            }
          </button>
        </div>
      )}

      {/* Mobile action buttons — shown only on the Code tab */}
      {isMobile && mobileTab === "code" && (
        <div style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "8px 12px",
          background: surface, borderBottom: `1px solid ${border}`,
          flexShrink: 0,
        }}>
          <button
            onClick={runCode}
            disabled={isRunning}
            style={{
              display: "flex", alignItems: "center", gap: "5px",
              background: isRunning ? "#6367ff99" : "#6367ff",
              color: "white", border: "none", borderRadius: "8px",
              padding: "7px 18px",
              cursor: isRunning ? "not-allowed" : "pointer",
              fontSize: "13px", fontWeight: 700, fontFamily: "inherit", flexShrink: 0,
            }}
          >
            {isRunning ? "Running…" : (
              <><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg> Run</>
            )}
          </button>
          <button
            onClick={clearEditor}
            style={{
              fontSize: "12px", fontWeight: 600, color: subtext,
              background: dark ? "#334155" : "#f1f5f9",
              border: `1px solid ${border}`, borderRadius: "7px",
              padding: "7px 10px", cursor: "pointer", fontFamily: "inherit", flexShrink: 0,
            }}
          >
            Clear
          </button>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* Split panes                                                         */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        ref={containerRef}
        style={{
          flex: 1, display: "flex",
          flexDirection: isMobile ? "column" : "row",
          overflow: "hidden", minHeight: 0,
        }}
      >

        {/* ── Editor pane ─────────────────────────────────────────────── */}
        <div style={{
          width: isMobile ? "100%" : `${splitPct}%`,
          flexGrow: isMobile ? 1 : 0,
          flexShrink: 0,
          display: isMobile && mobileTab === "output" ? "none" : "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}>
          {/*
           * Overlay editor: a <pre> with syntax-highlighted HTML sits behind a
           * transparent <textarea> so the user can type normally while seeing colors.
           * Same technique as the HTML compiler. Tab inserts 4 spaces (Python convention).
           */}
          <div style={{ position: "relative", flex: 1, overflow: "hidden", background: editorBg }}>
            {/* Highlighted layer — pointer-events:none so clicks fall through to textarea */}
            <pre
              aria-hidden
              style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                margin: 0, padding: PAD,
                fontFamily: FONT, fontSize: FONT_SIZE, fontWeight: 600, lineHeight: LINE_H,
                background: "transparent", color: text,
                overflow: "scroll", scrollbarWidth: "none",
                whiteSpace: "pre-wrap", wordWrap: "break-word",
                pointerEvents: "none", boxSizing: "border-box",
              }}
              dangerouslySetInnerHTML={{ __html: highlighted + "\n" }}
            />
            {/* Editable layer — transparent text so highlights show through */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={e => setCode(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const s = e.currentTarget.selectionStart;
                  const newVal = code.slice(0, s) + "    " + code.slice(e.currentTarget.selectionEnd);
                  setCode(newVal);
                  setTimeout(() => {
                    if (textareaRef.current) {
                      textareaRef.current.selectionStart = s + 4;
                      textareaRef.current.selectionEnd   = s + 4;
                    }
                  }, 0);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  const s = e.currentTarget.selectionStart;
                  const textBefore = code.slice(0, s);
                  const lastNewline = textBefore.lastIndexOf("\n");
                  const currentLine = textBefore.slice(lastNewline + 1);
                  const indent = currentLine.match(/^(\s*)/)?.[1] ?? "";
                  const extraIndent = currentLine.trimEnd().endsWith(":") ? "    " : "";
                  const insertion = "\n" + indent + extraIndent;
                  const newVal = code.slice(0, s) + insertion + code.slice(e.currentTarget.selectionEnd);
                  setCode(newVal);
                  setTimeout(() => {
                    if (textareaRef.current) {
                      const newPos = s + insertion.length;
                      textareaRef.current.selectionStart = newPos;
                      textareaRef.current.selectionEnd   = newPos;
                    }
                  }, 0);
                }
              }}
              spellCheck={false}
              style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                width: "100%", height: "100%",
                margin: 0, padding: PAD,
                fontFamily: FONT, fontSize: FONT_SIZE, fontWeight: 600, lineHeight: LINE_H,
                background: "transparent", color: "transparent",
                caretColor: dark ? "#e2e8f0" : "#1e293b",
                border: "none", outline: "none", resize: "none",
                whiteSpace: "pre-wrap", wordWrap: "break-word",
                overflowY: "scroll", overflowX: "hidden",
                boxSizing: "border-box", tabSize: 4,
              }}
            />
          </div>
        </div>

        {/* ── Resizable divider (desktop only) ───────────────────────── */}
        {!isMobile && (
          <div
            onMouseDown={onDividerMouseDown}
            style={{
              width: "5px", flexShrink: 0,
              background: border, cursor: "col-resize",
              position: "relative", zIndex: 10,
              transition: "background 0.15s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#6367ff"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = border; }}
          >
            {/* Three dots to hint it is draggable */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", gap: "4px", pointerEvents: "none" }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#64748b", display: "block" }} />
              ))}
            </div>
          </div>
        )}

        {/* ── Output pane ─────────────────────────────────────────────── */}
        <div style={{
          flex: 1,
          display: isMobile && mobileTab === "code" ? "none" : "flex",
          flexDirection: "column",
          borderTop: isMobile ? `1px solid ${border}` : "none",
          overflow: "hidden",
          background: editorBg,
          position: "relative",
        }}>
          {/*
           * Scrollable output area.
           * Errors are shown in red (#f87171); normal output in the editor colour.
           */}
          <div style={{
            flex: 1, overflowY: isMobile ? "auto" : "hidden",
            padding: PAD,
            fontFamily: FONT, fontSize: FONT_SIZE, lineHeight: LINE_H,
            pointerEvents: dragging ? "none" : "auto",
          }}>

            {/* Placeholder shown when nothing has been run yet */}
            {output.length === 0 && !isRunning && !waitingForInput && (
              <span style={{ color: subtext }}>
                # Output will appear here when you run the code
              </span>
            )}

            {/* Render each output chunk */}
            {output.map((chunk, i) => (
              <span
                key={i}
                style={{
                  color: chunk.kind === "error" ? "#f87171" : text,
                  whiteSpace: "pre-wrap",
                  display: "inline",
                }}
              >
                {chunk.text}
              </span>
            ))}

            {/*
             * Inline input field — appears when Python calls input().
             * Styled to blend into the monospace output so it looks like a
             * terminal prompt.  Purple colour makes it easy to spot.
             */}
            {waitingForInput && (
              <textarea
                ref={inputRef}
                value={inputValue}
                rows={1}
                onChange={e => {
                  setInputValue(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = e.target.scrollHeight + "px";
                }}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    submitInput();
                  }
                }}
                style={{
                  display: "inline-block",
                  verticalAlign: "top",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  resize: "none",
                  overflow: "hidden",
                  color: "#6367ff",
                  caretColor: "#6367ff",
                  fontFamily: FONT,
                  fontSize: FONT_SIZE,
                  lineHeight: LINE_H,
                  minWidth: "180px",
                  width: "80%",
                  padding: "0 2px",
                }}
              />
            )}


          </div>

          {/* Overlay to block mouse events while the divider is being dragged */}
          {dragging && (
            <div style={{ position: "absolute", inset: 0, zIndex: 20, cursor: "col-resize" }} />
          )}
        </div>
      </div>


    </div>
  );
}
