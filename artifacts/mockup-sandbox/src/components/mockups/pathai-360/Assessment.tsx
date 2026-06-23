import './_group.css';
import { useState } from 'react';

const assessmentModules = [
  { id: 'mbti', icon: '🧠', name: 'Personality', shortName: 'MBTI', color: '#00d47a', questions: 60, est: '8 min', done: true },
  { id: 'dna', icon: '🔬', name: 'Career DNA', shortName: 'Traits', color: '#00c8e8', questions: 40, est: '6 min', done: true },
  { id: 'apt', icon: '⚡', name: 'Aptitude', shortName: 'Skills', color: '#9d6fff', questions: 30, est: '5 min', active: true },
  { id: 'riasec', icon: '🎯', name: 'Interests', shortName: 'RIASEC', color: '#00d47a', questions: 36, est: '4 min' },
  { id: 'learn', icon: '📚', name: 'Learning', shortName: 'Style', color: '#00c8e8', questions: 20, est: '3 min' },
  { id: 'entre', icon: '🚀', name: 'Entrepreneur', shortName: 'EQ', color: '#9d6fff', questions: 24, est: '3 min' },
];

const currentQuestion = {
  section: 'Logical Reasoning',
  number: 7,
  total: 30,
  text: 'A company\'s revenue grew from $2.4M to $3.6M over 3 years. What was the approximate compound annual growth rate?',
  type: 'multiple-choice',
  options: ['14.5%', '16.7%', '14.5%', '20.0%', '33.3%'],
};

const dnaTraits = [
  { name: 'Analytical', score: 88, color: '#00d47a' },
  { name: 'Creative', score: 72, color: '#00c8e8' },
  { name: 'Leadership', score: 65, color: '#9d6fff' },
  { name: 'Technical', score: 91, color: '#00d47a' },
  { name: 'Social', score: 58, color: '#00c8e8' },
  { name: 'Detail-oriented', score: 85, color: '#9d6fff' },
];

const aptitudeCategories = [
  { name: 'Logical', score: 82, icon: '🔢' },
  { name: 'Verbal', score: 74, icon: '📝' },
  { name: 'Spatial', score: 68, icon: '🗺️' },
  { name: 'Memory', score: 79, icon: '💾' },
];

const [selectedAnswer] = useState(0);

