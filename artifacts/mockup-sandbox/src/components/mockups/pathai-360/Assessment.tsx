import { useState } from 'react';
import './_group.css';

const MODULES = [
  { id: 'mbti',   icon: '🧠', name: 'Personality',    color: 'var(--green)',  totalQ: 60, status: 'done'   },
  { id: 'dna',    icon: '🔬', name: 'Career DNA',      color: 'var(--cyan)',   totalQ: 40, status: 'done'   },
  { id: 'apt',    icon: '⚡', name: 'Aptitude',        color: 'var(--purple)', totalQ: 30, status: 'active' },
  { id: 'riasec', icon: '🎯', name: 'Interests',       color: 'var(--green)',  totalQ: 36, status: 'locked' },
  { id: 'learn',  icon: '📚', name: 'Learning Style',  color: 'var(--cyan)',   totalQ: 20, status: 'locked' },
  { id: 'entre',  icon: '🚀', name: 'Entrepreneur EQ', color: 'var(--purple)', totalQ: 24, status: 'locked' },
];

const QUESTIONS = [
  {
    id: 1, section: 'Logical Reasoning', sIcon: '🔢', sColor: 'var(--purple)',
    text: "A company's revenue grew from Rs 2.4M to Rs 3.6M over 3 years. What is the approximate compound annual growth rate?",
    options: ['12.5%', '14.5%', '16.7%', '20.0%', '33.3%'],
    correct: 2, hint: 'Use: CAGR = (End/Start)^(1/n) − 1',
  },
  {
    id: 2, section: 'Logical Reasoning', sIcon: '🔢', sColor: 'var(--purple)',
    text: 'If all engineers are problem-solvers, and some problem-solvers are entrepreneurs, which MUST be true?',
    options: ['All engineers are entrepreneurs', 'Some engineers might be entrepreneurs', 'No entrepreneurs are engineers', 'All entrepreneurs are engineers'],
    correct: 1, hint: 'Consider what "some" means in logical terms.',
  },
  {
    id: 3, section: 'Numerical Ability', sIcon: '📊', sColor: 'var(--cyan)',
    text: 'A Lahore-to-Karachi express covers 1,200 km at 150 km/h. A second train covers the same route at 200 km/h. How many hours earlier does the second arrive?',
    options: ['1 hour', '2 hours', '3 hours', '4 hours'],
    correct: 1, hint: 'Calculate: Time = Distance ÷ Speed for both.',
  },
  {
    id: 4, section: 'Abstract Reasoning', sIcon: '🔷', sColor: 'var(--green)',
    text: 'In the sequence: 3, 9, 27, 81, … what is the next number?',
    options: ['162', '243', '324', '405'],
    correct: 1, hint: 'Look at what you multiply each term by.',
  },
  {
    id: 5, section: 'Verbal Reasoning', sIcon: '📝', sColor: 'var(--purple)',
    text: 'Choose the word most similar in meaning to "Tenacious":',
    options: ['Fragile', 'Persistent', 'Generous', 'Cautious'],
    correct: 1, hint: 'Think: holding firm to a purpose.',
  },
];

const TRAITS = [
  { name: 'Technical',  score: 91, color: 'var(--green)'  },
  { name: 'Analytical', score: 88, color: 'var(--cyan)'   },
  { name: 'Scientific', score: 84, color: 'var(--purple)' },
  { name: 'Creative',   score: 72, color: 'var(--green)'  },
  { name: 'Leadership', score: 65, color: 'var(--cyan)'   },
  { name: 'Social',     score: 58, color: 'var(--purple)' },
];

const LABELS = ['A', 'B', 'C', 'D', 'E'];

