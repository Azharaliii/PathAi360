import './_group.css';

const features = [
  { icon: '🧠', title: 'MBTI + Career DNA', desc: '60-question personality deep-dive mapped to 20 career traits', color: '#00d47a' },
  { icon: '🎯', title: 'AI Career Matching', desc: '100+ careers ranked by compatibility with your unique profile', color: '#00c8e8' },
  { icon: '🔮', title: 'Future Simulator', desc: 'See your career trajectory in 2030, 2035, and 2040', color: '#9d6fff' },
  { icon: '🌍', title: 'Global Opportunities', desc: 'Discover top countries and universities aligned to your path', color: '#00d47a' },
  { icon: '⚡', title: 'AI Risk Index', desc: 'Know which careers are future-proof against automation', color: '#00c8e8' },
  { icon: '💡', title: 'Hidden Talent Detector', desc: 'Uncover strengths you never knew you had', color: '#9d6fff' },
];

const stats = [
  { value: '2.4M+', label: 'Students assessed', color: '#00d47a' },
  { value: '100+', label: 'Career paths', color: '#00c8e8' },
  { value: '94%', label: 'Match accuracy', color: '#9d6fff' },
  { value: '47', label: 'Countries', color: '#00d47a' },
];

const careers = [
  'AI Engineer', 'Neurosurgeon', 'Climate Scientist', 'Quantum Physicist',
  'Biotech Founder', 'Space Architect', 'Cyber Analyst', 'Genomics Researcher',
  'VC Investor', 'Policy Strategist', 'UX Researcher', 'Robotics Engineer',
];

