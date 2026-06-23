import './_group.css';
import { useState } from 'react';

const MODULES = [
  { id: 'mbti', icon: '🧠', name: 'Personality', color: '#00d47a', totalQ: 60, doneQ: 60, status: 'done' },
  { id: 'dna', icon: '🔬', name: 'Career DNA', color: '#00c8e8', totalQ: 40, doneQ: 40, status: 'done' },
  { id: 'apt', icon: '⚡', name: 'Aptitude', color: '#9d6fff', totalQ: 30, doneQ: 7, status: 'active' },
  { id: 'riasec', icon: '🎯', name: 'Interests', color: '#00d47a', totalQ: 36, doneQ: 0, status: 'locked' },
  { id: 'learn', icon: '📚', name: 'Learning Style', color: '#00c8e8', totalQ: 20, doneQ: 0, status: 'locked' },
  { id: 'entre', icon: '🚀', name: 'Entrepreneur EQ', color: '#9d6fff', totalQ: 24, doneQ: 0, status: 'locked' },
];

const QUESTIONS = [
  {
    id: 1,
    section: 'Logical Reasoning',
    sectionIcon: '🔢',
    sectionColor: '#9d6fff',
    text: 'A company\'s revenue grew from $2.4M to $3.6M over 3 years. What is the approximate compound annual growth rate?',
    type: 'mcq',
    options: ['12.5%', '14.5%', '16.7%', '20.0%', '33.3%'],
    correct: 1,
    hint: 'Use: CAGR = (End/Start)^(1/n) − 1',
  },
  {
    id: 2,
    section: 'Logical Reasoning',
    sectionIcon: '🔢',
    sectionColor: '#9d6fff',
    text: 'If all Zorks are Blips, and some Blips are Flops, which statement MUST be true?',
    type: 'mcq',
    options: [
      'All Zorks are Flops',
      'Some Zorks might be Flops',
      'No Flops are Zorks',
      'All Flops are Zorks',
    ],
    correct: 1,
    hint: 'Think through set overlaps carefully.',
  },
  {
    id: 3,
    section: 'Numerical Ability',
    sectionIcon: '📊',
    sectionColor: '#00c8e8',
    text: 'A train travels 360 km at 90 km/h. A second train covers the same distance at 120 km/h. How many minutes earlier does the second train arrive?',
    type: 'mcq',
    options: ['30 min', '45 min', '60 min', '75 min'],
    correct: 2,
    hint: 'Calculate time for each: t = d ÷ s',
  },
  {
    id: 4,
    section: 'Abstract Reasoning',
    sectionIcon: '🔷',
    sectionColor: '#00d47a',
    text: 'In the sequence: 2, 6, 18, 54, … what is the next number?',
    type: 'mcq',
    options: ['108', '162', '216', '270'],
    correct: 1,
    hint: 'Look for the pattern between consecutive terms.',
  },
  {
    id: 5,
    section: 'Verbal Reasoning',
    sectionIcon: '📝',
    sectionColor: '#9d6fff',
    text: 'Choose the word most similar in meaning to "Perspicacious":',
    type: 'mcq',
    options: ['Stubborn', 'Shrewd', 'Verbose', 'Melancholy'],
    correct: 1,
    hint: 'Think: quick to understand.',
  },
];

const DNA_TRAITS = [
  { name: 'Analytical', score: 88, color: '#00d47a' },
  { name: 'Technical', score: 91, color: '#00c8e8' },
  { name: 'Creative', score: 72, color: '#9d6fff' },
  { name: 'Leadership', score: 65, color: '#00d47a' },
  { name: 'Scientific', score: 84, color: '#00c8e8' },
  { name: 'Social', score: 58, color: '#9d6fff' },
];

const APT_CATS = [
  { name: 'Logical', icon: '🔢', score: 82 },
  { name: 'Verbal', icon: '📝', score: 74 },
  { name: 'Numerical', icon: '📊', score: null },
  { name: 'Abstract', icon: '🔷', score: null },
];

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

