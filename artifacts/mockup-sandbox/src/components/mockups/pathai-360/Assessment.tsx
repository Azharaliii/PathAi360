import { useState } from 'react';
import './_group.css';

const MODULES = [
  { id: 'mbti',   icon: '🧠', name: 'Personality',      color: '#00d47a', totalQ: 60, status: 'done'   },
  { id: 'dna',    icon: '🔬', name: 'Career DNA',        color: '#00c8e8', totalQ: 40, status: 'done'   },
  { id: 'apt',    icon: '⚡', name: 'Aptitude',          color: '#9d6fff', totalQ: 30, status: 'active' },
  { id: 'riasec', icon: '🎯', name: 'Interests',         color: '#00d47a', totalQ: 36, status: 'locked' },
  { id: 'learn',  icon: '📚', name: 'Learning Style',    color: '#00c8e8', totalQ: 20, status: 'locked' },
  { id: 'entre',  icon: '🚀', name: 'Entrepreneur EQ',   color: '#9d6fff', totalQ: 24, status: 'locked' },
];

const QUESTIONS = [
  {
    id: 1,
    section: 'Logical Reasoning', sectionIcon: '🔢', sectionColor: '#9d6fff',
    text: "A company's revenue grew from $2.4M to $3.6M over 3 years. What is the approximate compound annual growth rate?",
    options: ['12.5%', '14.5%', '16.7%', '20.0%', '33.3%'],
    correct: 2,
    hint: 'Use: CAGR = (End/Start)^(1/n) − 1',
  },
  {
    id: 2,
    section: 'Logical Reasoning', sectionIcon: '🔢', sectionColor: '#9d6fff',
    text: 'If all Zorks are Blips, and some Blips are Flops, which statement MUST be true?',
    options: ['All Zorks are Flops', 'Some Zorks might be Flops', 'No Flops are Zorks', 'All Flops are Zorks'],
    correct: 1,
    hint: 'Think through set overlaps carefully.',
  },
  {
    id: 3,
    section: 'Numerical Ability', sectionIcon: '📊', sectionColor: '#00c8e8',
    text: 'A train travels 360 km at 90 km/h. A second train covers the same distance at 120 km/h. How many minutes earlier does the second train arrive?',
    options: ['30 min', '45 min', '60 min', '75 min'],
    correct: 2,
    hint: 'Calculate time for each: t = d ÷ s',
  },
  {
    id: 4,
    section: 'Abstract Reasoning', sectionIcon: '🔷', sectionColor: '#00d47a',
    text: 'In the sequence: 2, 6, 18, 54, … what is the next number?',
    options: ['108', '162', '216', '270'],
    correct: 1,
    hint: 'Look for the pattern between consecutive terms.',
  },
  {
    id: 5,
    section: 'Verbal Reasoning', sectionIcon: '📝', sectionColor: '#9d6fff',
    text: 'Choose the word most similar in meaning to "Perspicacious":',
    options: ['Stubborn', 'Shrewd', 'Verbose', 'Melancholy'],
    correct: 1,
    hint: 'Think: quick to understand and notice things.',
  },
];

const DNA_TRAITS = [
  { name: 'Technical',   score: 91, color: '#00d47a' },
  { name: 'Analytical',  score: 88, color: '#00c8e8' },
  { name: 'Scientific',  score: 84, color: '#9d6fff' },
  { name: 'Creative',    score: 72, color: '#00d47a' },
  { name: 'Leadership',  score: 65, color: '#00c8e8' },
  { name: 'Social',      score: 58, color: '#9d6fff' },
];

const LABELS = ['A', 'B', 'C', 'D', 'E'];

