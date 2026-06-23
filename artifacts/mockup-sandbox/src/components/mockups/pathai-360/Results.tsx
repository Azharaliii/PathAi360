import './_group.css';

function navigate(page: 'Landing' | 'Assessment' | 'Results') {
  window.location.href = window.location.href.replace(/\/pathai-360\/[^?#]+/, `/pathai-360/${page}`);
}

const DNA_AXES  = ['Analytical','Creative','Technical','Leadership','Social','Entrepreneurial','Artistic','Scientific'];
const DNA_SCORES = [88, 72, 91, 65, 58, 74, 45, 84];

function RadarChart() {
  const size = 200; const cx = size/2; const cy = size/2; const r = 78;
  const step = (Math.PI * 2) / DNA_AXES.length;
  const pt = (angle: number, radius: number) => ({
    x: cx + radius * Math.cos(angle - Math.PI/2),
    y: cy + radius * Math.sin(angle - Math.PI/2),
  });
  const poly = DNA_SCORES.map((s,i) => { const p = pt(i*step,(s/100)*r); return `${p.x},${p.y}`; }).join(' ');
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {[1,2,3,4].map(l => <circle key={l} cx={cx} cy={cy} r={(r/4)*l} fill="none" stroke="#e4e9f2" strokeWidth="1" />)}
      {DNA_AXES.map((_,i) => { const o=pt(i*step,r); return <line key={i} x1={cx} y1={cy} x2={o.x} y2={o.y} stroke="#e4e9f2" strokeWidth="1"/>; })}
      <polygon points={poly} fill="rgba(0,185,99,0.12)" stroke="#00b963" strokeWidth="1.5" style={{ filter:'drop-shadow(0 0 4px rgba(0,185,99,0.3))' }} />
      {DNA_SCORES.map((s,i) => { const p=pt(i*step,(s/100)*r); return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#00b963"/>; })}
      {DNA_AXES.map((lbl,i) => { const p=pt(i*step,r+16); return <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" style={{fontSize:7,fill:'#7a8faa',fontFamily:'Inter,sans-serif'}}>{lbl}</text>; })}
    </svg>
  );
}

const TOP_CAREERS = [
  { rank:1, title:'AI Research Scientist',    match:97, salary:'PKR 3.5M–8M / yr', salaryUSD:'$145K+ abroad', growth:'+38%', risk:'Very Low', domain:'Technology',   color:'var(--green)'  },
  { rank:2, title:'Data Science Lead',         match:94, salary:'PKR 2.8M–5.5M / yr', salaryUSD:'$130K+ abroad', growth:'+32%', risk:'Low',      domain:'Technology',   color:'var(--cyan)'   },
  { rank:3, title:'Biomedical Engineer',        match:91, salary:'PKR 2.5M–6M / yr',   salaryUSD:'$90K+ abroad',  growth:'+28%', risk:'Very Low', domain:'Healthcare',   color:'var(--purple)' },
  { rank:4, title:'Cybersecurity Analyst',      match:87, salary:'PKR 2.2M–4.5M / yr', salaryUSD:'$110K+ abroad', growth:'+35%', risk:'Very Low', domain:'Tech',         color:'var(--green)'  },
  { rank:5, title:'Climate Systems Engineer',   match:85, salary:'PKR 2M–4M / yr',     salaryUSD:'$100K+ abroad', growth:'+45%', risk:'Very Low', domain:'Climate Tech', color:'var(--cyan)'   },
];

const FUTURE = [
  { year:2030, title:'Senior Data Scientist',    org:'LUMS / Local Tech Startup', salary:'PKR 3.5M',  level:'Senior',    icon:'🔬' },
  { year:2035, title:'Head of AI & Analytics',   org:'Fortune 500 or Gulf Region', salary:'PKR 8M+',  level:'Director',  icon:'📈' },
  { year:2040, title:'Chief Data & AI Officer',  org:'Global / Multinational',     salary:'$180K+',   level:'C-Suite',   icon:'🌐' },
];

const PKI_UNIS = [
  { name:'LUMS',           city:'Lahore',     flag:'🇵🇰', prog:'CS & Data Science',   match:95, type:'Private' },
  { name:'NUST',           city:'Islamabad',  flag:'🇵🇰', prog:'Computer Engineering', match:93, type:'Public'  },
  { name:'IBA Karachi',    city:'Karachi',    flag:'🇵🇰', prog:'Business Analytics',   match:90, type:'Public'  },
  { name:'Aga Khan Univ.', city:'Karachi',    flag:'🇵🇰', prog:'Health Informatics',   match:87, type:'Private' },
];

const GLOBAL_UNIS = [
  { name:'MIT',       country:'🇺🇸', match:96 },
  { name:'Stanford',  country:'🇺🇸', match:94 },
  { name:'ETH Zürich',country:'🇨🇭', match:91 },
  { name:'Cambridge', country:'🇬🇧', match:89 },
];

const SCHOLARSHIPS = [
  { name:'HEC Overseas Scholarship',   type:'Government', amt:'Full funding', deadline:'Aug 2026', color:'var(--green)'  },
  { name:'Fulbright Pakistan Program',  type:'US Govt',    amt:'Full funding', deadline:'Sep 2026', color:'var(--cyan)'   },
  { name:'DAAD Scholarship',            type:'German Govt',amt:'€950/mo',      deadline:'Oct 2026', color:'var(--purple)' },
  { name:'Chevening UK',                type:'UK Govt',    amt:'Full funding', deadline:'Nov 2026', color:'var(--green)'  },
];

const SKILLS = [
  { name:'Machine Learning',  priority:'Critical', weeks:8  },
  { name:'Python & SQL',      priority:'Critical', weeks:6  },
  { name:'Statistics',        priority:'High',     weeks:10 },
  { name:'Research Methods',  priority:'High',     weeks:8  },
  { name:'Technical Writing', priority:'Medium',   weeks:4  },
];

export function Results() {
  return (
    <div className="pa-root" style={{ background: 'var(--bg)' }}>

      {/* ── Header ── */}
      <div style={{
        position:'sticky', top:0, zIndex:100,
        background:'var(--surface)', borderBottom:'1px solid var(--border)',
        height:56, padding:'0 28px', boxShadow:'var(--shadow-sm)',
        display:'flex', alignItems:'center', justifyContent:'space-between',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer' }} onClick={() => navigate('Landing')}>
          <div style={{ width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#00b963,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:900,color:'#fff' }}>P</div>
          <span className="pa-heading" style={{fontSize:15,fontWeight:800,color:'var(--txt1)'}}>PathAI <span style={{color:'var(--green)'}}>360</span></span>
          <span style={{color:'var(--border-med)',margin:'0 4px'}}>›</span>
          <span style={{fontSize:13,color:'var(--txt3)'}}>Career Intelligence Report</span>
        </div>
        <div style={{display:'flex',gap:10}}>
          <button className="btn-outline" style={{padding:'7px 16px',fontSize:12}}>📤 Share</button>
          <button className="btn-primary"  style={{padding:'7px 16px',fontSize:12}}>⬇ Download PDF</button>
        </div>
      </div>

      <div style={{padding:'22px 28px', maxWidth:1200, margin:'0 auto'}}>

        {/* ── Hero result banner ── */}
        <div className="card" style={{
          padding:'24px 28px', marginBottom:20,
          background:'linear-gradient(135deg,#e8faf2,#f0f9ff,#f3eeff)',
          border:'1.5px solid rgba(0,185,99,0.2)',
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:24,
        }}>
          <div style={{display:'flex',alignItems:'center',gap:20}}>
            <div style={{
              width:68,height:68,borderRadius:18,
              background:'linear-gradient(135deg,var(--green-pale),var(--cyan-pale))',
              border:'2px solid rgba(0,185,99,0.3)',
              display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,
            }}>🧠</div>
            <div>
              <div style={{display:'flex',gap:8,marginBottom:6}}>
                <span className="tag tag-green">INTJ</span>
                <span className="tag tag-cyan">The Architect</span>
                <span className="tag tag-gray">🇵🇰 Karachi</span>
              </div>
              <h1 className="pa-heading" style={{fontSize:24,fontWeight:900,letterSpacing:'-0.02em',color:'var(--txt1)',marginBottom:3}}>
                Ahmed Raza's Career Intelligence Report
              </h1>
              <p style={{fontSize:13,color:'var(--txt3)'}}>Completed 23 June 2026 · 6 modules · 210 questions · AI-powered analysis</p>
            </div>
          </div>
          <div style={{display:'flex',gap:24,flexShrink:0}}>
            {[
              {label:'Overall Score',    value:'94/100', color:'var(--green)'  },
              {label:'Top Career Match', value:'97%',    color:'var(--cyan)'   },
              {label:'AI Automation Risk',value:'Low',   color:'var(--purple)' },
            ].map(m => (
              <div key={m.label} style={{textAlign:'center'}}>
                <div className="pa-heading" style={{fontSize:26,fontWeight:900,color:m.color}}>{m.value}</div>
                <div style={{fontSize:11,color:'var(--txt3)',marginTop:2}}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Row 1: DNA + Careers ── */}
        <div style={{display:'grid',gridTemplateColumns:'280px 1fr',gap:18,marginBottom:18}}>

          {/* Career DNA */}
          <div className="card" style={{padding:22}}>
            <span className="tag tag-green" style={{marginBottom:10,display:'inline-flex'}}>Career DNA</span>
            <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)',marginBottom:14}}>Your 20-Trait Profile</h3>
            <div style={{display:'flex',justifyContent:'center',marginBottom:14}}>
              <RadarChart />
            </div>
            {[
              {label:'Technical',  score:91,color:'var(--green)'},
              {label:'Analytical', score:88,color:'var(--cyan)'},
              {label:'Scientific', score:84,color:'var(--purple)'},
              {label:'Creative',   score:72,color:'var(--green)'},
            ].map(t => (
              <div key={t.label} style={{marginBottom:8}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                  <span style={{fontSize:12,color:'var(--txt2)'}}>{t.label}</span>
                  <span style={{fontSize:12,fontWeight:700,color:t.color}}>{t.score}</span>
                </div>
                <div className="progress-track" style={{height:5}}>
                  <div className="progress-fill" style={{width:`${t.score}%`,background:`linear-gradient(90deg,${t.color},${t.color}bb)`}}/>
                </div>
              </div>
            ))}
          </div>

          {/* Top Career Matches */}
          <div className="card" style={{padding:22}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
              <div>
                <span className="tag tag-cyan" style={{marginBottom:8,display:'inline-flex'}}>AI Matched</span>
                <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)'}}>Top Career Matches</h3>
              </div>
              <span style={{fontSize:12,color:'var(--txt3)'}}>From 120+ careers · Pakistan market</span>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              {TOP_CAREERS.map(c => (
                <div key={c.rank} className="card-hover" style={{
                  padding:'13px 16px',borderRadius:11,
                  display:'flex',alignItems:'center',gap:14,
                  background:c.rank===1?'var(--green-pale)':'var(--surface)',
                  border:`1.5px solid ${c.rank===1?'rgba(0,185,99,0.25)':'var(--border)'}`,
                }}>
                  <div className="pa-heading" style={{fontSize:20,fontWeight:900,color:c.rank===1?c.color:'var(--border-med)',width:24,textAlign:'center',flexShrink:0}}>#{c.rank}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:2}}>
                      <span style={{fontSize:14,fontWeight:700,color:'var(--txt1)'}}>{c.title}</span>
                      <span className="tag tag-gray" style={{fontSize:10}}>{c.domain}</span>
                    </div>
                    <div style={{fontSize:12,color:'var(--txt3)'}}>{c.salary}</div>
                    <div style={{fontSize:11,color:'var(--txt3)'}}>{c.salaryUSD}</div>
                  </div>
                  <div style={{display:'flex',gap:14,alignItems:'center',flexShrink:0}}>
                    <div style={{textAlign:'center'}}>
                      <div style={{fontSize:17,fontWeight:800,color:c.color}}>{c.match}%</div>
                      <div style={{fontSize:10,color:'var(--txt3)'}}>match</div>
                    </div>
                    <div style={{textAlign:'center'}}>
                      <div style={{fontSize:13,fontWeight:700,color:'var(--green)'}}>{c.growth}</div>
                      <div style={{fontSize:10,color:'var(--txt3)'}}>growth</div>
                    </div>
                    <span className="tag tag-green" style={{fontSize:10}}>🛡 {c.risk}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Row 2: Future + Universities + Scholarships ── */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:18,marginBottom:18}}>

          {/* Future Simulator */}
          <div className="card" style={{padding:22}}>
            <span className="tag tag-purple" style={{marginBottom:10,display:'inline-flex'}}>Future Simulator</span>
            <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)',marginBottom:16}}>Your Career Timeline</h3>
            <div style={{position:'relative',paddingLeft:22}}>
              <div style={{position:'absolute',left:8,top:0,bottom:0,width:2,background:'linear-gradient(180deg,var(--purple),rgba(124,58,237,0.1))'}}/>
              {FUTURE.map((s,i) => (
                <div key={s.year} style={{position:'relative',marginBottom:i<FUTURE.length-1?18:0}}>
                  <div style={{position:'absolute',left:-18,top:14,width:10,height:10,borderRadius:'50%',background:'var(--purple)',boxShadow:'0 0 8px rgba(124,58,237,0.4)'}}/>
                  <div className="card" style={{padding:'12px 14px',border:'1px solid rgba(124,58,237,0.12)',background:'var(--purple-pale)',borderRadius:11}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:2}}>
                      <span style={{fontSize:11,color:'var(--purple)',fontWeight:700}}>{s.year}</span>
                      <span style={{fontSize:10,color:'var(--txt3)'}}>{s.level}</span>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:2}}>
                      <span style={{fontSize:16}}>{s.icon}</span>
                      <span style={{fontSize:13,fontWeight:600,color:'var(--txt1)'}}>{s.title}</span>
                    </div>
                    <div style={{display:'flex',justifyContent:'space-between'}}>
                      <span style={{fontSize:11,color:'var(--txt3)'}}>{s.org}</span>
                      <span style={{fontSize:12,fontWeight:700,color:'var(--green)'}}>{s.salary}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Universities */}
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            <div className="card" style={{padding:22}}>
              <span className="tag tag-green" style={{marginBottom:10,display:'inline-flex'}}>🇵🇰 Pakistani Universities</span>
              <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)',marginBottom:14}}>Best Fit Universities</h3>
              {PKI_UNIS.map(u => (
                <div key={u.name} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'9px 0',borderBottom:'1px solid var(--border)'}}>
                  <div style={{display:'flex',alignItems:'center',gap:10}}>
                    <span style={{fontSize:16}}>{u.flag}</span>
                    <div>
                      <div style={{fontSize:13,fontWeight:600,color:'var(--txt1)'}}>{u.name} <span style={{fontSize:10,color:'var(--txt3)',fontWeight:400}}>· {u.city}</span></div>
                      <div style={{fontSize:11,color:'var(--txt3)'}}>{u.prog}</div>
                    </div>
                  </div>
                  <div style={{display:'flex',gap:8,alignItems:'center'}}>
                    <span className="tag tag-gray" style={{fontSize:9}}>{u.type}</span>
                    <span style={{fontSize:13,fontWeight:700,color:'var(--green)'}}>{u.match}%</span>
                  </div>
                </div>
              ))}
              <div style={{marginTop:12}}>
                <div style={{fontSize:10,color:'var(--txt3)',marginBottom:8,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em'}}>Also matched globally</div>
                <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                  {GLOBAL_UNIS.map(u => (
                    <span key={u.name} className="tag tag-gray">{u.country} {u.name} <span style={{color:'var(--green)',fontWeight:700}}>{u.match}%</span></span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Scholarships + Skills */}
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            <div className="card" style={{padding:22}}>
              <span className="tag tag-cyan" style={{marginBottom:10,display:'inline-flex'}}>Scholarships</span>
              <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)',marginBottom:14}}>You Qualify For</h3>
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                {SCHOLARSHIPS.map(s => (
                  <div key={s.name} style={{
                    padding:'11px 14px',borderRadius:10,
                    border:`1.5px solid ${s.color === 'var(--green)' ? 'rgba(0,185,99,0.2)' : s.color === 'var(--cyan)' ? 'rgba(14,165,233,0.2)' : 'rgba(124,58,237,0.2)'}`,
                    background: s.color === 'var(--green)' ? 'var(--green-pale)' : s.color === 'var(--cyan)' ? 'var(--cyan-pale)' : 'var(--purple-pale)',
                  }}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                      <span style={{fontSize:13,fontWeight:600,color:'var(--txt1)'}}>{s.name}</span>
                      <span style={{fontSize:12,fontWeight:700,color:s.color}}>{s.amt}</span>
                    </div>
                    <div style={{display:'flex',justifyContent:'space-between'}}>
                      <span style={{fontSize:11,color:'var(--txt3)'}}>{s.type}</span>
                      <span style={{fontSize:11,color:'var(--txt3)'}}>Deadline: {s.deadline}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{padding:22}}>
              <span className="tag tag-green" style={{marginBottom:10,display:'inline-flex'}}>Learning Roadmap</span>
              <h3 className="pa-heading" style={{fontSize:15,fontWeight:700,color:'var(--txt1)',marginBottom:12}}>Priority Skills</h3>
              <div style={{display:'flex',flexDirection:'column',gap:8}}>
                {SKILLS.map(s => (
                  <div key={s.name} style={{
                    display:'flex',alignItems:'center',justifyContent:'space-between',
                    padding:'8px 12px',borderRadius:9,
                    background:s.priority==='Critical'?'var(--green-pale)':s.priority==='High'?'var(--cyan-pale)':'var(--surface2)',
                    border:`1px solid ${s.priority==='Critical'?'rgba(0,185,99,0.2)':s.priority==='High'?'rgba(14,165,233,0.2)':'var(--border)'}`,
                  }}>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <div style={{width:6,height:6,borderRadius:'50%',background:s.priority==='Critical'?'var(--green)':s.priority==='High'?'var(--cyan)':'var(--purple)',flexShrink:0}}/>
                      <span style={{fontSize:13,color:'var(--txt1)',fontWeight:500}}>{s.name}</span>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <span className={`tag ${s.priority==='Critical'?'tag-green':s.priority==='High'?'tag-cyan':'tag-gray'}`} style={{fontSize:9}}>{s.priority}</span>
                      <span style={{fontSize:11,color:'var(--txt3)'}}>{s.weeks}w</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="card" style={{
          padding:'22px 28px',
          background:'linear-gradient(135deg,var(--green-pale),#f0f9ff)',
          border:'1.5px solid rgba(0,185,99,0.2)',
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:20,
        }}>
          <div>
            <h3 className="pa-heading" style={{fontSize:19,fontWeight:800,color:'var(--txt1)',marginBottom:4}}>
              Ready to start your journey to <span style={{color:'var(--green)'}}>AI Research Scientist?</span>
            </h3>
            <p style={{fontSize:14,color:'var(--txt2)'}}>Connect with AI Mentor · Book university counseling · Apply for HEC scholarship</p>
          </div>
          <div style={{display:'flex',gap:10,flexShrink:0}}>
            <button className="btn-outline" onClick={() => navigate('Assessment')} style={{fontSize:13,padding:'10px 20px'}}>Talk to AI Mentor 🤖</button>
            <button className="btn-primary" onClick={() => navigate('Landing')} style={{fontSize:13,padding:'10px 20px'}}>Start New Assessment →</button>
          </div>
        </div>

      </div>
    </div>
  );
}