export function Landing() {
  return (
    <div className="pathai-root" style={{ background: '#05050f', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(5, 5, 15, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #00d47a, #00c8e8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 900, color: '#000',
          }}>P</div>
          <span className="pathai-heading" style={{ fontSize: 18, fontWeight: 700 }}>PathAI<span className="gradient-text"> 360</span></span>
        </div>
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {['Features', 'Careers', 'How it works', 'Pricing'].map(item => (
            <span key={item} style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#00d47a')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
            >{item}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="btn-secondary" style={{ padding: '8px 20px', fontSize: 13 }}>Sign in</button>
          <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 13 }}>Start Free →</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', padding: '100px 40px 80px', textAlign: 'center', overflow: 'hidden' }}>
        {/* Orbs */}
        <div className="glow-orb" style={{ width: 600, height: 600, background: 'rgba(0, 212, 122, 0.08)', top: -200, left: '50%', transform: 'translateX(-60%)' }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: 'rgba(157, 111, 255, 0.1)', top: 100, right: -100 }} />
        <div className="glow-orb" style={{ width: 300, height: 300, background: 'rgba(0, 200, 232, 0.08)', top: 200, left: -80 }} />

        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <span className="tag tag-green">
            <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#00d47a' }} />
            AI-Powered Career Intelligence
          </span>
        </div>

        <h1 className="pathai-heading animate-fade-in-up" style={{
          fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: 24,
          letterSpacing: '-0.03em',
        }}>
          Discover Your{' '}
          <span className="gradient-text">Perfect Career</span>
          <br />With AI Precision
        </h1>

        <p style={{
          fontSize: 18, color: 'rgba(255,255,255,0.55)',
          maxWidth: 600, margin: '0 auto 40px',
          lineHeight: 1.7,
        }}>
          PathAI 360 analyzes your personality, aptitude, and interests across 20 dimensions 
          to match you with careers where you'll truly thrive — globally.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 60, flexWrap: 'wrap' }}>
          <button className="btn-primary" style={{ fontSize: 16, padding: '14px 36px', display: 'flex', alignItems: 'center', gap: 8 }}>
            Take Free Assessment
            <span>→</span>
          </button>
          <button className="btn-secondary" style={{ fontSize: 16, padding: '14px 36px' }}>
            View Sample Report
          </button>
        </div>

        {/* Floating career pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', maxWidth: 800, margin: '0 auto' }}>
          {careers.map((career, i) => (
            <div key={career} className="glass-card" style={{
              padding: '8px 16px',
              borderRadius: 100,
              fontSize: 13,
              fontWeight: 500,
              color: i % 3 === 0 ? '#00d47a' : i % 3 === 1 ? '#00c8e8' : '#9d6fff',
              border: `1px solid ${i % 3 === 0 ? 'rgba(0,212,122,0.2)' : i % 3 === 1 ? 'rgba(0,200,232,0.2)' : 'rgba(157,111,255,0.2)'}`,
              animation: `float ${3 + (i % 3) * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
            }}>{career}</div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 40px 80px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20,
          maxWidth: 900, margin: '0 auto',
        }}>
          {stats.map(stat => (
            <div key={stat.label} className="glass-card" style={{ textAlign: 'center', padding: '28px 20px' }}>
              <div className="pathai-heading" style={{ fontSize: 36, fontWeight: 800, color: stat.color, marginBottom: 6 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 40px', background: 'rgba(255,255,255,0.015)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="tag tag-cyan" style={{ marginBottom: 16, display: 'inline-block' }}>Everything you need</span>
            <h2 className="pathai-heading" style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>
              Your complete career <span className="gradient-text">intelligence suite</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {features.map((f, i) => (
              <div key={f.title} className="glass-card" style={{
                padding: 28,
                border: `1px solid rgba(255,255,255,0.07)`,
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${f.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, marginBottom: 16,
                  border: `1px solid ${f.color}30`,
                }}>{f.icon}</div>
                <h3 className="pathai-heading" style={{ fontSize: 17, fontWeight: 700, marginBottom: 8, color: '#fff' }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{f.desc}</p>
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  width: 120, height: 120,
                  background: `radial-gradient(circle, ${f.color}08 0%, transparent 70%)`,
                  pointerEvents: 'none',
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Preview Strip */}
      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <span className="tag tag-purple" style={{ marginBottom: 16, display: 'inline-block' }}>6 assessments</span>
              <h2 className="pathai-heading" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
                Understand yourself<br />at every layer
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
                Our AI combines MBTI personality typing, RIASEC interests, aptitude scores, and learning style into a single unified Career DNA profile.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { name: 'MBTI Personality', pct: 100, color: '#00d47a' },
                  { name: 'Aptitude Testing', pct: 100, color: '#00c8e8' },
                  { name: 'RIASEC Interests', pct: 100, color: '#9d6fff' },
                  { name: 'Learning Style', pct: 100, color: '#00d47a' },
                ].map(item => (
                  <div key={item.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{item.name}</span>
                      <span style={{ fontSize: 12, color: item.color }}>Included ✓</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${item.pct}%`, background: `linear-gradient(90deg, ${item.color}, ${item.color}99)` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini assessment preview */}
            <div className="glass-card" style={{ padding: 28, border: '1px solid rgba(0,212,122,0.15)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Question 12 of 60</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} style={{
                      width: 20, height: 4, borderRadius: 2,
                      background: i < 2 ? '#00d47a' : 'rgba(255,255,255,0.1)',
                    }} />
                  ))}
                </div>
              </div>
              <div style={{
                padding: '16px 0 20px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                marginBottom: 20,
              }}>
                <p className="pathai-heading" style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.5, marginBottom: 4 }}>
                  When working on a project, you prefer to:
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Choose the option that feels most natural to you</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  'Follow a structured plan step-by-step',
                  'Adapt as you go based on what feels right',
                  'Research thoroughly before starting',
                  'Collaborate with others for ideas',
                ].map((opt, i) => (
                  <div key={opt} className="glass-card" style={{
                    padding: '12px 16px', cursor: 'pointer', fontSize: 14,
                    border: i === 0 ? '1px solid rgba(0,212,122,0.4)' : '1px solid rgba(255,255,255,0.06)',
                    background: i === 0 ? 'rgba(0,212,122,0.08)' : 'rgba(255,255,255,0.03)',
                    borderRadius: 10,
                    display: 'flex', alignItems: 'center', gap: 10,
                    color: i === 0 ? '#00d47a' : 'rgba(255,255,255,0.7)',
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%',
                      border: `2px solid ${i === 0 ? '#00d47a' : 'rgba(255,255,255,0.2)'}`,
                      background: i === 0 ? '#00d47a' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {i === 0 && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#000' }} />}
                    </div>
                    {opt}
                  </div>
                ))}
              </div>
              <button className="btn-primary" style={{ width: '100%', marginTop: 16, textAlign: 'center' }}>
                Next Question →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '60px 40px 80px' }}>
        <div style={{
          maxWidth: 800, margin: '0 auto', textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(0,212,122,0.08), rgba(0,200,232,0.06), rgba(157,111,255,0.08))',
          border: '1px solid rgba(0,212,122,0.15)',
          borderRadius: 24, padding: '56px 40px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div className="glow-orb" style={{ width: 400, height: 200, background: 'rgba(0,212,122,0.06)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
          <h2 className="pathai-heading" style={{ fontSize: 38, fontWeight: 800, marginBottom: 16, letterSpacing: '-0.02em' }}>
            Ready to find your <span className="gradient-text">life's direction?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 32, fontSize: 16 }}>
            Join 2.4 million students who found clarity with PathAI 360. Free to start.
          </p>
          <button className="btn-primary" style={{ fontSize: 17, padding: '16px 44px' }}>
            Start Your Assessment — Free →
          </button>
          <p style={{ marginTop: 16, fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            No credit card required · Takes 18 minutes · Instant results
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: 'linear-gradient(135deg, #00d47a, #00c8e8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 900, color: '#000',
          }}>P</div>
          <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>PathAI 360 © 2026</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy', 'Terms', 'Contact'].map(item => (
            <span key={item} style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', cursor: 'pointer' }}>{item}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}