export function Assessment() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [showHint, setShowHint] = useState(false);

  const question = QUESTIONS[currentQ];
  const totalAnswered = answered.filter(a => a !== null).length;
  const overallPct = Math.round(((7 + totalAnswered) / 210) * 100);
  const modulePct = Math.round(((7 + totalAnswered) / 30) * 100);

  function handleSelect(idx: number) {
    if (answered[currentQ] !== null) return;
    setSelected(idx);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswered = [...answered];
    newAnswered[currentQ] = selected;
    setAnswered(newAnswered);
    setSelected(null);
    setShowHint(false);
    if (currentQ < QUESTIONS.length - 1) setCurrentQ(currentQ + 1);
  }

  function handlePrev() {
    if (currentQ === 0) return;
    setCurrentQ(currentQ - 1);
    setSelected(answered[currentQ - 1]);
    setShowHint(false);
  }

  const isAnswered = answered[currentQ] !== null;
  const wasCorrect = isAnswered && answered[currentQ] === question.correct;

  return (
    <div className="pathai-root" style={{
      background: '#05050f', minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
    }}>

      {/* ─── Top Bar ─── */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(5,5,15,0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        padding: '0 28px',
        height: 58,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg, #00d47a, #00c8e8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 900, color: '#000', flexShrink: 0,
          }}>P</div>
          <span className="pathai-heading" style={{ fontSize: 16, fontWeight: 700 }}>
            PathAI <span className="gradient-text">360</span>
          </span>
          <span style={{ color: 'rgba(255,255,255,0.2)', margin: '0 4px' }}>›</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Aptitude Assessment</span>
        </div>

        {/* Overall progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 4, textAlign: 'right' }}>
              Overall completion
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 180, height: 5, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
                <div style={{
                  width: `${overallPct}%`, height: '100%',
                  background: 'linear-gradient(90deg, #00d47a, #00c8e8)',
                  borderRadius: 3, transition: 'width 0.4s ease',
                }} />
              </div>
              <span style={{ fontSize: 12, color: '#00d47a', fontWeight: 700, minWidth: 32 }}>{overallPct}%</span>
            </div>
          </div>

          {/* Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #9d6fff, #00c8e8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700, color: '#fff',
            }}>A</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>Alex Chen</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>~12 min left</div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Body ─── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>

        {/* ─── Sidebar ─── */}
        <div style={{
          width: 232,
          background: 'rgba(255,255,255,0.025)',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          padding: '20px 14px',
          display: 'flex', flexDirection: 'column', gap: 6,
          overflowY: 'auto', flexShrink: 0,
        }}>
          <p style={{
            fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)', paddingLeft: 8, marginBottom: 4,
          }}>Assessment Modules</p>

          {MODULES.map(mod => (
            <div key={mod.id} style={{
              padding: '10px 12px', borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 10,
              background: mod.status === 'active' ? 'rgba(157,111,255,0.1)' : 'transparent',
              border: mod.status === 'active'
                ? '1px solid rgba(157,111,255,0.3)'
                : mod.status === 'done'
                ? '1px solid rgba(0,212,122,0.1)'
                : '1px solid transparent',
              opacity: mod.status === 'locked' ? 0.45 : 1,
              cursor: mod.status === 'locked' ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                background: `${mod.color}18`,
                border: `1px solid ${mod.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
              }}>{mod.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{mod.name}</div>
                <div style={{ fontSize: 10, color: mod.status === 'done' ? '#00d47a' : mod.status === 'active' ? '#9d6fff' : 'rgba(255,255,255,0.3)' }}>
                  {mod.status === 'done'
                    ? `✓ ${mod.totalQ} questions done`
                    : mod.status === 'active'
                    ? `Q${7 + totalAnswered} of ${mod.totalQ}`
                    : `${mod.totalQ} questions`}
                </div>
                {mod.status === 'active' && (
                  <div style={{ marginTop: 4, height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                    <div style={{
                      width: `${modulePct}%`, height: '100%', borderRadius: 2,
                      background: 'linear-gradient(90deg, #9d6fff, #00c8e8)',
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
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>🔒</div>
              )}
            </div>
          ))}

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '12px 0' }} />

          {/* Live trait preview */}
          <p style={{
            fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)', paddingLeft: 8, marginBottom: 4,
          }}>Emerging Traits</p>
          {DNA_TRAITS.map(trait => (
            <div key={trait.name} style={{ padding: '0 6px', marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{trait.name}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: trait.color }}>{trait.score}</span>
              </div>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 2 }}>
                <div style={{
                  width: `${trait.score}%`, height: '100%',
                  background: trait.color, borderRadius: 2, opacity: 0.8,
                  transition: 'width 0.5s ease',
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* ─── Main area ─── */}
        <div style={{
          flex: 1, padding: '24px 28px',
          display: 'flex', flexDirection: 'column', gap: 16,
          overflowY: 'auto',
        }}>

          {/* Aptitude category chips */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {APT_CATS.map((cat, i) => (
              <div key={cat.name} style={{
                padding: '12px 14px', borderRadius: 12, textAlign: 'center',
                background: i <= 1
                  ? 'rgba(0,212,122,0.06)'
                  : question.section.toLowerCase().includes(cat.name.toLowerCase().split(' ')[0])
                  ? 'rgba(157,111,255,0.1)'
                  : 'rgba(255,255,255,0.025)',
                border: i <= 1
                  ? '1px solid rgba(0,212,122,0.15)'
                  : question.section.toLowerCase().includes(cat.name.toLowerCase().split(' ')[0])
                  ? '1px solid rgba(157,111,255,0.3)'
                  : '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{cat.icon}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 3 }}>{cat.name}</div>
                <div style={{
                  fontSize: 17, fontWeight: 800,
                  color: cat.score ? '#00d47a' : 'rgba(255,255,255,0.2)',
                }}>
                  {cat.score ?? '—'}
                </div>
              </div>
            ))}
          </div>

          {/* ─── Question card ─── */}
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(157,111,255,0.15)',
            borderRadius: 20, padding: '28px 32px',
            display: 'flex', flexDirection: 'column', gap: 20,
          }}>

            {/* Section + Q counter + dot-progress */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '5px 12px', borderRadius: 100,
                background: `${question.sectionColor}15`,
                border: `1px solid ${question.sectionColor}30`,
                fontSize: 12, fontWeight: 600, color: question.sectionColor,
              }}>
                {question.sectionIcon} {question.section}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                  Q{7 + currentQ + 1} of 30
                </span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {QUESTIONS.map((_, i) => (
                    <div key={i} style={{
                      width: 24, height: 4, borderRadius: 2,
                      background: answered[i] !== null
                        ? '#00d47a'
                        : i === currentQ
                        ? '#9d6fff'
                        : 'rgba(255,255,255,0.1)',
                      transition: 'background 0.3s',
                      cursor: 'pointer',
                    }} onClick={() => { setCurrentQ(i); setSelected(answered[i]); setShowHint(false); }} />
                  ))}
                  {/* Remaining dots (placeholder for questions beyond our sample) */}
                  {[...Array(5)].map((_, i) => (
                    <div key={`r${i}`} style={{ width: 24, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Question text */}
            <div>
              <p className="pathai-heading" style={{
                fontSize: 19, fontWeight: 700, lineHeight: 1.55, color: '#fff',
              }}>
                {question.text}
              </p>

              {showHint && (
                <div style={{
                  marginTop: 12, padding: '10px 14px', borderRadius: 10,
                  background: 'rgba(0,200,232,0.06)',
                  border: '1px solid rgba(0,200,232,0.2)',
                  fontSize: 13, color: '#00c8e8',
                  display: 'flex', gap: 8, alignItems: 'flex-start',
                }}>
                  <span>💡</span>
                  <span>{question.hint}</span>
                </div>
              )}
            </div>

            {/* Options grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: question.options.length > 3 ? '1fr 1fr' : '1fr',
              gap: 10,
            }}>
              {question.options.map((opt, i) => {
                const isSelected = selected === i;
                const isPrevAnswered = isAnswered && answered[currentQ] === i;
                const isCorrectReveal = isAnswered && i === question.correct;
                const isWrong = isAnswered && answered[currentQ] === i && answered[currentQ] !== question.correct;

                let bg = 'rgba(255,255,255,0.03)';
                let border = '1px solid rgba(255,255,255,0.08)';
                let textColor = 'rgba(255,255,255,0.7)';
                let labelBg = 'rgba(255,255,255,0.06)';
                let labelColor = 'rgba(255,255,255,0.4)';

                if (isCorrectReveal) {
                  bg = 'rgba(0,212,122,0.08)'; border = '1px solid rgba(0,212,122,0.4)';
                  textColor = '#fff'; labelBg = 'rgba(0,212,122,0.2)'; labelColor = '#00d47a';
                } else if (isWrong) {
                  bg = 'rgba(255,80,80,0.07)'; border = '1px solid rgba(255,80,80,0.35)';
                  textColor = 'rgba(255,255,255,0.5)'; labelBg = 'rgba(255,80,80,0.15)'; labelColor = '#ff5050';
                } else if (isSelected && !isAnswered) {
                  bg = 'rgba(157,111,255,0.1)'; border = '1px solid rgba(157,111,255,0.5)';
                  textColor = '#fff'; labelBg = 'rgba(157,111,255,0.25)'; labelColor = '#9d6fff';
                }

                return (
                  <div
                    key={i}
                    onClick={() => handleSelect(i)}
                    style={{
                      padding: '14px 18px', borderRadius: 12,
                      display: 'flex', alignItems: 'center', gap: 14,
                      background: bg, border, cursor: isAnswered ? 'default' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      if (!isAnswered && selected !== i) {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(157,111,255,0.07)';
                        (e.currentTarget as HTMLElement).style.border = '1px solid rgba(157,111,255,0.25)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isAnswered && selected !== i) {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                        (e.currentTarget as HTMLElement).style.border = '1px solid rgba(255,255,255,0.08)';
                      }
                    }}
                  >
                    <div style={{
                      width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                      background: labelBg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700, color: labelColor,
                      transition: 'all 0.2s',
                    }}>
                      {isCorrectReveal ? '✓' : isWrong ? '✗' : OPTION_LABELS[i]}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: isSelected || isCorrectReveal ? 600 : 400, color: textColor, lineHeight: 1.4 }}>
                      {opt}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Feedback after answering */}
            {isAnswered && (
              <div style={{
                padding: '12px 16px', borderRadius: 12,
                background: wasCorrect ? 'rgba(0,212,122,0.07)' : 'rgba(255,80,80,0.07)',
                border: `1px solid ${wasCorrect ? 'rgba(0,212,122,0.25)' : 'rgba(255,80,80,0.25)'}`,
                display: 'flex', alignItems: 'center', gap: 10,
                fontSize: 13,
                color: wasCorrect ? '#00d47a' : '#ff7070',
              }}>
                <span style={{ fontSize: 18 }}>{wasCorrect ? '🎯' : '💭'}</span>
                <span>
                  {wasCorrect
                    ? 'Correct! Strong logical reasoning detected.'
                    : `Not quite — the correct answer was "${question.options[question.correct]}". Keep going!`}
                </span>
              </div>
            )}

            {/* Actions row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={handlePrev}
                  disabled={currentQ === 0}
                  style={{
                    padding: '10px 22px', borderRadius: 10,
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: currentQ === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)',
                    fontSize: 13, fontWeight: 600, cursor: currentQ === 0 ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s',
                  }}
                >← Previous</button>

                {!isAnswered && (
                  <button
                    onClick={() => setShowHint(h => !h)}
                    style={{
                      padding: '10px 16px', borderRadius: 10,
                      background: showHint ? 'rgba(0,200,232,0.1)' : 'transparent',
                      border: `1px solid ${showHint ? 'rgba(0,200,232,0.3)' : 'rgba(255,255,255,0.08)'}`,
                      color: showHint ? '#00c8e8' : 'rgba(255,255,255,0.4)',
                      fontSize: 12, cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >💡 Hint</button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {selected === null && !isAnswered && (
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
                    Select an answer to continue
                  </span>
                )}
                <button
                  onClick={handleNext}
                  disabled={selected === null && !isAnswered}
                  style={{
                    padding: '11px 30px', borderRadius: 10,
                    background: (selected !== null || isAnswered)
                      ? 'linear-gradient(135deg, #9d6fff, #7b4fd4)'
                      : 'rgba(255,255,255,0.06)',
                    border: 'none',
                    color: (selected !== null || isAnswered) ? '#fff' : 'rgba(255,255,255,0.2)',
                    fontSize: 14, fontWeight: 700, cursor: (selected !== null || isAnswered) ? 'pointer' : 'not-allowed',
                    boxShadow: (selected !== null || isAnswered) ? '0 0 24px rgba(157,111,255,0.3)' : 'none',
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
            background: 'rgba(0,200,232,0.04)',
            border: '1px solid rgba(0,200,232,0.13)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: 'rgba(0,200,232,0.12)',
              border: '1px solid rgba(0,200,232,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
            }}>🤖</div>
            <div>
              <div style={{ fontSize: 11, color: '#00c8e8', fontWeight: 700, marginBottom: 2 }}>AI Mentor — Live Insight</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>
                Your logical reasoning patterns suggest strong alignment with{' '}
                <strong style={{ color: '#fff' }}>Data Science</strong> and{' '}
                <strong style={{ color: '#fff' }}>Quantum Computing</strong>.{' '}
                You're scoring in the top <strong style={{ color: '#00d47a' }}>12%</strong> on this module.
              </div>
            </div>
            <button style={{
              marginLeft: 'auto', flexShrink: 0, padding: '7px 14px', borderRadius: 8,
              background: 'rgba(0,200,232,0.1)', border: '1px solid rgba(0,200,232,0.25)',
              color: '#00c8e8', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>Ask AI →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
