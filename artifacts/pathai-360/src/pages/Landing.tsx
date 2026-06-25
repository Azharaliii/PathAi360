import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Brain, Target, School, GraduationCap, Globe, Zap,
  Code2, BarChart3, Shield, Heart, TrendingUp, Lightbulb,
  FlaskConical, Rocket, Scale, Search, Satellite,
  Check, X, Mail, Lock, User, Eye, EyeOff, Sparkles,
  CalendarDays, FileText, BellRing, Map, Mic, Trophy, Star,
} from "lucide-react";

/* ── NAV LINKS ── */
const NAV_LINKS = [
  { label: "Home",      anchor: "#home"      },
  { label: "Features",  anchor: "#features"  },
  { label: "Careers",   anchor: "#careers"   },
  { label: "Pricing",   anchor: "#pricing"   },
  { label: "Universities", href: "/universities" },
  { label: "Scholarships", href: "/scholarships" },
];

/* ── FEATURES ── */
interface Feature { icon: React.ElementType; title: string; detail: string; color: string; glow: string; }
const FEATURES: Feature[] = [
  { icon: Brain,         title: "MBTI + Career DNA",        detail: "A 12-question personality assessment mapping your MBTI type and 6 career traits — analytical, technical, social, scientific, creative, and business — tailored for Pakistan's job market.",                                    color: "text-teal-400",   glow: "shadow-teal-500/20"   },
  { icon: Target,        title: "AI Career Matching",        detail: "Match with 120+ careers ranked by compatibility. From FMCG and banking to deep tech and startups — every result is specific to Pakistan's hiring landscape.",                                                              color: "text-cyan-400",   glow: "shadow-cyan-500/20"   },
  { icon: School,        title: "University Match",          detail: "Matched with LUMS, NUST, IBA, Aga Khan, FAST and 142 HEC-recognised institutions based on your profile, target field, and budget.",                                                                                         color: "text-violet-400", glow: "shadow-violet-500/20" },
  { icon: GraduationCap, title: "HEC & Global Scholarships", detail: "Discover HEC need-based, PEEF, DAAD, Chevening, Fulbright and 22+ scholarships with eligibility filters — matched to your academic profile.",                                                                             color: "text-emerald-400",glow: "shadow-emerald-500/20"},
  { icon: Globe,         title: "Future Career Simulator",   detail: "Preview your career trajectory in 2030, 2035, and 2040 — across Pakistan, the Gulf, and global markets. See estimated salary growth and demand forecasts.",                                                                 color: "text-sky-400",    glow: "shadow-sky-500/20"    },
  { icon: Zap,           title: "AI Automation Risk Index",  detail: "Know which careers are safe from AI disruption. Based on World Economic Forum data localised for Pakistan's economy — crucial for long-term planning.",                                                                     color: "text-amber-400",  glow: "shadow-amber-500/20"  },
];

