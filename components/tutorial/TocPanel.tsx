"use client";

import { useState, useEffect, useRef } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

export default function TocPanel({ headings }: { headings: Heading[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (headings.length === 0) return null;

  return (
    <div ref={ref} className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-2">
      {/* Panel */}
      {open && (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl shadow-xl w-52 p-4 mb-1 max-h-[70vh] overflow-y-auto">
          <p className="text-[0.68rem] font-bold text-[#64748b] uppercase tracking-widest mb-3">
            On this page
          </p>
          <ul className="space-y-1">
            {headings.map((h) => (
              <li
                key={h.id}
                style={{ paddingLeft: h.level === 3 ? "10px" : "0" }}
              >
                <a
                  href={`#${h.id}`}
                  onClick={() => setOpen(false)}
                  className={`block text-[0.8rem] leading-snug py-0.5 hover:text-[#6367ff] transition-colors truncate ${
                    h.level === 2
                      ? "text-[#0f172a] font-semibold"
                      : "text-[#64748b] font-normal"
                  }`}
                >
                  {h.level === 3 && (
                    <span className="text-[#c9beff] mr-1">›</span>
                  )}
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle table of contents"
        className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md border transition-all ${
          open
            ? "bg-[#6367ff] border-[#6367ff] text-white"
            : "bg-white border-[#e5e7eb] text-[#64748b] hover:border-[#6367ff] hover:text-[#6367ff]"
        }`}
      >
        <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
          <line x1="0" y1="1" x2="15" y2="1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="6.5" x2="11" y2="6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="12" x2="13" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
