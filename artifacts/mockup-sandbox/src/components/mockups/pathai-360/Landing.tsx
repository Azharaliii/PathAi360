import './_group.css';

function navigate(page: 'Landing' | 'Assessment' | 'Results') {
  window.location.href = window.location.href.replace(/\/pathai-360\/[^?#]+/, `/pathai-360/${page}`);
}

const NAV_LINKS = [
  { label: 'Features',     anchor: 'features'     },
  { label: 'Careers',      anchor: 'careers'      },
  { label: 'Universities', anchor: 'universities' },
  { label: 'Scholarships', anchor: 'scholarships' },
  { label: 'Pricing',      anchor: 'pricing'      },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const STATS = [
  { value: '85K+',  label: 'Pakistani students guided', color: 'var(--green)'  },
  { value: '120+',  label: 'Career paths mapped',        color: 'var(--cyan)'   },
  { value: '96%',   label: 'AI match accuracy',          color: 'var(--purple)' },
  { value: '18',    label: 'Top Pakistani universities',  color: 'var(--green)'  },
];

const FEATURES = [
  { icon: '🧠', title: 'MBTI + Career DNA',       desc: '60-question personality deep-dive mapped to 20 career traits tailored for Pakistan\'s job market.',       color: 'var(--green)',  bg: 'var(--green-pale)'  },
  { icon: '🎯', title: 'AI Career Matching',       desc: 'Match with 120+ careers ranked by compatibility — from FMCG and banking to deep tech and startups.',     color: 'var(--cyan)',   bg: 'var(--cyan-pale)'   },
  { icon: '🏫', title: 'Pakistani University Match', desc: 'Get matched with LUMS, NUST, IBA, Aga Khan, FAST and 14 other top institutions based on your profile.', color: 'var(--purple)', bg: 'var(--purple-pale)' },
  { icon: '🎓', title: 'HEC & Global Scholarships', desc: 'Discover HEC scholarships, DAAD, Chevening, Fulbright and 50+ funding opportunities for Pakistanis.',   color: 'var(--green)',  bg: 'var(--green-pale)'  },
  { icon: '🔮', title: 'Future Simulator',          desc: 'Preview your career trajectory in 2030, 2035 and 2040 across Pakistan, Middle East and beyond.',         color: 'var(--cyan)',   bg: 'var(--cyan-pale)'   },
  { icon: '⚡', title: 'AI Automation Risk Index',  desc: 'Know which careers are safe and which face automation risk — crucial for making the right choice today.', color: 'var(--purple)', bg: 'var(--purple-pale)' },
];

const CAREERS = [
  'AI Engineer 🤖', 'Data Scientist 📊', 'Cybersecurity Analyst 🔐', 'Biomedical Engineer 🧬',
  'Investment Banker 💰', 'Environmental Engineer 🌱', 'Product Manager 📱', 'Quantum Physicist ⚛️',
  'Health Tech Founder 🏥', 'Policy Advisor 🇵🇰', 'UX Researcher 🎨', 'Space Systems Engineer 🚀',
];

const HOW = [
  { step: '01', title: 'Take 6 Assessments',      desc: 'Personality, aptitude, interests, learning style and more — 18 minutes total.', color: 'var(--green)'  },
  { step: '02', title: 'AI Builds Your Profile',   desc: 'Our model maps 20+ traits to generate your unique Career DNA.', color: 'var(--cyan)'   },
  { step: '03', title: 'Get Your Intelligence Report', desc: 'Detailed career matches, university fits, scholarships and a roadmap.', color: 'var(--purple)' },
];

const TESTIMONIALS = [
  { name: 'Fatima K.', city: 'Lahore', quote: 'PathAI matched me with biomedical engineering at NUST — exactly where I belong. The report changed everything.', avatar: 'FK', bg: 'var(--green-pale)', color: 'var(--green-dark)' },
  { name: 'Ahmed R.', city: 'Karachi', quote: 'I was torn between CS and finance. The Career DNA showed me fintech was my path. Now I\'m at IBA on a merit scholarship.', avatar: 'AR', bg: 'var(--cyan-pale)', color: '#0278aa' },
  { name: 'Zainab M.', city: 'Islamabad', quote: 'The HEC scholarship finder alone was worth it. PathAI helped me secure funding for my masters at Aga Khan University.', avatar: 'ZM', bg: 'var(--purple-pale)', color: 'var(--purple)' },
];

export function Landing() {
  return (
    <div className="pa-root" style={{ background: 'var(--bg)' }}>

      {/* ── Nav ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(246,248,255,0.92)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        height: 64, padding: '0 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, #00b963, #0ea5e9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 15, fontWeight: 900, color: '#fff',
          }}>P</div>
          <span className="pa-heading" style={{ fontSize: 18, fontWeight: 800, color: 'var(--txt1)' }}>
            PathAI <span style={{ color: 'var(--green)' }}>360</span>
          </span>
          <span style={{
            marginLeft: 6, fontSize: 10, fontWeight: 700, padding: '2px 8px',
            background: 'var(--green-pale)', color: 'var(--green-dark)',
            borderRadius: 100, border: '1px solid rgba(0,185,99,0.2)',
          }}>🇵🇰 Pakistan</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {NAV_LINKS.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.anchor)} className="btn-ghost" style={{ fontSize: 13 }}>{l.label}</button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="btn-ghost">Sign in</button>
          <button className="btn-primary" onClick={() => navigate('Assessment')} style={{ padding: '9px 22px', fontSize: 13 }}>Start Free →</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ padding: '88px 48px 72px', maxWidth: 1160, margin: '0 auto', textAlign: 'center' }}>

        {/* Hero badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          <span className="tag tag-green" style={{ fontSize: 12, padding: '5px 14px' }}>
            <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 2s ease-in-out infinite' }} />
            🇵🇰 Pakistan's #1 AI Career Platform
          </span>
        </div>

        <h1 className="pa-heading fade-up" style={{
          fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
          fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em',
          color: 'var(--txt1)', marginBottom: 22,
        }}>
          Find Your Perfect Career<br />
          <span style={{ color: 'var(--green)' }}>with AI Intelligence</span>
        </h1>

        <p style={{
          fontSize: 18, color: 'var(--txt2)', maxWidth: 580, margin: '0 auto 40px',
          lineHeight: 1.7,
        }}>
          PathAI 360 analyses your personality, aptitude, and interests to match you with careers, Pakistani universities, and scholarships — all in one report.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => navigate('Assessment')} style={{ fontSize: 15, padding: '14px 36px' }}>
            Start Free Assessment →
          </button>
          <button className="btn-outline" onClick={() => navigate('Results')} style={{ fontSize: 15, padding: '14px 36px' }}>
            View Sample Report
          </button>
        </div>
        <p style={{ fontSize: 13, color: 'var(--txt3)', marginBottom: 56 }}>
          No credit card · 18 minutes · Instant results · Available in English & اردو
        </p>

        {/* Career pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 760, margin: '0 auto' }}>
          {CAREERS.map(c => (
            <span key={c} className="card" style={{
              padding: '7px 16px', borderRadius: 100,
              fontSize: 13, fontWeight: 500, color: 'var(--txt2)',
              boxShadow: 'none', border: '1.5px solid var(--border)',
            }}>{c}</span>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '40px 48px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              textAlign: 'center', padding: '12px 24px',
              borderRight: i < 3 ? '1px solid var(--border)' : 'none',
            }}>
              <div className="pa-heading" style={{ fontSize: 34, fontWeight: 900, color: s.color, marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'var(--txt3)', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" style={{ padding: '80px 48px', maxWidth: 1160, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="tag tag-cyan" style={{ marginBottom: 14, display: 'inline-flex' }}>Everything in one platform</span>
          <h2 className="pa-heading" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--txt1)' }}>
            Built for Pakistani students
          </h2>
          <p style={{ color: 'var(--txt2)', marginTop: 10, fontSize: 15, maxWidth: 500, margin: '10px auto 0' }}>
            Every feature is designed around the unique opportunities and challenges of Pakistan's education landscape.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {FEATURES.map(f => (
            <div key={f.title} className="card card-hover" style={{ padding: 28 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12, fontSize: 22,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: f.bg, marginBottom: 16,
              }}>{f.icon}</div>
              <h3 className="pa-heading" style={{ fontSize: 16, fontWeight: 700, color: 'var(--txt1)', marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--txt2)', lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="universities" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '72px 48px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="tag tag-purple" style={{ marginBottom: 14, display: 'inline-flex' }}>Simple process</span>
            <h2 className="pa-heading" style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--txt1)' }}>
              Get your report in 3 steps
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32 }}>
            {HOW.map((h, i) => (
              <div key={h.step} style={{ textAlign: 'center', position: 'relative' }}>
                {i < 2 && (
                  <div style={{ position: 'absolute', top: 28, left: '60%', width: '40%', height: 2, background: 'var(--border)', zIndex: 0 }} />
                )}
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: h.color, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 900, margin: '0 auto 20px',
                  position: 'relative', zIndex: 1,
                  boxShadow: `0 6px 20px ${h.color}40`,
                }}>{h.step}</div>
                <h3 className="pa-heading" style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt1)', marginBottom: 8 }}>{h.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--txt2)', lineHeight: 1.6 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Assessment preview ── */}
      <section id="careers" style={{ padding: '80px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <span className="tag tag-green" style={{ marginBottom: 16, display: 'inline-flex' }}>6 modules included</span>
            <h2 className="pa-heading" style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--txt1)', marginBottom: 14 }}>
              Understand yourself at every level
            </h2>
            <p style={{ color: 'var(--txt2)', lineHeight: 1.7, marginBottom: 28, fontSize: 15 }}>
              Our AI combines MBTI, RIASEC, aptitude scores, and learning style into a single unified Career DNA profile — then maps it to Pakistan's real job market.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { name: 'MBTI Personality (60 Q)', pct: 100, color: 'var(--green)' },
                { name: 'Career DNA Traits (40 Q)', pct: 100, color: 'var(--cyan)' },
                { name: 'Aptitude Testing (30 Q)', pct: 40,  color: 'var(--purple)' },
                { name: 'RIASEC Interests (36 Q)', pct: 0,   color: 'var(--green)' },
              ].map(item => (
                <div key={item.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--txt2)' }}>{item.name}</span>
                    <span style={{ fontSize: 12, color: item.pct === 100 ? 'var(--green)' : item.pct > 0 ? 'var(--purple)' : 'var(--txt3)', fontWeight: 600 }}>
                      {item.pct === 100 ? '✓ Complete' : item.pct > 0 ? 'In progress' : 'Upcoming'}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${item.pct}%`, background: `linear-gradient(90deg, ${item.color}, ${item.color}bb)` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sample question card */}
          <div className="card" style={{ padding: 28, boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <span className="tag tag-purple">⚡ Aptitude · Logical Reasoning</span>
              <span style={{ fontSize: 12, color: 'var(--txt3)' }}>Q12 of 30</span>
            </div>
            <p className="pa-heading" style={{ fontSize: 16, fontWeight: 700, color: 'var(--txt1)', lineHeight: 1.5, marginBottom: 4 }}>
              When working on a project, you prefer to:
            </p>
            <p style={{ fontSize: 12, color: 'var(--txt3)', marginBottom: 18 }}>Choose the option that feels most natural to you</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {[
                { label: 'Follow a structured plan step-by-step', selected: true },
                { label: 'Adapt as you go based on what feels right', selected: false },
                { label: 'Research thoroughly before starting', selected: false },
                { label: 'Collaborate with others for ideas', selected: false },
              ].map((opt, i) => (
                <div key={i} style={{
                  padding: '11px 14px', borderRadius: 10,
                  border: opt.selected ? '1.5px solid var(--green)' : '1.5px solid var(--border)',
                  background: opt.selected ? 'var(--green-pale)' : 'var(--surface)',
                  display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    border: `2px solid ${opt.selected ? 'var(--green)' : 'var(--border-med)'}`,
                    background: opt.selected ? 'var(--green)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {opt.selected && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
                  </div>
                  <span style={{ fontSize: 13, color: opt.selected ? 'var(--green-dark)' : 'var(--txt2)', fontWeight: opt.selected ? 600 : 400 }}>
                    {opt.label}
                  </span>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => navigate('Assessment')} style={{ width: '100%', justifyContent: 'center' }}>Start Assessment →</button>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="scholarships" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '72px 48px' }}>
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <span className="tag tag-green" style={{ marginBottom: 14, display: 'inline-flex' }}>Real Pakistani students</span>
            <h2 className="pa-heading" style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--txt1)' }}>
              They found their direction
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="card" style={{ padding: 24 }}>
                <p style={{ fontSize: 14, color: 'var(--txt2)', lineHeight: 1.7, marginBottom: 18, fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                    background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, color: t.color,
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--txt1)' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--txt3)' }}>🇵🇰 {t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="pricing" style={{ padding: '72px 48px' }}>
        <div style={{
          maxWidth: 760, margin: '0 auto', textAlign: 'center',
          background: 'linear-gradient(135deg, #e8faf2, #f0f9ff)',
          border: '1.5px solid rgba(0,185,99,0.2)',
          borderRadius: 24, padding: '60px 48px',
        }}>
          <span className="tag tag-green" style={{ marginBottom: 16, display: 'inline-flex', fontSize: 13 }}>Free to start</span>
          <h2 className="pa-heading" style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', color: 'var(--txt1)', marginBottom: 14 }}>
            Ready to find your calling?
          </h2>
          <p style={{ color: 'var(--txt2)', marginBottom: 32, fontSize: 15, lineHeight: 1.7 }}>
            Join 85,000+ Pakistani students who discovered their ideal career path with PathAI 360.
          </p>
          <button className="btn-primary" onClick={() => navigate('Assessment')} style={{ fontSize: 16, padding: '14px 44px' }}>
            Start Your Free Assessment →
          </button>
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--txt3)' }}>
            No credit card required · Available in English & اردو
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 48px', background: 'var(--surface)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: 'linear-gradient(135deg, #00b963, #0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: '#fff' }}>P</div>
          <span style={{ fontSize: 14, color: 'var(--txt3)' }}>PathAI 360 — Pakistan © 2026</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy', 'Terms', 'Contact', 'اردو'].map(l => (
            <span key={l} style={{ fontSize: 13, color: 'var(--txt3)', cursor: 'pointer' }}>{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}