/* ── CAREERS ── */
interface CareerDetail {
  title: string; icon: React.ElementType; iconColor: string;
  overview: string; salaryRange: string; growthOutlook: string;
  aiRisk: string; skills: string[]; universities: string[]; topEmployers: string[];
}
const CAREER_DETAILS: Record<string, CareerDetail> = {
  "AI Engineer":            { title: "AI Engineer",            icon: Code2,        iconColor: "text-teal-400",   overview: "AI Engineers design, build, and deploy ML models. In Pakistan, demand surges across fintech, healthtech, and e-commerce with companies like Systems Limited, Arbisoft, and 10Pearls leading hiring.",             salaryRange: "PKR 150K–600K/mo",        growthOutlook: "Very High — 40% YoY",          aiRisk: "Low",     skills: ["Python","TensorFlow","MLOps","AWS/GCP","Math & Stats"],          universities: ["NUST","FAST-NUCES","LUMS","GIKI"],         topEmployers: ["Systems Ltd","Arbisoft","10Pearls","Inbox Business"] },
  "Data Scientist":         { title: "Data Scientist",         icon: BarChart3,    iconColor: "text-cyan-400",   overview: "Data Scientists turn raw data into business insights using statistical analysis and ML. Booming in Pakistan's banking, telecom, and retail sectors.",                                                              salaryRange: "PKR 120K–500K/mo",        growthOutlook: "High — digital transformation", aiRisk: "Low",     skills: ["Python/R","SQL","ML","Power BI","Spark"],                        universities: ["LUMS","NUST","IBA","FAST-NUCES"],           topEmployers: ["HBL","Jazz","Engro","Telenor","Netsol"] },
  "Cybersecurity Analyst":  { title: "Cybersecurity Analyst",  icon: Shield,       iconColor: "text-violet-400", overview: "Cybersecurity Analysts protect organisations from digital threats. With Pakistan's rapid digitization, demand from banking, government, and defense is at an all-time high.",                                    salaryRange: "PKR 100K–450K/mo",        growthOutlook: "Very High — national priority", aiRisk: "Low",     skills: ["Ethical Hacking","SIEM","Incident Response","ISO 27001"],        universities: ["NUST","FAST-NUCES","Air University","COMSATS"],topEmployers: ["SBP","FBR","Askari Bank","TRG Pakistan"] },
  "Biomedical Engineer":    { title: "Biomedical Engineer",    icon: Heart,        iconColor: "text-rose-400",   overview: "Biomedical Engineers bridge medicine and technology. Pakistan's expanding hospital network and medical device import-substitution drive growing local demand.",                                                    salaryRange: "PKR 80K–300K/mo",         growthOutlook: "Medium-High — healthcare",      aiRisk: "Low",     skills: ["Medical Device Design","Biomechanics","MATLAB","Signal Processing"],universities: ["NUST","Aga Khan Univ","PIEAS","NED Univ"],  topEmployers: ["AKHS","CMH","Siemens PK","GE Healthcare"] },
  "Investment Banker":      { title: "Investment Banker",      icon: TrendingUp,   iconColor: "text-emerald-400",overview: "Investment Bankers advise on fundraising, M&A, and capital markets. Pakistan's PSX modernisation has created strong demand for finance talent at top firms.",                                                    salaryRange: "PKR 200K–900K/mo",        growthOutlook: "High — capital markets",        aiRisk: "Medium",  skills: ["Financial Modelling","Valuation (DCF)","Bloomberg","M&A","CFA"], universities: ["IBA Karachi","LUMS","CBM","NUST Business"],  topEmployers: ["MCB Arif Habib","JS Group","EFG Hermes PK"] },
  "Environmental Engineer": { title: "Environmental Engineer", icon: Globe,        iconColor: "text-green-400",  overview: "Environmental Engineers solve water treatment, air quality, and waste management challenges. Pakistan's climate vulnerability and CPEC infrastructure create strong public-sector demand.",                       salaryRange: "PKR 70K–280K/mo",         growthOutlook: "High — climate & CPEC",        aiRisk: "Low",     skills: ["EIA","GIS","Water Treatment","AutoCAD","Hydrology"],             universities: ["UET Lahore","NED Univ","NUST","Mehran Univ"],topEmployers: ["WASA","NESPAK","Engro Polymer","WAPDA"] },
  "Product Manager":        { title: "Product Manager",        icon: Lightbulb,    iconColor: "text-amber-400",  overview: "Product Managers define product vision and work with engineering to ship great products. Pakistan's startup boom has made PM one of the most sought-after roles.",                                                 salaryRange: "PKR 150K–700K/mo",        growthOutlook: "Very High — startup boom",      aiRisk: "Low",     skills: ["Product Strategy","Agile/Scrum","User Research","Figma"],        universities: ["LUMS","IBA Karachi","NUST","Habib Univ"],    topEmployers: ["Careem","Bykea","Foodpanda","Daraz"] },
  "Quantum Physicist":      { title: "Quantum Physicist",      icon: FlaskConical, iconColor: "text-indigo-400", overview: "Quantum Physicists research quantum mechanics and its applications. An emerging field in Pakistan led by PIEAS and NUST, with most opportunities via HEC-funded foreign scholarships.",                          salaryRange: "PKR 120K–500K/mo + abroad",growthOutlook: "Emerging — scholarship path",   aiRisk: "Very Low",skills: ["Quantum Mechanics","Qiskit","C++/Python","Research"],             universities: ["PIEAS","NUST","Quaid-i-Azam Univ","LUMS"],  topEmployers: ["PAEC","PIEAS Labs","CERN (via scholarship)"] },
  "Health Tech Founder":    { title: "Health Tech Founder",    icon: Rocket,       iconColor: "text-pink-400",   overview: "Health Tech Founders build startups solving Pakistan's healthcare access gaps. Telemedicine and AI diagnostics startups like Sehat Kahani are raising significant funding.",                                    salaryRange: "Equity-based | PKR 0–10M+",growthOutlook: "Very High — $2B+ market",      aiRisk: "Low",     skills: ["Entrepreneurship","Healthcare Domain","Fundraising","DRAP"],     universities: ["LUMS","IBA Karachi","Aga Khan Univ","NUST"],topEmployers: ["Self-Founded","i2i Ventures","IVC","SECP"] },
  "Policy Advisor":         { title: "Policy Advisor",         icon: Scale,        iconColor: "text-slate-400",  overview: "Policy Advisors shape government strategies in education, economy, and technology. High-impact roles in federal ministries, think tanks like PIDE and SDPI, and bodies like UNDP.",                            salaryRange: "PKR 100K–500K/mo (+ USD)", growthOutlook: "Stable — reform programs",      aiRisk: "Low",     skills: ["Economic Analysis","Policy Writing","Quantitative Research"],    universities: ["LUMS","QAU Islamabad","PIDE","IBA Karachi"], topEmployers: ["Planning Commission","MoF","UNDP PK","World Bank"] },
  "UX Researcher":          { title: "UX Researcher",          icon: Search,       iconColor: "text-teal-400",   overview: "UX Researchers study how users interact with products. As Pakistani tech companies mature, investment in user research is accelerating for mobile-first Urdu-speaking audiences.",                              salaryRange: "PKR 100K–450K/mo",        growthOutlook: "High — product design maturing",aiRisk: "Low",     skills: ["User Interviews","Usability Testing","Figma/Miro","Survey Design"],universities: ["Habib Univ","LUMS","NCA Lahore","IBA"],     topEmployers: ["Careem","Daraz","Bykea","TRG Pakistan"] },
  "Space Systems Engineer": { title: "Space Systems Engineer", icon: Satellite,    iconColor: "text-violet-400", overview: "Space Systems Engineers design and operate satellites. Pakistan's SUPARCO is expanding under China-Pakistan space cooperation, and global agencies recruit Pakistani engineers via HEC scholarships.",          salaryRange: "PKR 150K–600K/mo + global",growthOutlook: "Emerging — SUPARCO expansion", aiRisk: "Very Low",skills: ["Aerospace Engineering","Orbital Mechanics","Embedded C","MATLAB"],universities: ["PIEAS","NUST Aerospace","GIKI","Air Univ"],  topEmployers: ["SUPARCO","PAF Aerospace","ESA (scholarship)"] },
};
const CAREERS = Object.keys(CAREER_DETAILS);