export function Assessment() {
  return (
    <div className="pathai-root" style={{ background: '#05050f', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Top bar */}
      <div style={{
        background: 'rgba(5,5,15,0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 32px',
        height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: 'linear-gradient(135deg, #00d47a, #00c8e8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 900, color: '#000',
          }}>P</div>
          <span className="pathai-heading" style={{ fontSize: 16, fontWeight: 700 }}>PathAI <span className="gradient-text">360</span></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>Overall Progress</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 160, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <div style={{ width: '42%', height: '100%', background: 'linear-gradient(90deg, #00d47a, #00c8e8)', borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 12, color: '#00d47a', fontWeight: 600 }}>42%</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #9d6fff, #00c8e8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700,
            }}>A</div>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>Alex Chen</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* Sidebar */}
        <div style={{
          width: 220,
          background: 'rgba(255,255,255,0.02)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          padding: '24px 16px',
          display: 'flex', flexDirection: 'column', gap: 8,
          flexShrink: 0,
          overflowY: 'auto',
        }}>
          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, paddingLeft: 8 }}>Assessments</p>
          {assessmentModules.map(mod => (
            <div key={mod.id} style={{
              padding: '10px 12px',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 10,
              background: mod.active ? `rgba(157,111,255,0.1)` : mod.done ? 'transparent' : 'transparent',
              border: mod.active ? '1px solid rgba(157,111,255,0.3)' : '1px solid transparent',
              cursor: 'pointer',
              position: 'relative',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: `${mod.color}18`,
                border: `1px solid ${mod.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14,
              }}>{mod.icon}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: mod.done || mod.active ? '#fff' : 'rgba(255,255,255,0.4)' }}>{mod.name}</div>
                <div style={{ fontSize: 10, color: mod.done ? '#00d47a' : mod.active ? mod.color : 'rgba(255,255,255,0.3)' }}>
                  {mod.done ? '✓ Complete' : mod.active ? `Q7 of ${mod.questions}` : `${mod.est} est.`}
                </div>
              </div>
              {mod.done && (
                <div style={{
                  position: 'absolute', right: 10,
                  width: 18, height: 18, borderRadius: '50%',
                  background: 'rgba(0,212,122,0.15)',
                  border: '1px solid rgba(0,212,122,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, color: '#00d47a',
                }}>✓</div>
              )}
            </div>
          ))}

          {/* Completed traits preview */}
          <div style={{ marginTop: 16 }}>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12, paddingLeft: 8 }}>Your Traits So Far</p>
            {dnaTraits.map(trait => (
              <div key={trait.name} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{trait.name}</span>
                  <span style={{ fontSize: 11, color: trait.color, fontWeight: 600 }}>{trait.score}</span>
                </div>
                <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                  <div style={{ width: `${trait.score}%`, height: '100%', background: trait.color, borderRadius: 2, opacity: 0.8 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: 32, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Aptitude sub-progress */}
          <div style={{ display: 'flex', gap: 12 }}>
            {aptitudeCategories.map((cat, i) => (
              <div key={cat.name} className="glass-card" style={{
                flex: 1, padding: '14px 16px', textAlign: 'center',
                border: i === 0 ? '1px solid rgba(157,111,255,0.3)' : '1px solid rgba(255,255,255,0.06)',
                background: i === 0 ? 'rgba(157,111,255,0.08)' : 'rgba(255,255,255,0.02)',
                borderRadius: 12,
              }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{cat.icon}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: i < 2 ? '#00d47a' : i === 2 ? '#9d6fff' : 'rgba(255,255,255,0.4)' }}>
                  {i < 2 ? cat.score : i === 2 ? '—' : '—'}
                </div>
              </div>
            ))}
          </div>

          {/* Question card */}
          <div className="glass-card" style={{
            padding: 32, flex: 1,
            border: '1px solid rgba(157,111,255,0.15)',
            background: 'rgba(157,111,255,0.04)',
          }}>
            {/* Section + question number */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="tag tag-purple">⚡ {currentQuestion.section}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
                  {currentQuestion.number} / {currentQuestion.total}
                </span>
                <div style={{ width: 80, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                  <div style={{
                    width: `${(currentQuestion.number / currentQuestion.total) * 100}%`,
                    height: '100%', background: '#9d6fff', borderRadius: 2
                  }} />
                </div>
              </div>
            </div>

            <h2 className="pathai-heading" style={{
              fontSize: 20, fontWeight: 700, lineHeight: 1.5,
              marginBottom: 32, color: '#fff',
            }}>
              {currentQuestion.text}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }}>
              {currentQuestion.options.map((opt, i) => (
                <div key={i} className="glass-card" style={{
                  padding: '16px 20px', cursor: 'pointer',
                  border: i === 0 ? '1px solid rgba(157,111,255,0.5)' : '1px solid rgba(255,255,255,0.07)',
                  background: i === 0 ? 'rgba(157,111,255,0.12)' : 'rgba(255,255,255,0.03)',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', gap: 12,
                  transition: 'all 0.2s',
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                    border: `2px solid ${i === 0 ? '#9d6fff' : 'rgba(255,255,255,0.15)'}`,
                    background: i === 0 ? '#9d6fff' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700,
                    color: i === 0 ? '#fff' : 'rgba(255,255,255,0.4)',
                  }}>
                    {i === 0 ? '✓' : String.fromCharCode(65 + i)}
                  </div>
                  <span style={{
                    fontSize: 15, fontWeight: i === 0 ? 600 : 400,
                    color: i === 0 ? '#fff' : 'rgba(255,255,255,0.65)',
                  }}>{opt}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button className="btn-secondary" style={{ padding: '10px 24px', fontSize: 14 }}>← Previous</button>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>~12 min remaining</span>
                <button className="btn-primary" style={{ padding: '10px 28px', background: 'linear-gradient(135deg, #9d6fff, #7b4fd4)' }}>
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* AI insight chip */}
          <div className="glass-card" style={{
            padding: '14px 20px',
            border: '1px solid rgba(0,200,232,0.15)',
            background: 'rgba(0,200,232,0.04)',
            borderRadius: 12,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(0,200,232,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, flexShrink: 0,
            }}>🤖</div>
            <div>
              <div style={{ fontSize: 12, color: '#00c8e8', fontWeight: 600, marginBottom: 2 }}>AI Mentor Insight</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                Based on your responses so far, your logical reasoning patterns suggest strong alignment with <strong style={{ color: '#fff' }}>Data Science</strong> and <strong style={{ color: '#fff' }}>Systems Engineering</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