export function Assessment() {
  const [currentQ, setCurrentQ]     = useState(0);
  const [selected, setSelected]     = useState<number | null>(null);
  const [confirmed, setConfirmed]   = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [showHint, setShowHint]     = useState(false);
  const [hovered, setHovered]       = useState<number | null>(null);

  const q            = QUESTIONS[currentQ];
  const prevAnswer   = confirmed[currentQ];
  const isConfirmed  = prevAnswer !== null;
  const wasCorrect   = isConfirmed && prevAnswer === q.correct;

  const doneCount    = confirmed.filter(a => a !== null).length;
  const overallPct   = Math.round(((100 + doneCount) / 210) * 100);
  const modulePct    = Math.round(((7 + doneCount) / 30) * 100);

  function goTo(i: number) {
    setCurrentQ(i);
    setSelected(confirmed[i]);
    setShowHint(false);
    setHovered(null);
  }

  function handleNext() {
    if (selected === null && !isConfirmed) return;
    if (!isConfirmed && selected !== null) {
      const next = [...confirmed];
      next[currentQ] = selected;
      setConfirmed(next);
    }
    setSelected(null);
    setShowHint(false);
    setHovered(null);
    if (currentQ < QUESTIONS.length - 1) setCurrentQ(q => q + 1);
  }

  function handlePrev() {
    if (currentQ === 0) return;
    const prev = currentQ - 1;
    setCurrentQ(prev);
    setSelected(confirmed[prev]);
    setShowHint(false);
    setHovered(null);
  }

  function optionStyle(i: number): React.CSSProperties {
    const isSel     = selected === i && !isConfirmed;
    const isCorrect = isConfirmed && i === q.correct;
    const isWrong   = isConfirmed && prevAnswer === i && prevAnswer !== q.correct;
    const isHover   = !isConfirmed && selected !== i && hovered === i;

    if (isCorrect) return { background: 'rgba(0,212,122,0.1)',  border: '1px solid rgba(0,212,122,0.45)' };
    if (isWrong)   return { background: 'rgba(255,70,70,0.09)', border: '1px solid rgba(255,70,70,0.4)'  };
    if (isSel)     return { background: 'rgba(157,111,255,0.12)', border: '1px solid rgba(157,111,255,0.55)' };
    if (isHover)   return { background: 'rgba(157,111,255,0.06)', border: '1px solid rgba(157,111,255,0.25)' };
    return { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' };
  }

  function labelStyle(i: number): React.CSSProperties {
    const isSel     = selected === i && !isConfirmed;
    const isCorrect = isConfirmed && i === q.correct;
    const isWrong   = isConfirmed && prevAnswer === i && prevAnswer !== q.correct;

    if (isCorrect) return { background: 'rgba(0,212,122,0.25)',   color: '#00d47a' };
    if (isWrong)   return { background: 'rgba(255,70,70,0.2)',    color: '#ff5858' };
    if (isSel)     return { background: 'rgba(157,111,255,0.28)', color: '#9d6fff' };
    return { background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.4)' };
  }

  function labelText(i: number) {
    if (isConfirmed && i === q.correct)                        return '✓';
    if (isConfirmed && prevAnswer === i && prevAnswer !== q.correct) return '✗';
    return LABELS[i];
  }

  function optionTextColor(i: number) {
    if (isConfirmed && i === q.correct)                        return '#fff';
    if (isConfirmed && prevAnswer === i && prevAnswer !== q.correct) return 'rgba(255,255,255,0.45)';
    if (!isConfirmed && selected === i)                        return '#fff';
    return 'rgba(255,255,255,0.7)';
  }

  const canProceed = selected !== null || isConfirmed;

  return (
    <div
      className="pathai-root"
      style={{ background: '#05050f', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'Inter, sans-serif' }}
    >
      {/* ── Top bar ── */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(5,5,15,0.93)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        height: 58, padding: '0 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8, flexShrink: 0,
            background: 'linear-gradient(135deg, #00d47a, #00c8e8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 900, color: '#000',
          }}>P</div>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>
            PathAI <span style={{ background: 'linear-gradient(90deg,#00d47a,#00c8e8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>360</span>
          </span>
          <span style={{ color: 'rgba(255,255,255,0.2)', margin: '0 4px' }}>›</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Aptitude Assessment</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 4, textAlign: 'right' }}>Overall completion</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 160, height: 5, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
                <div style={{
                  width: `${overallPct}%`, height: '100%', borderRadius: 3,
                  background: 'linear-gradient(90deg,#00d47a,#00c8e8)',
                  transition: 'width 0.4s ease',
                }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#00d47a', minWidth: 32 }}>{overallPct}%</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg,#9d6fff,#00c8e8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 14, color: '#fff',
            }}>A</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>Alex Chen</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>~{Math.max(2, 14 - doneCount * 2)} min left</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>

        {/* ── Sidebar ── */}
        <div style={{
          width: 230, flexShrink: 0,
          background: 'rgba(255,255,255,0.02)',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          padding: '20px 14px', overflowY: 'auto',
          display: 'flex', flexDirection: 'column', gap: 6,
        }}>
          <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', paddingLeft: 6, marginBottom: 6 }}>
            Modules
          </p>

          {MODULES.map(mod => (
            <div
              key={mod.id}
              style={{
                padding: '10px 12px', borderRadius: 10,
                display: 'flex', alignItems: 'center', gap: 10,
                opacity: mod.status === 'locked' ? 0.45 : 1,
                cursor: mod.status === 'locked' ? 'not-allowed' : 'pointer',
                background: mod.status === 'active' ? 'rgba(157,111,255,0.1)' : 'transparent',
                border: mod.status === 'active'
                  ? '1px solid rgba(157,111,255,0.3)'
                  : mod.status === 'done'
                  ? '1px solid rgba(0,212,122,0.1)'
                  : '1px solid transparent',
              }}
            >
              <div style={{
                width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                background: `${mod.color}18`, border: `1px solid ${mod.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
              }}>{mod.icon}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{mod.name}</div>
                <div style={{ fontSize: 10, color: mod.status === 'done' ? '#00d47a' : mod.status === 'active' ? '#9d6fff' : 'rgba(255,255,255,0.3)' }}>
                  {mod.status === 'done'   ? `✓ ${mod.totalQ} questions done`
                   : mod.status === 'active' ? `Q${7 + doneCount} / ${mod.totalQ}`
                   : `${mod.totalQ} questions · locked`}
                </div>
                {mod.status === 'active' && (
                  <div style={{ marginTop: 5, height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                    <div style={{
                      width: `${modulePct}%`, height: '100%', borderRadius: 2,
                      background: 'linear-gradient(90deg,#9d6fff,#00c8e8)',
                      transition: 'width 0.4s',
                    }} />
                  </div>
                )}
              </div>

              {mod.status === 'done' && (
                <div style={{
                  width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(0,212,122,0.15)', border: '1px solid rgba(0,212,122,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, color: '#00d47a',
                }}>✓</div>
              )}
              {mod.status === 'locked' && (
                <span style={{ fontSize: 12 }}>🔒</span>
              )}
            </div>
          ))}

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '12px 0' }} />

          {/* Live traits */}
          <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', paddingLeft: 6, marginBottom: 6 }}>
            Emerging Traits
          </p>
          {DNA_TRAITS.map(t => (
            <div key={t.name} style={{ paddingLeft: 4, paddingRight: 4, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{t.name}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: t.color }}>{t.score}</span>
              </div>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 2 }}>
                <div style={{ width: `${t.score}%`, height: '100%', background: t.color, borderRadius: 2, opacity: 0.85 }} />
              </div>
            </div>
          ))}
        </div>

        {/* ── Main ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, padding: '22px 26px', overflowY: 'auto' }}>

          {/* Category score chips */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
            {[
              { name: 'Logical',   icon: '🔢', score: 82  },
              { name: 'Verbal',    icon: '📝', score: 74  },
              { name: 'Numerical', icon: '📊', score: null },
              { name: 'Abstract',  icon: '🔷', score: null },
            ].map((cat, i) => (
              <div key={cat.name} style={{
                padding: '12px 14px', borderRadius: 12, textAlign: 'center',
                background: i < 2 ? 'rgba(0,212,122,0.06)' : 'rgba(255,255,255,0.025)',
                border: i < 2 ? '1px solid rgba(0,212,122,0.15)' : '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{cat.icon}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: cat.score ? '#00d47a' : 'rgba(255,255,255,0.2)' }}>
                  {cat.score !== null ? cat.score : '—'}
                </div>
              </div>
            ))}
          </div>

          {/* Question card */}
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(157,111,255,0.15)', borderRadius: 20,
            padding: '26px 30px', display: 'flex', flexDirection: 'column', gap: 18,
          }}>

            {/* Section badge + dot nav */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '5px 12px', borderRadius: 100,
                background: `${q.sectionColor}18`, border: `1px solid ${q.sectionColor}30`,
                fontSize: 12, fontWeight: 600, color: q.sectionColor,
              }}>
                {q.sectionIcon} {q.section}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                  Q{7 + currentQ + 1} of 30
                </span>
                <div style={{ display: 'flex', gap: 5 }}>
                  {QUESTIONS.map((_, i) => (
                    <div
                      key={i}
                      onClick={() => goTo(i)}
                      style={{
                        width: 22, height: 4, borderRadius: 2, cursor: 'pointer',
                        background: confirmed[i] !== null ? '#00d47a' : i === currentQ ? '#9d6fff' : 'rgba(255,255,255,0.1)',
                        transition: 'background 0.3s',
                      }}
                    />
                  ))}
                  {[0,1,2,3,4].map(i => (
                    <div key={`x${i}`} style={{ width: 22, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Question text */}
            <div>
              <p style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.55, color: '#fff', margin: 0 }}>
                {q.text}
              </p>
              {showHint && (
                <div style={{
                  marginTop: 12, padding: '10px 14px', borderRadius: 10,
                  background: 'rgba(0,200,232,0.07)', border: '1px solid rgba(0,200,232,0.22)',
                  display: 'flex', gap: 8, alignItems: 'flex-start',
                  fontSize: 13, color: '#00c8e8',
                }}>
                  <span>💡</span>
                  <span>{q.hint}</span>
                </div>
              )}
            </div>

            {/* Options */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: q.options.length >= 4 ? '1fr 1fr' : '1fr',
              gap: 10,
            }}>
              {q.options.map((opt, i) => (
                <div
                  key={i}
                  onClick={() => { if (!isConfirmed) setSelected(i); }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    padding: '14px 18px', borderRadius: 12,
                    display: 'flex', alignItems: 'center', gap: 12,
                    cursor: isConfirmed ? 'default' : 'pointer',
                    transition: 'all 0.18s',
                    ...optionStyle(i),
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700,
                    transition: 'all 0.18s',
                    ...labelStyle(i),
                  }}>
                    {labelText(i)}
                  </div>
                  <span style={{
                    fontSize: 14,
                    fontWeight: (!isConfirmed && selected === i) || (isConfirmed && i === q.correct) ? 600 : 400,
                    color: optionTextColor(i),
                    lineHeight: 1.4,
                  }}>
                    {opt}
                  </span>
                </div>
              ))}
            </div>

            {/* Feedback banner */}
            {isConfirmed && (
              <div style={{
                padding: '12px 16px', borderRadius: 12,
                background: wasCorrect ? 'rgba(0,212,122,0.08)' : 'rgba(255,70,70,0.07)',
                border: `1px solid ${wasCorrect ? 'rgba(0,212,122,0.3)' : 'rgba(255,70,70,0.3)'}`,
                display: 'flex', alignItems: 'center', gap: 10,
                fontSize: 13, color: wasCorrect ? '#00d47a' : '#ff6060',
              }}>
                <span style={{ fontSize: 20 }}>{wasCorrect ? '🎯' : '💭'}</span>
                <span>
                  {wasCorrect
                    ? 'Correct! Strong reasoning detected.'
                    : `Not quite — correct answer: "${q.options[q.correct]}". You've got this!`}
                </span>
              </div>
            )}

            {/* Action row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={handlePrev}
                  style={{
                    padding: '10px 22px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                    background: 'transparent', cursor: currentQ === 0 ? 'not-allowed' : 'pointer',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: currentQ === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)',
                  }}
                >
                  ← Previous
                </button>
                {!isConfirmed && (
                  <button
                    onClick={() => setShowHint(v => !v)}
                    style={{
                      padding: '10px 16px', borderRadius: 10, fontSize: 12, cursor: 'pointer',
                      background: showHint ? 'rgba(0,200,232,0.1)' : 'transparent',
                      border: `1px solid ${showHint ? 'rgba(0,200,232,0.3)' : 'rgba(255,255,255,0.09)'}`,
                      color: showHint ? '#00c8e8' : 'rgba(255,255,255,0.45)',
                    }}
                  >
                    💡 Hint
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {!canProceed && (
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>Select an answer to continue</span>
                )}
                <button
                  onClick={handleNext}
                  style={{
                    padding: '11px 30px', borderRadius: 10, border: 'none',
                    fontSize: 14, fontWeight: 700,
                    cursor: canProceed ? 'pointer' : 'not-allowed',
                    background: canProceed ? 'linear-gradient(135deg,#9d6fff,#7b4fd4)' : 'rgba(255,255,255,0.06)',
                    color: canProceed ? '#fff' : 'rgba(255,255,255,0.2)',
                    boxShadow: canProceed ? '0 0 24px rgba(157,111,255,0.3)' : 'none',
                    transition: 'all 0.25s',
                  }}
                >
                  {currentQ === QUESTIONS.length - 1 ? 'Finish Section →' : 'Next Question →'}
                </button>
              </div>
            </div>
          </div>

          {/* AI Mentor chip */}
          <div style={{
            padding: '13px 18px', borderRadius: 14,
            background: 'rgba(0,200,232,0.04)', border: '1px solid rgba(0,200,232,0.13)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: 'rgba(0,200,232,0.12)', border: '1px solid rgba(0,200,232,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
            }}>🤖</div>
            <div>
              <div style={{ fontSize: 11, color: '#00c8e8', fontWeight: 700, marginBottom: 3 }}>AI Mentor — Live Insight</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.45 }}>
                Your reasoning patterns suggest strong alignment with{' '}
                <strong style={{ color: '#fff' }}>Data Science</strong> and{' '}
                <strong style={{ color: '#fff' }}>Quantum Computing</strong>.{' '}
                You are scoring in the top <strong style={{ color: '#00d47a' }}>12%</strong> on this module.
              </div>
            </div>
            <button style={{
              marginLeft: 'auto', flexShrink: 0, padding: '7px 16px', borderRadius: 8,
              background: 'rgba(0,200,232,0.1)', border: '1px solid rgba(0,200,232,0.25)',
              color: '#00c8e8', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>
              Ask AI →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
