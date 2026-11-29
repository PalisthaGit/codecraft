'use client';

import { useState, useCallback, useRef, ReactNode } from 'react';

export interface CheckResult { ok: boolean; msg: string }

export interface DayData {
  day: number;
  emoji: string;
  title: string;
  language: 'HTML' | 'CSS' | 'JavaScript' | null;
  learn: string;
  exampleCode?: string;
  yourTurn: string;
  learnMoreUrl?: string;
  learnMoreLabel?: string;
  startingCode: string;
  solutionCode: string;
  tomorrow: string | null;
  tomorrowDay: number | null;
  check: (doc: Document) => CheckResult;
}

const FOOTER_LINKS = [
  ['Learn',   [['HTML Basics', '/html'], ['CSS Fundamentals', '/css'], ['JavaScript', '/javascript'], ['Blog', '/blog']]] ,
  ['Company', [['About', '/about'], ['Contact', '/contact']]],
  ['Legal',   [['Privacy Policy', '/privacy'], ['Terms of Use', '/terms']]],
] as const;

function AdventFooter() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: '#0d1117', fontFamily: 'var(--font-nunito, sans-serif)' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem', marginBottom: '2.5rem' }}>
          <div style={{ flex: 1, minWidth: '160px' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#f1f5f9' }}>CodingBanana</span>
            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#475569', lineHeight: 1.6, maxWidth: '200px' }}>
              Free, beginner-friendly tutorials for HTML, CSS, and JavaScript.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
            {FOOTER_LINKS.map(([group, items]) => (
              <div key={group as string}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6367ff', marginBottom: '0.75rem', marginTop: 0 }}>
                  {group}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(items as readonly (readonly [string, string])[]).map(([label, href]) => (
                    <li key={href}>
                      <a href={href} style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'none' }}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: '#334155', margin: 0 }}>© {new Date().getFullYear()} CodingBanana. All rights reserved.</p>
          <p style={{ fontSize: '0.75rem', color: '#334155', margin: 0 }}>Free for everyone. Always.</p>
        </div>
      </div>
    </footer>
  );
}

function Description({ data }: { data: DayData }) {
  return (
    <div style={{ color: '#c4c9e8', marginBottom: '1.5rem', lineHeight: 1.65, fontSize: '0.97rem' }}>
      <p style={{ margin: '0 0 0.75rem' }}>{data.learn}</p>
      {data.exampleCode && (
        <pre style={{
          background: '#10152a', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px', padding: '12px 14px', margin: '0 0 0.75rem',
          fontFamily: 'monospace', fontSize: '0.84rem', color: '#e2e8f0',
          overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
        }}>
          {data.exampleCode}
        </pre>
      )}
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong style={{ color: '#ffd700' }}>Your turn:</strong> {data.yourTurn}
      </p>
      {data.learnMoreUrl && (
        <p style={{ margin: '0.5rem 0 0' }}>
          <a href={data.learnMoreUrl} style={{ color: '#7dd3fc', textDecoration: 'underline' }}>
            Learn more: {data.learnMoreLabel ?? 'Read the tutorial'}
          </a>
        </p>
      )}
    </div>
  );
}

export default function DayPage({ data }: { data: DayData }) {
  const { day, emoji, title, language, solutionCode, startingCode, check, tomorrow, tomorrowDay } = data;

  const storageKey     = `advent2026-day-${String(day).padStart(2, '0')}`;
  const prevStorageKey = day > 1 ? `advent2026-day-${String(day - 1).padStart(2, '0')}` : null;

  const [code, setCode] = useState<string>(() => {
    if (typeof window === 'undefined') return startingCode;
    if (day === 1) return '';
    const saved = prevStorageKey ? localStorage.getItem(prevStorageKey) : null;
    return saved ?? startingCode;
  });

  const PLACEHOLDER = '<body style="background:#06082a;color:rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:sans-serif;font-size:0.9rem">Press ▶ Run to see your output</body>';

  const [outputHtml, setOutputHtml] = useState('');
  const [feedback, setFeedback]     = useState<CheckResult | null>(null);
  const outputRef = useRef<HTMLIFrameElement>(null);

  const lineCount = Math.max(code.split('\n').length, 10);
  const langLabel = language ?? 'HTML';

  const handleRun = useCallback(() => {
    localStorage.setItem(storageKey, code);
    setOutputHtml(code);
    setFeedback(null);
  }, [code, storageKey]);

  const handleCheck = useCallback(() => {
    if (day === 24) {
      setFeedback({ ok: true, msg: 'You learned HTML, CSS and JavaScript, and made something real for someone you love. Merry Christmas! 🎄' });
      return;
    }
    const doc = outputRef.current?.contentDocument;
    if (!doc || !doc.body || doc.body.innerHTML.trim() === '') {
      setFeedback({ ok: false, msg: 'Press ▶ Run first so there is output to check.' });
      return;
    }
    setFeedback(check(doc));
  }, [check, day]);

  const handleSolution = useCallback(() => {
    setCode(solutionCode);
    setOutputHtml(solutionCode);
    setFeedback(null);
    localStorage.setItem(storageKey, solutionCode);
  }, [solutionCode, storageKey]);

  return (
    <>
      <style>{`
        .adv-copy:hover  { background: rgba(255,255,255,0.14) !important; }
        .adv-run:hover   { background: #15803d !important; }
        .adv-check:hover { background: #b91c1c !important; }
        .adv-sol:hover   { background: rgba(255,215,0,0.12) !important; }
        .adv-editor { caret-color: #7dd3fc; tab-size: 2; }
        .adv-editor::selection { background: rgba(99,103,255,0.35); }
      `}</style>

      <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg,#020209 0%,#05051a 25%,#08082a 55%,#0d1b3e 85%,#0a1428 100%)', color: 'white', padding: '2.25rem 1rem 0', fontFamily: 'var(--font-nunito, sans-serif)' }}>
        <div style={{ maxWidth: '660px', margin: '0 auto' }}>

          {/* Back link */}
          <a href="/advent-calendar" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            ← Advent Calendar
          </a>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.9rem', flexWrap: 'wrap' }}>
            <span style={{ background: '#ffd700', color: '#1a0a00', borderRadius: '20px', padding: '4px 14px', fontWeight: 800, fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
              DAY {day} OF 24
            </span>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,5vw,1.9rem)', fontWeight: 900 }}>
              {emoji} {title}
            </h1>
          </div>

          <Description data={data} />

          {/* Target Output */}
          <p style={{ color: '#7dd3fc', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 0.45rem' }}>
            Target Output
          </p>
          <div style={{ marginBottom: '1.5rem' }}>
            <iframe
              srcDoc={solutionCode}
              sandbox="allow-scripts allow-same-origin"
              style={{ width: '100%', height: '400px', border: '2px dashed rgba(255,255,255,0.25)', borderRadius: '12px', display: 'block' }}
              title="Target output"
            />
          </div>

          {/* Code editor */}
          <div style={{ background: '#10152a', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.09em', color: '#7dd3fc' }}>{langLabel}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="adv-copy" onClick={() => navigator.clipboard?.writeText(code)} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', color: '#c4c9e8', borderRadius: '6px', padding: '4px 11px', cursor: 'pointer', fontSize: '0.78rem', fontFamily: 'inherit' }}>
                  📋 Copy
                </button>
                <button className="adv-run" onClick={handleRun} style={{ background: '#16a34a', border: 'none', color: 'white', borderRadius: '6px', padding: '4px 14px', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem', fontFamily: 'inherit' }}>
                  ▶ Run
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', fontFamily: 'monospace', fontSize: '0.88rem' }}>
              <div style={{ padding: '12px 10px 12px 16px', color: 'rgba(255,255,255,0.28)', userSelect: 'none', lineHeight: '1.65', textAlign: 'right', minWidth: '34px' }}>
                {Array.from({ length: lineCount }, (_, i) => <div key={i}>{i + 1}</div>)}
              </div>
              <textarea
                className="adv-editor"
                value={code}
                onChange={e => setCode(e.target.value)}
                spellCheck={false}
                rows={lineCount}
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#e2e8f0', padding: '12px 16px 12px 6px', lineHeight: '1.65', resize: 'vertical', fontFamily: 'monospace', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          {/* Output */}
          <p style={{ color: '#4ade80', fontWeight: 700, fontSize: '1rem', margin: '0 0 0.45rem' }}>Output</p>
          <div style={{ marginBottom: '1.5rem' }}>
            <iframe
              ref={outputRef}
              srcDoc={outputHtml || PLACEHOLDER}
              sandbox="allow-scripts allow-same-origin"
              style={{ width: '100%', height: '400px', border: '2px dashed rgba(255,255,255,0.25)', borderRadius: '12px', display: 'block' }}
              title="Your output"
            />
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <button className="adv-check" onClick={handleCheck} style={{ background: '#dc2626', border: 'none', color: 'white', borderRadius: '10px', padding: '12px 22px', cursor: 'pointer', fontWeight: 700, fontSize: '1rem', fontFamily: 'inherit' }}>
              Check my answer
            </button>
            <button className="adv-sol" onClick={handleSolution} style={{ background: 'transparent', border: '2px solid #ffd700', color: '#ffd700', borderRadius: '10px', padding: '12px 22px', cursor: 'pointer', fontWeight: 700, fontSize: '1rem', fontFamily: 'inherit' }}>
              Show solution
            </button>
          </div>

          {feedback && (
            <div style={{ padding: '11px 16px', borderRadius: '10px', marginBottom: '1rem', background: feedback.ok ? 'rgba(74,222,128,0.12)' : 'rgba(239,68,68,0.12)', border: `1px solid ${feedback.ok ? '#4ade80' : '#ef4444'}`, color: feedback.ok ? '#4ade80' : '#f87171', fontWeight: 600, fontSize: '0.95rem' }}>
              {feedback.msg}
            </div>
          )}

          {/* Next day teaser */}
          {(tomorrow || tomorrowDay) && (
            <div style={{ textAlign: 'center', marginTop: '2.5rem', marginBottom: '2.5rem' }}>
              {tomorrow && (
                <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '1rem', fontSize: '0.95rem' }}>
                  {tomorrow}
                </p>
              )}
              {tomorrowDay && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '20px', padding: '10px 24px', color: 'rgba(255,255,255,0.45)', fontSize: '0.92rem', fontWeight: 600 }}>
                  🔒 Day {tomorrowDay} opens Dec {tomorrowDay}
                </div>
              )}
            </div>
          )}

        </div>
        <AdventFooter />
      </div>
    </>
  );
}