export function Assessment() {
  const [currentQ, setCurrentQ]   = useState(0);
  const [selected, setSelected]   = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [showHint, setShowHint]   = useState(false);
  const [hovered, setHovered]     = useState<number | null>(null);

  const q           = QUESTIONS[currentQ];
  const prevAnswer  = confirmed[currentQ];
  const isConfirmed = prevAnswer !== null;
  const wasCorrect  = isConfirmed && prevAnswer === q.correct;
  const doneCount   = confirmed.filter(a => a !== null).length;
  const overallPct  = Math.round(((100 + doneCount) / 210) * 100);
  const modulePct   = Math.round(((7 + doneCount) / 30) * 100);
  const canProceed  = selected !== null || isConfirmed;

  function goTo(i: number) {
    setCurrentQ(i); setSelected(confirmed[i]); setShowHint(false); setHovered(null);
  }
  function navigate(page: 'Landing' | 'Assessment' | 'Results') {
    window.location.href = window.location.href.replace(/\/pathai-360\/[^?#]+/, `/pathai-360/${page}`);
  }
  function handleNext() {
    if (!canProceed) return;
    if (!isConfirmed && selected !== null) {
      const next = [...confirmed]; next[currentQ] = selected; setConfirmed(next);
    }
    setSelected(null); setShowHint(false); setHovered(null);
    if (currentQ < QUESTIONS.length - 1) setCurrentQ(q => q + 1);
    else navigate('Results');
  }
  function handlePrev() {
    if (currentQ === 0) { navigate('Landing'); return; }
    goTo(currentQ - 1);
  }

  function optBg(i: number): React.CSSProperties {
    const isSel     = selected === i && !isConfirmed;
    const isCorrect = isConfirmed && i === q.correct;
    const isWrong   = isConfirmed && prevAnswer === i && prevAnswer !== q.correct;
    const isHov     = !isConfirmed && selected !== i && hovered === i;

    if (isCorrect) return { background: 'var(--green-pale)',  border: '1.5px solid var(--green)',   boxShadow: '0 0 0 3px rgba(0,185,99,0.1)' };
    if (isWrong)   return { background: '#fff1f1',            border: '1.5px solid #f87171',         boxShadow: 'none' };
    if (isSel)     return { background: 'var(--purple-pale)', border: '1.5px solid var(--purple)',   boxShadow: '0 0 0 3px rgba(124,58,237,0.1)' };
    if (isHov)     return { background: '#f7f4ff',            border: '1.5px solid rgba(124,58,237,0.35)', boxShadow: 'none' };
    return { background: 'var(--surface)', border: '1.5px solid var(--border)', boxShadow: 'none' };
  }

  function labelBg(i: number) {
    const isSel     = selected === i && !isConfirmed;
    const isCorrect = isConfirmed && i === q.correct;
    const isWrong   = isConfirmed && prevAnswer === i && prevAnswer !== q.correct;

    if (isCorrect) return { bg: 'var(--green)',  txt: '#fff' };
    if (isWrong)   return { bg: '#f87171',        txt: '#fff' };
    if (isSel)     return { bg: 'var(--purple)',  txt: '#fff' };
    return { bg: 'var(--surface2)', txt: 'var(--txt3)' };
  }

  function labelChar(i: number) {
    if (isConfirmed && i === q.correct)                         return '✓';
    if (isConfirmed && prevAnswer === i && prevAnswer !== q.correct) return '✗';
    return LABELS[i];
  }

  return (
    <div className="pa-root" style={{ background: 'var(--bg)', display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>

      {/* ── Top bar ── */}
      <div style={{
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        height: 58, padding: '0 28px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => navigate('Landing')}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#00b963,#0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: '#fff' }}>P</div>
          <span className="pa-heading" style={{ fontSize: 15, fontWeight: 800, color: 'var(--txt1)' }}>PathAI <span style={{ color: 'var(--green)' }}>360</span></span>
          <span style={{ color: 'var(--border-med)', margin: '0 4px' }}>›</span>
          <span style={{ fontSize: 13, color: 'var(--txt3)' }}>Aptitude Assessment</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--txt3)', marginBottom: 4, textAlign: 'right' }}>Overall completion</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="progress-track" style={{ width: 160, height: 6 }}>
                <div className="progress-fill" style={{ width: `${overallPct}%` }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', minWidth: 32 }}>{overallPct}%</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,var(--purple),var(--cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#fff' }}>A</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--txt1)' }}>Ahmed R.</div>
              <div style={{ fontSize: 10, color: 'var(--txt3)' }}>🇵🇰 Karachi · ~{Math.max(2, 14 - doneCount * 2)} min left</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── Sidebar ── */}
        <div style={{
          width: 232, flexShrink: 0, overflowY: 'auto',
          background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          padding: '18px 14px',
          display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--txt3)', paddingLeft: 8, marginBottom: 8 }}>Modules</p>

          {MODULES.map(mod => (
            <div key={mod.id} style={{
              padding: '10px 12px', borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 10,
              opacity: mod.status === 'locked' ? 0.5 : 1,
              cursor: mod.status === 'locked' ? 'not-allowed' : 'pointer',
              background: mod.status === 'active' ? 'var(--purple-pale)' : 'transparent',
              border: mod.status === 'active' ? '1.5px solid rgba(124,58,237,0.25)' : '1.5px solid transparent',
            }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, background: 'var(--surface2)' }}>{mod.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--txt1)' }}>{mod.name}</div>
                <div style={{ fontSize: 10, color: mod.status === 'done' ? 'var(--green)' : mod.status === 'active' ? 'var(--purple)' : 'var(--txt3)', fontWeight: 500 }}>
                  {mod.status === 'done' ? `✓ Complete` : mod.status === 'active' ? `Q${7 + doneCount} / ${mod.totalQ}` : `${mod.totalQ} questions · locked`}
                </div>
                {mod.status === 'active' && (
                  <div className="progress-track" style={{ marginTop: 5, height: 3 }}>
                    <div className="progress-fill" style={{ width: `${modulePct}%`, background: 'linear-gradient(90deg,var(--purple),var(--cyan))' }} />
                  </div>
                )}
              </div>
              {mod.status === 'done' && (
                <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, background: 'var(--green-pale)', border: '1.5px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: 'var(--green)', fontWeight: 700 }}>✓</div>
              )}
              {mod.status === 'locked' && <span style={{ fontSize: 12 }}>🔒</span>}
            </div>
          ))}

          <div style={{ height: 1, background: 'var(--border)', margin: '12px 0' }} />

          <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--txt3)', paddingLeft: 8, marginBottom: 8 }}>Emerging Traits</p>
          {TRAITS.map(t => (
            <div key={t.name} style={{ padding: '0 6px', marginBottom: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--txt2)' }}>{t.name}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: t.color }}>{t.score}</span>
              </div>
              <div className="progress-track" style={{ height: 4 }}>
                <div className="progress-fill" style={{ width: `${t.score}%`, background: `linear-gradient(90deg,${t.color},${t.color}bb)` }} />
              </div>
            </div>
          ))}
        </div>

        {/* ── Main ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, padding: '20px 24px', overflowY: 'auto', background: 'var(--bg)' }}>

          {/* Score chips */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
            {[
              { name: 'Logical',   icon: '🔢', score: 82 },
              { name: 'Verbal',    icon: '📝', score: 74 },
              { name: 'Numerical', icon: '📊', score: null },
              { name: 'Abstract',  icon: '🔷', score: null },
            ].map((cat, i) => (
              <div key={cat.name} className="card" style={{
                padding: '12px 14px', textAlign: 'center',
                background: i < 2 ? 'var(--green-pale)' : 'var(--surface)',
                border: i < 2 ? '1.5px solid rgba(0,185,99,0.2)' : '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{cat.icon}</div>
                <div style={{ fontSize: 11, color: 'var(--txt3)', marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: cat.score ? 'var(--green)' : 'var(--border-med)' }}>
                  {cat.score !== null ? cat.score : '—'}
                </div>
              </div>
            ))}
          </div>

          {/* Question card */}
          <div className="card" style={{ flex: 1, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18, boxShadow: 'var(--shadow-md)' }}>

            {/* Section + progress dots */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '5px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600,
                background: 'var(--purple-pale)', color: 'var(--purple)',
                border: '1px solid rgba(124,58,237,0.2)',
              }}>
                {q.sIcon} {q.section}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--txt3)' }}>Q{7 + currentQ + 1} of 30</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {QUESTIONS.map((_, i) => (
                    <div key={i} onClick={() => goTo(i)} style={{
                      width: 22, height: 5, borderRadius: 3, cursor: 'pointer',
                      background: confirmed[i] !== null ? 'var(--green)' : i === currentQ ? 'var(--purple)' : 'var(--border)',
                      transition: 'background 0.3s',
                    }} />
                  ))}
                  {[0,1,2,3,4].map(i => <div key={`x${i}`} style={{ width: 22, height: 5, borderRadius: 3, background: 'var(--border)' }} />)}
                </div>
              </div>
            </div>

            {/* Question text */}
            <div>
              <p className="pa-heading" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.55, color: 'var(--txt1)', margin: 0 }}>
                {q.text}
              </p>
              {showHint && (
                <div style={{
                  marginTop: 12, padding: '10px 14px', borderRadius: 10,
                  background: 'var(--cyan-pale)', border: '1px solid rgba(14,165,233,0.25)',
                  display: 'flex', gap: 8, fontSize: 13, color: '#0278aa',
                }}>
                  <span>💡</span><span>{q.hint}</span>
                </div>
              )}
            </div>

            {/* Options */}
            <div style={{ display: 'grid', gridTemplateColumns: q.options.length >= 4 ? '1fr 1fr' : '1fr', gap: 10 }}>
              {q.options.map((opt, i) => {
                const lbl = labelBg(i);
                return (
                  <div
                    key={i}
                    onClick={() => { if (!isConfirmed) setSelected(i); }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      padding: '13px 16px', borderRadius: 11,
                      display: 'flex', alignItems: 'center', gap: 12,
                      cursor: isConfirmed ? 'default' : 'pointer',
                      transition: 'all 0.18s',
                      ...optBg(i),
                    }}
                  >
                    <div style={{
                      width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700,
                      background: lbl.bg, color: lbl.txt,
                      transition: 'all 0.18s',
                    }}>
                      {labelChar(i)}
                    </div>
                    <span style={{
                      fontSize: 14, lineHeight: 1.4,
                      color: (isConfirmed && i === q.correct) ? 'var(--green-dark)' : (isConfirmed && prevAnswer === i && prevAnswer !== q.correct) ? '#b91c1c' : (!isConfirmed && selected === i) ? 'var(--purple)' : 'var(--txt2)',
                      fontWeight: (!isConfirmed && selected === i) || (isConfirmed && i === q.correct) ? 600 : 400,
                    }}>
                      {opt}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            {isConfirmed && (
              <div style={{
                padding: '12px 16px', borderRadius: 11,
                background: wasCorrect ? 'var(--green-pale)' : '#fff1f1',
                border: `1.5px solid ${wasCorrect ? 'rgba(0,185,99,0.3)' : 'rgba(239,68,68,0.25)'}`,
                display: 'flex', alignItems: 'center', gap: 10,
                fontSize: 13, color: wasCorrect ? 'var(--green-dark)' : '#b91c1c',
              }}>
                <span style={{ fontSize: 18 }}>{wasCorrect ? '🎯' : '💭'}</span>
                <span>
                  {wasCorrect
                    ? 'Correct! Excellent logical reasoning.'
                    : `Not quite — correct answer is "${q.options[q.correct]}". Keep going, you're doing great!`}
                </span>
              </div>
            )}

            {/* Action row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={handlePrev}
                  className="btn-outline"
                  style={{ padding: '9px 20px', opacity: currentQ === 0 ? 0.4 : 1, cursor: currentQ === 0 ? 'not-allowed' : 'pointer' }}
                >
                  ← Previous
                </button>
                {!isConfirmed && (
                  <button onClick={() => setShowHint(v => !v)} className="btn-ghost" style={{
                    background: showHint ? 'var(--cyan-pale)' : undefined,
                    color: showHint ? 'var(--cyan)' : undefined,
                    border: showHint ? '1px solid rgba(14,165,233,0.3)' : '1px solid var(--border)',
                    borderRadius: 10,
                  }}>
                    💡 Hint
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {!canProceed && <span style={{ fontSize: 12, color: 'var(--txt3)' }}>Select an answer to continue</span>}
                <button
                  onClick={handleNext}
                  className="btn-primary"
                  style={{
                    padding: '10px 28px',
                    opacity: canProceed ? 1 : 0.4,
                    cursor: canProceed ? 'pointer' : 'not-allowed',
                    background: 'linear-gradient(135deg,var(--purple),#5b21b6)',
                    boxShadow: canProceed ? '0 4px 14px rgba(124,58,237,0.3)' : 'none',
                  }}
                >
                  {currentQ === QUESTIONS.length - 1 ? 'Finish Section →' : 'Next Question →'}
                </button>
              </div>
            </div>
          </div>

          {/* AI Mentor chip */}
          <div className="card" style={{
            padding: '14px 18px',
            background: 'linear-gradient(90deg, var(--cyan-pale), #f0f9ff)',
            border: '1px solid rgba(14,165,233,0.2)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0, background: 'var(--cyan-pale)', border: '1.5px solid rgba(14,165,233,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>🤖</div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 700, marginBottom: 3 }}>AI Mentor — Live Insight</div>
              <div style={{ fontSize: 13, color: 'var(--txt2)', lineHeight: 1.45 }}>
                Your reasoning patterns suggest strong alignment with <strong style={{ color: 'var(--txt1)' }}>Data Science</strong> and <strong style={{ color: 'var(--txt1)' }}>Systems Engineering</strong>. You are in the top <strong style={{ color: 'var(--green)' }}>12%</strong> on this module.
              </div>
            </div>
            <button className="btn-outline" style={{ marginLeft: 'auto', flexShrink: 0, padding: '7px 16px', fontSize: 12 }}>Ask AI →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