/* ── PRICING ── */
const PLANS = [
  { name: "Explorer",    price: "Free",      note: "No card needed",  highlight: false, cta: "Start Free",      href: "/assessment",
    features: [{ t:"12-question AI assessment",ok:true},{ t:"MBTI personality report",ok:true},{ t:"Top 3 career matches",ok:true},{ t:"6-trait radar profile",ok:true},{ t:"University directory",ok:true},{ t:"Full 8 career matches",ok:false},{ t:"Scholarship eligibility checker",ok:false},{ t:"AI study plan",ok:false},{ t:"Mock interview AI",ok:false}] },
  { name: "Pro Student", price: "PKR 999",   note: "/month", highlight: true,  cta: "Start Pro Trial", href: "/assessment",
    features: [{ t:"Everything in Explorer",ok:true},{ t:"Full 8 career matches",ok:true},{ t:"Scholarship eligibility checker",ok:true},{ t:"AI personalised study plan",ok:true},{ t:"Career roadmap to 2030",ok:true},{ t:"Deadline reminders",ok:true},{ t:"Application tracker",ok:true},{ t:"Mock interview (text AI)",ok:true},{ t:"CV & personal statement builder",ok:true},{ t:"Priority counselor session",ok:false}] },
  { name: "Premium",     price: "PKR 2,499", note: "/month", highlight: false, cta: "Go Premium",      href: "/assessment",
    features: [{ t:"Everything in Pro",ok:true},{ t:"Live 1-on-1 counselor",ok:true},{ t:"Video AI mock interview",ok:true},{ t:"Weekly AI mentor check-ins",ok:true},{ t:"HEC application walkthrough",ok:true},{ t:"Scholarship essay coaching",ok:true},{ t:"Parent progress dashboard",ok:true},{ t:"Career roadmap to 2040",ok:true},{ t:"Priority WhatsApp support",ok:true},{ t:"Assessment certificate",ok:true}] },
];

