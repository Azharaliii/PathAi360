import './_group.css';

// Radar chart data for Career DNA
const dnaAxes = [
  'Analytical', 'Creative', 'Technical', 'Leadership',
  'Social', 'Entrepreneurial', 'Artistic', 'Scientific',
];
const dnaScores = [88, 72, 91, 65, 58, 74, 45, 84];

function RadarChart() {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = 80;
  const levels = 4;

  const angleStep = (Math.PI * 2) / dnaAxes.length;

  const getPoint = (angle: number, radius: number) => ({
    x: cx + radius * Math.cos(angle - Math.PI / 2),
    y: cy + radius * Math.sin(angle - Math.PI / 2),
  });

  const polygonPoints = dnaScores
    .map((score, i) => {
      const pt = getPoint(i * angleStep, (score / 100) * r);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Circles */}
      {[...Array(levels)].map((_, l) => (
        <circle key={l} cx={cx} cy={cy} r={(r / levels) * (l + 1)} className="radar-circle" />
      ))}
      {/* Axes */}
      {dnaAxes.map((_, i) => {
        const outer = getPoint(i * angleStep, r);
        return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} className="radar-axis" />;
      })}
      {/* Polygon */}
      <polygon points={polygonPoints} className="radar-polygon" />
      {/* Dots */}
      {dnaScores.map((score, i) => {
        const pt = getPoint(i * angleStep, (score / 100) * r);
        return <circle key={i} cx={pt.x} cy={pt.y} r={3} className="radar-dot" />;
      })}
      {/* Labels */}
      {dnaAxes.map((label, i) => {
        const pt = getPoint(i * angleStep, r + 18);
        return (
          <text key={i} x={pt.x} y={pt.y} textAnchor="middle" dominantBaseline="middle"
            style={{ fontSize: 7, fill: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
            {label}
          </text>
        );
      })}
    </svg>
  );
}

const topCareers = [
  { rank: 1, title: 'AI Research Scientist', match: 97, salary: '$145K–$240K', growth: '+38%', risk: 'Very Low', domain: 'Technology', color: '#00d47a' },
  { rank: 2, title: 'Data Science Lead', match: 94, salary: '$130K–$200K', growth: '+32%', risk: 'Low', domain: 'Technology', color: '#00c8e8' },
  { rank: 3, title: 'Quantum Computing Engineer', match: 91, salary: '$160K–$280K', growth: '+51%', risk: 'Very Low', domain: 'Space Tech', color: '#9d6fff' },
  { rank: 4, title: 'Biotech Research Director', match: 87, salary: '$120K–$190K', growth: '+28%', risk: 'Low', domain: 'Biotechnology', color: '#00d47a' },
  { rank: 5, title: 'Climate Systems Engineer', match: 85, salary: '$115K–$175K', growth: '+45%', risk: 'Very Low', domain: 'Climate Tech', color: '#00c8e8' },
];

const futureScenarios = [
  { year: 2030, title: 'AI Research Lead', org: 'Google DeepMind', salary: '$220K', level: 'Senior', icon: '🔬' },
  { year: 2035, title: 'VP of AI Strategy', org: 'Fortune 500 Tech Co.', salary: '$380K', level: 'Executive', icon: '📈' },
  { year: 2040, title: 'Chief AI Officer', org: 'Global Tech Firm', salary: '$650K+', level: 'C-Suite', icon: '🌐' },
];

const universities = [
  { name: 'MIT', country: '🇺🇸', program: 'Comp. Science & AI', match: 96, rank: '#1 World' },
  { name: 'Stanford', country: '🇺🇸', program: 'AI & ML', match: 94, rank: '#2 World' },
  { name: 'ETH Zürich', country: '🇨🇭', program: 'Computational Science', match: 91, rank: '#7 World' },
  { name: 'Cambridge', country: '🇬🇧', program: 'Computer Science', match: 89, rank: '#3 World' },
];

const skills = [
  { name: 'Machine Learning', priority: 'Critical', weeks: 8 },
  { name: 'Python & TensorFlow', priority: 'Critical', weeks: 6 },
  { name: 'Research Methods', priority: 'High', weeks: 10 },
  { name: 'Statistics & Math', priority: 'High', weeks: 12 },
  { name: 'Technical Writing', priority: 'Medium', weeks: 4 },
];

export function Results() {
  return (
    <div className="pathai-root" style={{ background: '#05050f', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{
        background: 'rgba(5,5,15,0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 32px',
        height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #00d47a, #00c8e8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 900, color: '#000' }}>P</div>
          <span className="pathai-heading" style={{ fontSize: 16, fontWeight: 700 }}>PathAI <span className="gradient-text">360</span></span>
          <span style={{ margin: '0 8px', color: 'rgba(255,255,255,0.2)' }}>›</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Career Intelligence Report</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" style={{ padding: '7px 16px', fontSize: 12 }}>📤 Share Report</button>
          <button className="btn-primary" style={{ padding: '7px 16px', fontSize: 12 }}>⬇ Download PDF</button>
        </div>
      </div>

      <div style={{ padding: '28px 32px', maxWidth: 1200, margin: '0 auto' }}>

        {/* Hero Result Banner */}
        <div className="glass-card" style={{
          padding: '28px 32px', marginBottom: 24,
          background: 'linear-gradient(135deg, rgba(0,212,122,0.06), rgba(0,200,232,0.04), rgba(157,111,255,0.06))',
          border: '1px solid rgba(0,212,122,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 32,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{
              width: 72, height: 72, borderRadius: 20,
              background: 'linear-gradient(135deg, rgba(0,212,122,0.2), rgba(0,200,232,0.2))',
              border: '2px solid rgba(0,212,122,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
            }}>🧠</div>
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                <span className="tag tag-green">INTJ</span>
                <span className="tag tag-cyan">The Architect</span>
              </div>
              <h1 className="pathai-heading" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>
                Alex Chen's Career Intelligence Profile
              </h1>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
                Assessment completed June 23, 2026 · 6 modules · 210 questions analyzed
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
            {[
              { label: 'Overall Score', value: '94/100', color: '#00d47a' },
              { label: 'Top Career Match', value: '97%', color: '#00c8e8' },
              { label: 'AI Risk', value: '4/100', color: '#9d6fff' },
            ].map(m => (
              <div key={m.label} style={{ textAlign: 'center' }}>
                <div className="pathai-heading" style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 1: DNA Radar + Top Careers */}
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, marginBottom: 20 }}>

          {/* Career DNA */}
          <div className="glass-card" style={{ padding: 24, border: '1px solid rgba(0,212,122,0.12)' }}>
            <div style={{ marginBottom: 16 }}>
              <span className="tag tag-green" style={{ marginBottom: 8, display: 'inline-block' }}>Career DNA</span>
              <h3 className="pathai-heading" style={{ fontSize: 16, fontWeight: 700 }}>Your 20-Trait Profile</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <RadarChart />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Technical', score: 91, color: '#00d47a' },
                { label: 'Analytical', score: 88, color: '#00c8e8' },
                { label: 'Scientific', score: 84, color: '#9d6fff' },
                { label: 'Creative', score: 72, color: '#00d47a' },
              ].map(t => (
                <div key={t.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{t.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: t.color }}>{t.score}</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                    <div style={{ width: `${t.score}%`, height: '100%', background: t.color, borderRadius: 2, opacity: 0.85 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Career Matches */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span className="tag tag-cyan" style={{ marginBottom: 8, display: 'inline-block' }}>AI Matched</span>
                <h3 className="pathai-heading" style={{ fontSize: 16, fontWeight: 700 }}>Top Career Matches</h3>
              </div>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Ranked from 100+ careers</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {topCareers.map(career => (
                <div key={career.rank} className="glass-card" style={{
                  padding: '14px 18px',
                  border: `1px solid ${career.rank === 1 ? 'rgba(0,212,122,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  background: career.rank === 1 ? 'rgba(0,212,122,0.06)' : 'rgba(255,255,255,0.02)',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', gap: 14,
                }}>
                  <div className="pathai-heading" style={{
                    fontSize: 20, fontWeight: 900, color: career.rank === 1 ? career.color : 'rgba(255,255,255,0.2)',
                    width: 24, flexShrink: 0, textAlign: 'center',
                  }}>#{career.rank}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{career.title}</span>
                      <span className={`tag ${career.rank === 1 ? 'tag-green' : career.rank === 2 ? 'tag-cyan' : 'tag-purple'}`} style={{ fontSize: 10, padding: '2px 8px' }}>
                        {career.domain}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{career.salary}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexShrink: 0 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: career.color }}>{career.match}%</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>match</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#00d47a' }}>{career.growth}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>growth</div>
                    </div>
                    <div style={{
                      padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600,
                      background: 'rgba(0,212,122,0.1)', color: '#00d47a',
                      border: '1px solid rgba(0,212,122,0.2)',
                    }}>
                      🛡 {career.risk} Risk
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Future Simulator + Universities */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

          {/* Future Simulator */}
          <div className="glass-card" style={{ padding: 24, border: '1px solid rgba(157,111,255,0.15)' }}>
            <span className="tag tag-purple" style={{ marginBottom: 8, display: 'inline-block' }}>Future Simulator</span>
            <h3 className="pathai-heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Your Career Timeline</h3>
            <div style={{ position: 'relative', paddingLeft: 24 }}>
              <div style={{ position: 'absolute', left: 10, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg, #9d6fff, rgba(157,111,255,0.1))' }} />
              {futureScenarios.map((s, i) => (
                <div key={s.year} style={{ position: 'relative', marginBottom: i < futureScenarios.length - 1 ? 24 : 0 }}>
                  <div style={{
                    position: 'absolute', left: -19, top: 14,
                    width: 10, height: 10, borderRadius: '50%',
                    background: '#9d6fff',
                    boxShadow: '0 0 10px rgba(157,111,255,0.6)',
                    border: '2px solid rgba(157,111,255,0.3)',
                  }} />
                  <div className="glass-card" style={{
                    padding: '14px 16px',
                    border: '1px solid rgba(157,111,255,0.1)',
                    background: 'rgba(157,111,255,0.04)',
                    borderRadius: 12,
                    display: 'flex', gap: 14, alignItems: 'center',
                  }}>
                    <div style={{ fontSize: 24 }}>{s.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                        <span style={{ fontSize: 11, color: '#9d6fff', fontWeight: 700 }}>{s.year}</span>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{s.level}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{s.title}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{s.org}</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#00d47a' }}>{s.salary}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Universities + Skills */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="glass-card" style={{ padding: 24, border: '1px solid rgba(0,200,232,0.12)' }}>
              <span className="tag tag-cyan" style={{ marginBottom: 8, display: 'inline-block' }}>University Matcher</span>
              <h3 className="pathai-heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Top University Matches</h3>
              {universities.map(uni => (
                <div key={uni.name} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{uni.country}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{uni.name}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{uni.program}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{uni.rank}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#00c8e8' }}>{uni.match}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card" style={{ padding: 24, border: '1px solid rgba(0,212,122,0.12)' }}>
              <span className="tag tag-green" style={{ marginBottom: 8, display: 'inline-block' }}>Learning Roadmap</span>
              <h3 className="pathai-heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Priority Skills to Build</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {skills.map(skill => (
                  <div key={skill.name} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 12px', borderRadius: 8,
                    background: skill.priority === 'Critical' ? 'rgba(0,212,122,0.06)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${skill.priority === 'Critical' ? 'rgba(0,212,122,0.15)' : 'rgba(255,255,255,0.05)'}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: skill.priority === 'Critical' ? '#00d47a' : skill.priority === 'High' ? '#00c8e8' : '#9d6fff',
                      }} />
                      <span style={{ fontSize: 13, color: '#fff' }}>{skill.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4,
                        background: skill.priority === 'Critical' ? 'rgba(0,212,122,0.1)' : 'rgba(0,200,232,0.1)',
                        color: skill.priority === 'Critical' ? '#00d47a' : '#00c8e8',
                      }}>{skill.priority}</span>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{skill.weeks}w</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="glass-card" style={{
          padding: '24px 32px',
          background: 'linear-gradient(135deg, rgba(0,212,122,0.06), rgba(157,111,255,0.06))',
          border: '1px solid rgba(0,212,122,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <h3 className="pathai-heading" style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
              Ready to start your journey to <span className="gradient-text">AI Research Scientist?</span>
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
              Connect with AI Mentor · Book university counseling · Join the community
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
            <button className="btn-secondary" style={{ fontSize: 13, padding: '10px 20px' }}>Talk to AI Mentor 🤖</button>
            <button className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }}>Create Learning Plan →</button>
          </div>
        </div>

      </div>
    </div>
  );
}
