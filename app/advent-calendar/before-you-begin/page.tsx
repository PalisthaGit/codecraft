'use client';

import { ADVENT_DAYS } from '@/data/adventDays';

const FOOTER_LINKS = [
  ['Learn',   [['HTML Basics', '/html'], ['CSS Fundamentals', '/css'], ['JavaScript', '/javascript'], ['Blog', '/blog']]],
  ['Company', [['About', '/about'], ['Contact', '/contact']]],
  ['Legal',   [['Privacy Policy', '/privacy'], ['Terms of Use', '/terms']]],
] as const;

function isDecemberOrLater(): boolean {
  if (typeof window === 'undefined') return false;
  return new Date().getMonth() === 11;
}

export default function BeforeYouBeginPage() {
  const day1Open = isDecemberOrLater() && new Date().getDate() >= 1;
  const finalCard = ADVENT_DAYS[22].solutionCode;

  return (
    <>
      <style>{`
        .byb-btn-primary:hover { opacity: 0.88; }
      `}</style>

      <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg,#020209 0%,#05051a 25%,#08082a 55%,#0d1b3e 85%,#0a1428 100%)', color: 'white', padding: '2.25rem 1rem 0', fontFamily: 'var(--font-nunito, sans-serif)' }}>
        <div style={{ maxWidth: '660px', margin: '0 auto' }}>

          <a href="/advent-calendar" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            ← Advent Calendar
          </a>

          {/* Badge + title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.9rem', flexWrap: 'wrap' }}>
            <span style={{ background: '#ffd700', color: '#1a0a00', borderRadius: '20px', padding: '4px 14px', fontWeight: 800, fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
              BEFORE YOU BEGIN
            </span>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem,5vw,1.9rem)', fontWeight: 900 }}>
              🎄 Build your own Christmas card in 24 days
            </h1>
          </div>

          {/* Description */}
          <div style={{ color: '#c4c9e8', marginBottom: '1.75rem', lineHeight: 1.7, fontSize: '0.97rem' }}>
            <p style={{ margin: '0 0 0.75rem' }}>
              On December 24 you&apos;ll have made this card, from an empty file, by yourself.
            </p>
            <p style={{ margin: '0 0 0.75rem' }}>
              You&apos;ll learn 3 languages: <strong style={{ color: 'white' }}>HTML</strong> for what&apos;s on the page (Days 1–3),{' '}
              <strong style={{ color: 'white' }}>CSS</strong> for how it looks (Days 4–14), and{' '}
              <strong style={{ color: 'white' }}>JavaScript</strong> for what it does (Days 15–23).{' '}
              On Day 24 you send it to someone.
            </p>
            <p style={{ margin: '0 0 0.75rem' }}>
              One door a day, about 10 minutes. Every day you add to the same card, and your code is saved for tomorrow.{' '}
              No experience needed.
            </p>
            <p style={{ margin: 0 }}>
              Every day has the same steps: <strong style={{ color: '#ffd700' }}>Learn</strong>,{' '}
              <strong style={{ color: '#ffd700' }}>Example</strong>,{' '}
              <strong style={{ color: '#ffd700' }}>Your turn</strong>,{' '}
              <strong style={{ color: '#ffd700' }}>Check</strong>.
            </p>
          </div>

          {/* Target output — the finished card */}
          <p style={{ color: '#7dd3fc', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', margin: '0 0 0.45rem' }}>
            What you&apos;ll build
          </p>
          <div style={{ marginBottom: '2rem' }}>
            <iframe
              srcDoc={finalCard}
              sandbox="allow-scripts allow-same-origin"
              style={{ width: '100%', height: '420px', border: '2px dashed rgba(255,255,255,0.25)', borderRadius: '12px', display: 'block' }}
              title="Finished Christmas card"
            />
          </div>

          {/* CTA button */}
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            {day1Open ? (
              <a
                href="/advent-calendar/day1"
                className="byb-btn-primary"
                style={{ display: 'inline-block', background: 'linear-gradient(135deg,#6367ff,#8494ff)', color: '#fff', padding: '14px 40px', borderRadius: '12px', textDecoration: 'none', fontWeight: 700, fontSize: '1.05rem', boxShadow: '0 4px 20px rgba(99,103,255,0.45)' }}
              >
                Start Day 1 →
              </a>
            ) : (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '20px', padding: '12px 28px', color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', fontWeight: 600 }}>
                🔒 Day 1 opens Dec 1
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: '#0d1117', fontFamily: 'var(--font-nunito, sans-serif)' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem', marginBottom: '2.5rem' }}>
              <div style={{ flex: 1, minWidth: '160px' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#f1f5f9' }}>CodingBanana</span>
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#475569', lineHeight: 1.6, maxWidth: '200px' }}>Free, beginner-friendly tutorials for HTML, CSS, and JavaScript.</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
                {FOOTER_LINKS.map(([group, items]) => (
                  <div key={group as string}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6367ff', marginBottom: '0.75rem', marginTop: 0 }}>{group}</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {(items as readonly (readonly [string, string])[]).map(([label, href]) => (
                        <li key={href}><a href={href} style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'none' }}>{label}</a></li>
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
      </div>
    </>
  );
}