/* ── TESTIMONIALS ── */
const TESTIMONIALS = [
  { name: "Fatima K.",  city: "Lahore",    init: "FK", quote: "PathAI matched me with biomedical engineering at NUST — exactly where I belong.", stars: 5 },
  { name: "Ahmed R.",   city: "Karachi",   init: "AR", quote: "The Career DNA showed me fintech was my path. Now I'm at IBA on a merit scholarship.", stars: 5 },
  { name: "Zainab M.", city: "Islamabad", init: "ZM", quote: "The scholarship finder helped me secure funding for my masters at Aga Khan University.", stars: 5 },
];

type AuthMode = "signin" | "signup";

/* ── ANIMATED BACKGROUND NODES ── */
const NODES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  cx: 10 + (i * 37) % 80,
  cy: 5 + (i * 53) % 90,
  r: 1 + (i % 3),
  delay: (i * 0.3) % 3,
}));

export default function Landing() {
  const [selectedCareer, setSelectedCareer] = useState<CareerDetail | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(v => v + 1), 2000);
    return () => clearInterval(t);
  }, []);

  function scrollTo(anchor: string) {
    document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openAuth(mode: AuthMode) {
    setAuthMode(mode); setAuthOpen(true);
    setEmail(""); setPassword(""); setFullName(""); setShowPwd(false);
  }

  return (
    <div className="min-h-screen bg-[#070e1a] text-white antialiased overflow-x-hidden">

      {/* ── STICKY NAV ── */}
      <nav className="sticky top-0 z-50 h-16 px-6 lg:px-12 flex items-center justify-between border-b border-white/5 bg-[#070e1a]/90 backdrop-blur-xl">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center text-[#070e1a] font-black text-sm shadow-lg shadow-teal-500/30">P</div>
            <span className="font-extrabold text-base tracking-tight text-white">PathAI <span className="text-teal-400">360</span></span>
            <span className="hidden sm:inline text-[9px] font-bold px-2 py-0.5 bg-teal-400/10 text-teal-400 rounded-full border border-teal-400/20">Pakistan</span>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            l.href
              ? <Link key={l.label} href={l.href}><button className="px-3.5 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">{l.label}</button></Link>
              : <button key={l.label} onClick={() => scrollTo(l.anchor!)} className="px-3.5 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">{l.label}</button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => openAuth("signin")} className="hidden sm:block text-sm font-semibold text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">Sign in</button>
          <button onClick={() => openAuth("signup")} className="hidden sm:block text-sm font-semibold text-teal-400 border border-teal-400/30 hover:bg-teal-400/10 px-3.5 py-2 rounded-lg transition-colors">Sign up</button>
          <Link href="/assessment">
            <button className="text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] px-4 py-2 rounded-lg transition-colors shadow-lg shadow-teal-500/25">Get Started &rsaquo;&rsaquo;&rsaquo;</button>
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 overflow-hidden scroll-mt-16">

        {/* Animated background mesh */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#glow1)" />
            {/* Grid lines */}
            {Array.from({ length: 16 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={`${i * 6.5}%`} x2="100%" y2={`${i * 6.5}%`} stroke="#1e3a4a" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 24 }, (_, i) => (
              <line key={`v${i}`} x1={`${i * 4.5}%`} y1="0" x2={`${i * 4.5}%`} y2="100%" stroke="#1e3a4a" strokeWidth="0.5" />
            ))}
            {/* Animated nodes */}
            {NODES.map(n => (
              <circle key={n.id} cx={`${n.cx}%`} cy={`${n.cy}%`} r={n.r} fill="#2dd4bf" opacity={tick % 2 === 0 ? 0.6 : 0.3} style={{ transition: "opacity 2s ease" }} />
            ))}
            {/* Node connections */}
            {NODES.slice(0, 12).map((n, i) => {
              const next = NODES[(i + 3) % NODES.length];
              return <line key={`c${i}`} x1={`${n.cx}%`} y1={`${n.cy}%`} x2={`${next.cx}%`} y2={`${next.cy}%`} stroke="#2dd4bf" strokeWidth="0.3" opacity="0.2" />;
            })}
          </svg>

          {/* Central glow orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-transparent blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-teal-500/8 blur-2xl" />
        </div>

        {/* Central AI Brain Visual */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 lg:w-96 lg:h-96 pointer-events-none select-none">
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="brainGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.6" />
                <stop offset="60%" stopColor="#0891b2" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
              </radialGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            {/* Outer rings */}
            <circle cx="100" cy="100" r="90" fill="none" stroke="#2dd4bf" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.4"/>
            <circle cx="100" cy="100" r="72" fill="none" stroke="#0891b2" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.3"/>
            <circle cx="100" cy="100" r="55" fill="none" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.2"/>
            {/* Center glow */}
            <circle cx="100" cy="100" r="38" fill="url(#brainGlow)" />
            <circle cx="100" cy="100" r="20" fill="#0d1f2d" stroke="#2dd4bf" strokeWidth="1.5" filter="url(#glow)" opacity="0.9"/>
            <text x="100" y="105" textAnchor="middle" fill="#2dd4bf" fontSize="11" fontWeight="bold" fontFamily="monospace">AI</text>
            {/* Orbit dots */}
            {[0,60,120,180,240,300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 100 + 55 * Math.cos(rad);
              const y = 100 + 55 * Math.sin(rad);
              return <circle key={i} cx={x} cy={y} r="3.5" fill="#2dd4bf" filter="url(#glow)" opacity={tick % 2 === (i % 2) ? "0.9" : "0.4"} style={{ transition: "opacity 2s ease" }} />;
            })}
            {/* Data lines */}
            {[30,90,150,210,270,330].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 100 + 72 * Math.cos(rad);
              const y = 100 + 72 * Math.sin(rad);
              return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="#2dd4bf" strokeWidth="0.4" opacity="0.2" />;
            })}
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-teal-400/10 border border-teal-400/20 rounded-full text-xs font-bold text-teal-400 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            Pakistan's #1 AI Career Intelligence Platform
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
            Find Your Perfect<br />
            Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">With AI</span>
          </h1>

          <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
            AI-powered career assessment for Pakistani students. MBTI profile, career matches, university fits, and scholarships — in one intelligent report.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/assessment">
              <button className="group px-8 py-3.5 text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] rounded-xl transition-all shadow-xl shadow-teal-500/20 hover:shadow-teal-400/30">
                Start Free Assessment &rsaquo;&rsaquo;&rsaquo;
              </button>
            </Link>
            <Link href="/results/sample">
              <button className="px-8 py-3.5 text-sm font-semibold text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all backdrop-blur">
                View Sample Report
              </button>
            </Link>
          </div>

          {/* Floating stat cards */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {[
              { val: "85K+", label: "Students guided" },
              { val: "96%",  label: "AI match accuracy" },
              { val: "120+", label: "Career paths" },
              { val: "8 min",label: "To your report" },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 px-5 py-3 bg-white/[0.04] border border-white/[0.08] rounded-2xl backdrop-blur-sm">
                <div>
                  <div className="text-xl font-black text-teal-400">{s.val}</div>
                  <div className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social proof strip */}
        <div className="relative z-10 mt-12 flex items-center gap-4">
          <div className="flex -space-x-2">
            {["FK","AR","ZM","SH","MK"].map((i, idx) => (
              <div key={idx} className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 border-2 border-[#070e1a] flex items-center justify-center text-[9px] font-black text-[#070e1a]">{i}</div>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
            <span className="text-xs text-gray-500 font-medium">4.9 stars · 12,000+ reviews</span>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto scroll-mt-16">
        <div className="text-center mb-14">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.2em] text-teal-400 mb-4">Platform Features</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Built for Pakistani students</h2>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">Click any feature to learn more</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(f => (
            <button
              key={f.title}
              onClick={() => setSelectedFeature(f)}
              className={`group text-left p-5 bg-white/[0.03] border border-white/[0.07] hover:border-teal-500/30 rounded-2xl transition-all hover:bg-white/[0.06] hover:shadow-2xl hover:${f.glow} flex gap-4 items-start`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white mb-0.5">{f.title}</h3>
                <p className={`text-xs ${f.color} opacity-60 group-hover:opacity-100 transition-opacity`}>Learn more →</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-4">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Get your report in 3 steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[22%] right-[22%] h-px bg-gradient-to-r from-teal-500/0 via-teal-500/30 to-teal-500/0" />
            {[
              { n:"01", color:"from-teal-500 to-cyan-500", glow:"shadow-teal-500/30",   title:"Take 12 Questions",           body:"Personality, aptitude, interests, values — under 8 minutes." },
              { n:"02", color:"from-cyan-500 to-blue-500",  glow:"shadow-cyan-500/30",   title:"AI Builds Your Profile",      body:"Maps your MBTI type and 6 career traits to generate your unique Career DNA." },
              { n:"03", color:"from-violet-500 to-purple-500",glow:"shadow-violet-500/30",title:"Get Intelligence Report", body:"Career matches, MBTI breakdown, universities, scholarships & action plan." },
            ].map(h => (
              <div key={h.n} className="text-center">
                <div className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-br ${h.color} text-white font-black text-lg flex items-center justify-center mb-5 shadow-xl ${h.glow} ring-4 ring-[#070e1a]`}>{h.n}</div>
                <h3 className="font-bold text-sm mb-2 text-white">{h.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREERS ── */}
      <section id="careers" className="py-24 px-6 max-w-6xl mx-auto scroll-mt-16">
        <div className="text-center mb-12">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-4">Career Explorer</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">120+ careers. Click to explore.</h2>
          <p className="text-sm text-gray-500">Salary, employers, universities & skills — specific to Pakistan</p>
        </div>
        <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
          {CAREERS.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCareer(CAREER_DETAILS[c])}
              className="px-4 py-2 text-xs font-semibold text-gray-300 bg-white/[0.04] border border-white/[0.08] rounded-full hover:border-teal-400/40 hover:text-teal-400 hover:bg-teal-400/5 transition-all"
            >
              {c} <span className="opacity-40 ml-1">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── PRODUCTIVITY TOOLS ── */}
      <section className="py-20 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-4">Pro & Premium</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Tools that boost your productivity</h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">Unlock AI-powered tools to plan smarter, apply better, and stay ahead of every deadline.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Map,          color:"text-teal-400",   title:"AI Career Roadmap",             body:"Step-by-step plan from Matric to first job — universities, certifications, timelines." },
              { icon: CalendarDays, color:"text-cyan-400",   title:"Scholarship Deadline Tracker",  body:"Never miss HEC, PEEF, Fulbright, or Chevening deadlines. Reminders at 30, 14, 3 days." },
              { icon: FileText,     color:"text-violet-400", title:"CV & Statement Builder",        body:"AI drafts a personal statement and CV tailored to your MBTI profile and target career." },
              { icon: Mic,          color:"text-rose-400",   title:"Mock Interview Practice",       body:"AI interviews you for your top career match. Scored on confidence, clarity, content." },
              { icon: Trophy,       color:"text-amber-400",  title:"Progress & Achievement Tracker",body:"Track extracurriculars and certifications that strengthen your university applications." },
              { icon: BellRing,     color:"text-sky-400",    title:"Weekly AI Mentor Check-ins",    body:"Weekly nudge reviewing your goals, study progress, and next scholarship deadlines." },
            ].map(t => (
              <div key={t.title} className="flex gap-4 p-5 bg-white/[0.03] border border-white/[0.07] rounded-2xl hover:border-white/[0.12] transition-all">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <t.icon className={`w-5 h-5 ${t.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white mb-1">{t.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.2em] text-teal-400 mb-4">Student Stories</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">They found their direction</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="p-6 bg-white/[0.03] border border-white/[0.07] rounded-2xl hover:border-teal-500/20 transition-all">
              <div className="flex mb-4">
                {Array(t.stars).fill(0).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center text-[#070e1a] text-xs font-black">{t.init}</div>
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-gray-600">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 px-6 border-y border-white/5 bg-white/[0.02] scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-[10px] font-black uppercase tracking-[0.2em] text-teal-400 mb-4">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">Simple, student-friendly pricing</h2>
            <p className="text-sm text-gray-500">Start free — upgrade when you're ready for deeper guidance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 items-start">
            {PLANS.map(p => (
              <div key={p.name} className={`relative rounded-2xl p-6 flex flex-col border transition-all ${p.highlight ? "border-teal-500/40 bg-gradient-to-b from-teal-500/8 to-transparent shadow-2xl shadow-teal-500/10" : "border-white/[0.07] bg-white/[0.03]"}`}>
                {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-widest px-4 py-1 rounded-full bg-teal-500 text-[#070e1a] whitespace-nowrap">Most Popular</div>}
                <div className="mb-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">{p.name}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-3xl font-black text-white">{p.price}</span>
                    {p.note !== "No card needed" && <span className="text-sm text-gray-500 mb-1">{p.note}</span>}
                  </div>
                  {p.note === "No card needed" && <p className="text-xs text-gray-600 mt-0.5">{p.note}</p>}
                </div>
                <Link href={p.href} className="block mb-5">
                  <button className={`w-full py-2.5 text-sm font-bold rounded-xl transition-colors ${p.highlight ? "bg-teal-500 hover:bg-teal-400 text-[#070e1a]" : "bg-white/[0.07] hover:bg-white/[0.12] text-white border border-white/10"}`}>
                    {p.cta} →
                  </button>
                </Link>
                <ul className="space-y-2">
                  {p.features.map(f => (
                    <li key={f.t} className="flex items-start gap-2.5">
                      {f.ok ? <Check className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" /> : <X className="w-4 h-4 text-white/10 mt-0.5 shrink-0" />}
                      <span className={`text-xs ${f.ok ? "text-gray-300" : "text-gray-700 line-through"}`}>{f.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-600 mt-6">All plans include the core assessment. Billed monthly, cancel anytime.</p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/10 border border-teal-500/20 flex items-center justify-center">
            <Brain className="w-7 h-7 text-teal-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">Ready to discover your path?</h2>
          <p className="text-gray-500 mb-8 text-sm max-w-sm mx-auto">Join 85,000+ Pakistani students who discovered their ideal career path with PathAI 360.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/assessment">
              <button className="px-8 py-3.5 text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] rounded-xl shadow-xl shadow-teal-500/20 transition-all">Start Free Assessment →</button>
            </Link>
            <Link href="/results/sample">
              <button className="px-8 py-3.5 text-sm font-semibold text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all">View Sample Report</button>
            </Link>
          </div>
          <p className="mt-5 text-xs text-gray-600">No credit card · 8 minutes · Instant results</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-8 px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center text-[#070e1a] font-black text-[10px]">P</div>
          <span className="text-sm font-medium text-gray-600">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          {["Privacy","Terms","Contact"].map(l => <span key={l} className="hover:text-gray-300 cursor-pointer transition-colors">{l}</span>)}
        </div>
      </footer>

      {/* ══ MODALS ══════════════════════════════════════════════════════ */}

      {/* Feature Detail */}
      <Dialog open={!!selectedFeature} onOpenChange={open => { if (!open) setSelectedFeature(null); }}>
        <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden bg-[#0d1a2a] border border-white/10">
          {selectedFeature && (
            <>
              <div className="p-6 pb-5 border-b border-white/[0.06] bg-white/[0.02]">
                <DialogHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center">
                      <selectedFeature.icon className={`w-5 h-5 ${selectedFeature.color}`} />
                    </div>
                    <DialogTitle className="text-base font-extrabold text-white">{selectedFeature.title}</DialogTitle>
                  </div>
                </DialogHeader>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{selectedFeature.detail}</p>
                <Link href="/assessment" onClick={() => setSelectedFeature(null)}>
                  <button className="w-full py-2.5 text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] rounded-xl transition-colors">Try it free →</button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Career Detail */}
      <Dialog open={!!selectedCareer} onOpenChange={open => { if (!open) setSelectedCareer(null); }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto p-0 gap-0 bg-[#0d1a2a] border border-white/10">
          {selectedCareer && (
            <>
              <div className="p-6 pb-5 border-b border-white/[0.06] bg-white/[0.02]">
                <DialogHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center shrink-0">
                      <selectedCareer.icon className={`w-6 h-6 ${selectedCareer.iconColor}`} />
                    </div>
                    <div>
                      <DialogTitle className="text-lg font-extrabold text-white mb-2">{selectedCareer.title}</DialogTitle>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-1 rounded-full">{selectedCareer.salaryRange}</span>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${selectedCareer.aiRisk === "Low" || selectedCareer.aiRisk === "Very Low" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : selectedCareer.aiRisk === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"}`}>AI Risk: {selectedCareer.aiRisk}</span>
                      </div>
                    </div>
                  </div>
                </DialogHeader>
              </div>
              <div className="p-6 space-y-5">
                <p className="text-sm text-gray-400 leading-relaxed">{selectedCareer.overview}</p>
                <div className="flex items-center gap-3 p-4 bg-teal-500/5 border border-teal-500/15 rounded-xl">
                  <TrendingUp className="w-4 h-4 text-teal-400 shrink-0" />
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-0.5">Growth Outlook</div>
                    <div className="text-sm font-semibold text-white">{selectedCareer.growthOutlook}</div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2.5">Key Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.skills.map(s => <span key={s} className="text-xs font-medium bg-white/5 border border-white/8 text-gray-300 px-2.5 py-1 rounded-lg">{s}</span>)}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2.5">Top Universities</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.universities.map((u, i) => (
                      <span key={u} className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${i === 0 ? "bg-teal-500 text-[#070e1a] border-teal-500" : "bg-white/5 border-white/8 text-gray-400"}`}>{u}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2.5">Top Employers</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.topEmployers.map(e => <span key={e} className="text-xs font-medium bg-cyan-500/5 border border-cyan-500/15 text-cyan-400 px-2.5 py-1 rounded-lg">{e}</span>)}
                  </div>
                </div>
                <Link href="/assessment" onClick={() => setSelectedCareer(null)}>
                  <button className="w-full py-3 text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] rounded-xl transition-colors mt-1">Check if this matches me →</button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Auth Modal */}
      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden bg-[#0d1a2a] border border-white/10">
          <div className="p-6 border-b border-white/[0.06] bg-white/[0.02]">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-[#070e1a] font-black text-sm">P</div>
                <div>
                  <DialogTitle className="text-base font-extrabold text-white">{authMode === "signin" ? "Welcome back" : "Create your account"}</DialogTitle>
                  <p className="text-xs text-gray-500 mt-0.5">{authMode === "signin" ? "Sign in to access your reports" : "Join 85,000+ Pakistani students"}</p>
                </div>
              </div>
            </DialogHeader>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex rounded-xl bg-white/5 p-1">
              {(["signin","signup"] as AuthMode[]).map(m => (
                <button key={m} onClick={() => setAuthMode(m)} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMode === m ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-300"}`}>
                  {m === "signin" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {authMode === "signup" && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input type="text" placeholder="Full name" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/40 transition-all" />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/40 transition-all" />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input type={showPwd ? "text" : "password"} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-9 pr-9 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/40 transition-all" />
                <button onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {authMode === "signin" && <div className="text-right"><span className="text-xs text-teal-400 font-semibold cursor-pointer hover:underline">Forgot password?</span></div>}
            <button onClick={() => setAuthOpen(false)} className="w-full py-2.5 text-sm font-bold bg-teal-500 hover:bg-teal-400 text-[#070e1a] rounded-xl transition-colors">
              {authMode === "signin" ? "Sign In →" : "Create Account →"}
            </button>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/5" />
              <span className="text-xs text-gray-600">or</span>
              <div className="flex-1 h-px bg-white/5" />
            </div>
            <Link href="/assessment" onClick={() => setAuthOpen(false)}>
              <button className="w-full py-2.5 text-sm font-semibold text-gray-400 border border-white/8 hover:border-white/15 hover:bg-white/5 rounded-xl transition-colors flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" /> Continue as guest
              </button>
            </Link>
            <p className="text-center text-[11px] text-gray-600">
              {authMode === "signup" ? "By signing up you agree to our Terms & Privacy." : <>No account? <span className="text-teal-400 font-semibold cursor-pointer hover:underline" onClick={() => setAuthMode("signup")}>Sign up free</span></>}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
