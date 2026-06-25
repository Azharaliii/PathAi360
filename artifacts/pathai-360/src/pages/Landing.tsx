import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Brain, Target, School, GraduationCap, Globe, Zap,
  Code2, BarChart3, Shield, Heart, TrendingUp, Lightbulb,
  FlaskConical, Rocket, Scale, Search, Satellite,
  Check, X, Mail, Lock, User, Eye, EyeOff, Sparkles,
  CalendarDays, FileText, BellRing, Map, Mic, Trophy,
  Star, ArrowRight, ChevronRight,
} from "lucide-react";

/* ─── Nav Links ──────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Features", anchor: "#features" },
  { label: "Careers",  anchor: "#careers"  },
  { label: "Universities", href: "/universities" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Pricing",  anchor: "#pricing"  },
];

/* ─── Features (minimal — detail on click) ───────────────── */
interface Feature {
  icon: React.ElementType;
  title: string;
  detail: string;
  color: string;
  bg: string;
}
const FEATURES: Feature[] = [
  { icon: Brain,         title: "MBTI + Career DNA",           detail: "A 12-question personality assessment that maps your MBTI type and 6 career traits — analytical, technical, social, scientific, creative, and business — tailored for Pakistan's job market.",                                      color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Target,        title: "AI Career Matching",           detail: "Match with 120+ careers ranked by compatibility score. From FMCG and banking to deep tech and startups — every result is specific to Pakistan's hiring landscape.",                                                             color: "text-blue-600",    bg: "bg-blue-50"    },
  { icon: School,        title: "University Match",             detail: "Get matched with LUMS, NUST, IBA, Aga Khan, FAST, and 142 HEC-recognised institutions based on your profile, target field, and budget.",                                                                                          color: "text-purple-600",  bg: "bg-purple-50"  },
  { icon: GraduationCap, title: "HEC & Global Scholarships",    detail: "Discover HEC need-based, PEEF, DAAD, Chevening, Fulbright, and 22+ scholarships with eligibility filters — all matched to your academic profile.",                                                                              color: "text-rose-600",    bg: "bg-rose-50"    },
  { icon: Globe,         title: "Future Career Simulator",      detail: "Preview your career trajectory in 2030, 2035, and 2040 — across Pakistan, the Gulf, and global markets. See estimated salary growth and demand forecasts.",                                                                     color: "text-cyan-600",    bg: "bg-cyan-50"    },
  { icon: Zap,           title: "AI Automation Risk Index",     detail: "Know which careers are safe from AI disruption and which are at risk. Based on World Economic Forum data localised for Pakistan's economy — crucial for long-term planning.",                                                   color: "text-amber-600",   bg: "bg-amber-50"   },
];

/* ─── Career Data ────────────────────────────────────────── */
interface CareerDetail {
  title: string; icon: React.ElementType; iconBg: string; iconColor: string;
  overview: string; salaryRange: string; growthOutlook: string;
  aiRisk: string; skills: string[]; universities: string[]; topEmployers: string[];
}
const CAREER_DETAILS: Record<string, CareerDetail> = {
  "AI Engineer":           { title: "AI Engineer",           icon: Code2,         iconBg: "bg-emerald-50", iconColor: "text-emerald-600", overview: "AI Engineers design, build, and deploy machine learning models and intelligent systems. In Pakistan, demand is surging across fintech, healthtech, and e-commerce with companies like Systems Limited, Arbisoft, and 10Pearls leading hiring.", salaryRange: "PKR 150K – 600K/mo", growthOutlook: "Very High — 40% YoY growth", aiRisk: "Low",       skills: ["Python", "TensorFlow", "MLOps", "Cloud (AWS/GCP)", "Math & Stats"],                                        universities: ["NUST", "FAST-NUCES", "LUMS", "GIKI"],       topEmployers: ["Systems Ltd", "Arbisoft", "10Pearls", "Inbox Business"] },
  "Data Scientist":        { title: "Data Scientist",        icon: BarChart3,     iconBg: "bg-blue-50",    iconColor: "text-blue-600",    overview: "Data Scientists turn raw data into business insights using statistical analysis and ML. Booming in Pakistan's banking, telecom, and retail sectors — highly valued at HBL, Jazz, and Careem-affiliated startups.",                              salaryRange: "PKR 120K – 500K/mo", growthOutlook: "High — digital transformation",      aiRisk: "Low",       skills: ["Python/R", "SQL", "ML", "Power BI", "Spark"],                                                               universities: ["LUMS", "NUST", "IBA Karachi", "FAST-NUCES"], topEmployers: ["HBL", "Jazz", "Engro", "Telenor", "Netsol"] },
  "Cybersecurity Analyst": { title: "Cybersecurity Analyst", icon: Shield,        iconBg: "bg-purple-50",  iconColor: "text-purple-600",  overview: "Cybersecurity Analysts protect organizations from digital threats. With Pakistan's rapid digitization and rising cyber incidents, demand from banking, government, and defense sectors is at an all-time high.",                                     salaryRange: "PKR 100K – 450K/mo", growthOutlook: "Very High — national priority",      aiRisk: "Low",       skills: ["Ethical Hacking", "SIEM", "Incident Response", "ISO 27001", "Cloud Security"],                              universities: ["NUST", "FAST-NUCES", "Air University", "COMSATS"], topEmployers: ["SBP", "FBR", "Askari Bank", "TRG Pakistan"] },
  "Biomedical Engineer":   { title: "Biomedical Engineer",   icon: Heart,         iconBg: "bg-rose-50",    iconColor: "text-rose-600",    overview: "Biomedical Engineers bridge medicine and technology. Pakistan's expanding hospital network and medical device import-substitution drive growing local demand from Aga Khan Health Services and CMH.",                                              salaryRange: "PKR 80K – 300K/mo",  growthOutlook: "Medium-High — healthcare expansion", aiRisk: "Low",       skills: ["Medical Device Design", "Biomechanics", "MATLAB", "Signal Processing"],                                     universities: ["NUST", "Aga Khan Univ", "PIEAS", "NED Univ"],  topEmployers: ["AKHS", "CMH", "Siemens PK", "GE Healthcare PK"] },
  "Investment Banker":     { title: "Investment Banker",     icon: TrendingUp,    iconBg: "bg-cyan-50",    iconColor: "text-cyan-600",    overview: "Investment Bankers advise corporations on fundraising, M&A, and capital markets. Pakistan's PSX modernisation and growing startup ecosystem have created strong demand for finance talent at top firms.",                                    salaryRange: "PKR 200K – 900K/mo", growthOutlook: "High — capital markets modernising", aiRisk: "Medium",    skills: ["Financial Modelling", "Valuation (DCF)", "Excel/Bloomberg", "M&A", "CFA"],                                  universities: ["IBA Karachi", "LUMS", "NUST Business", "CBM"], topEmployers: ["MCB Arif Habib", "JS Group", "EFG Hermes PK"] },
  "Environmental Engineer":{ title: "Environmental Engineer",icon: Globe,         iconBg: "bg-green-50",   iconColor: "text-green-600",   overview: "Environmental Engineers develop solutions for water treatment, air quality, and waste management. Pakistan's climate vulnerability and CPEC infrastructure projects create strong public-sector demand.",                                         salaryRange: "PKR 70K – 280K/mo",  growthOutlook: "High — climate action & CPEC",       aiRisk: "Low",       skills: ["EIA", "GIS", "Water Treatment", "AutoCAD", "Hydrology"],                                                    universities: ["UET Lahore", "NED Univ", "NUST", "Mehran Univ"], topEmployers: ["WASA", "NESPAK", "Engro Polymer", "WAPDA"] },
  "Product Manager":       { title: "Product Manager",       icon: Lightbulb,     iconBg: "bg-amber-50",   iconColor: "text-amber-600",   overview: "Product Managers define product vision and work with engineering and design to ship great products. Pakistan's tech startup boom has made PM one of the most sought-after roles in Karachi, Lahore, and Islamabad.",                       salaryRange: "PKR 150K – 700K/mo", growthOutlook: "Very High — startup boom",           aiRisk: "Low",       skills: ["Product Strategy", "Agile/Scrum", "User Research", "Figma", "Data Analysis"],                               universities: ["LUMS", "IBA Karachi", "NUST", "Habib Univ"],   topEmployers: ["Careem", "Bykea", "Foodpanda", "Daraz"] },
  "Quantum Physicist":     { title: "Quantum Physicist",     icon: FlaskConical,  iconBg: "bg-indigo-50",  iconColor: "text-indigo-600",  overview: "Quantum Physicists research quantum mechanics and its applications in computing and cryptography. An emerging field in Pakistan led by PIEAS and NUST, with most opportunities via HEC-funded foreign scholarships.",                   salaryRange: "PKR 120K – 500K/mo (+ abroad)", growthOutlook: "Emerging — scholarship pathways", aiRisk: "Very Low", skills: ["Quantum Mechanics", "Qiskit", "C++/Python", "Linear Algebra", "Research"], universities: ["PIEAS", "NUST", "Quaid-i-Azam Univ", "LUMS"], topEmployers: ["PAEC", "PIEAS Labs", "CERN (via scholarship)"] },
  "Health Tech Founder":   { title: "Health Tech Founder",   icon: Rocket,        iconBg: "bg-pink-50",    iconColor: "text-pink-600",    overview: "Health Tech Founders build startups solving Pakistan's healthcare access gaps. With telemedicine and AI diagnostics startups like Sehat Kahani raising seed rounds, the ecosystem is rapidly expanding.",                                       salaryRange: "Equity-based | PKR 0 – 10M+", growthOutlook: "Very High — $2B+ market",   aiRisk: "Low",       skills: ["Entrepreneurship", "Healthcare Domain", "Fundraising", "DRAP Regulatory", "Business Modelling"],            universities: ["LUMS", "IBA Karachi", "Aga Khan Univ", "NUST"], topEmployers: ["Self-Founded", "i2i Ventures", "IVC", "SECP Innovation Sandbox"] },
  "Policy Advisor":        { title: "Policy Advisor",        icon: Scale,         iconBg: "bg-slate-50",   iconColor: "text-slate-600",   overview: "Policy Advisors shape government strategies in education, economy, and technology. High-impact roles in Pakistan's federal ministries, think tanks like PIDE and SDPI, and international bodies like UNDP and World Bank.",               salaryRange: "PKR 100K – 500K/mo (+ USD abroad)", growthOutlook: "Stable — reform programs", aiRisk: "Low", skills: ["Economic Analysis", "Policy Writing", "Quantitative Research", "Legal Drafting"], universities: ["LUMS", "QAU Islamabad", "PIDE", "IBA Karachi"], topEmployers: ["Planning Commission", "MoF", "UNDP Pakistan", "World Bank"] },
  "UX Researcher":         { title: "UX Researcher",         icon: Search,        iconBg: "bg-teal-50",    iconColor: "text-teal-600",    overview: "UX Researchers study how users interact with products. As Pakistani tech companies mature, investment in user research is accelerating, especially for mobile-first Urdu-speaking audiences.",                                                   salaryRange: "PKR 100K – 450K/mo", growthOutlook: "High — product design maturing",    aiRisk: "Low",       skills: ["User Interviews", "Usability Testing", "Figma/Miro", "Survey Design", "Affinity Mapping"],                 universities: ["Habib Univ", "LUMS", "NCA Lahore", "IBA"],      topEmployers: ["Careem", "Daraz", "Bykea", "TRG Pakistan"] },
  "Space Systems Engineer":{ title: "Space Systems Engineer",icon: Satellite,     iconBg: "bg-violet-50",  iconColor: "text-violet-600",  overview: "Space Systems Engineers design and operate satellites and launch systems. Pakistan's SUPARCO is expanding under China-Pakistan space cooperation, and global agencies recruit Pakistani engineers via HEC scholarships.",                           salaryRange: "PKR 150K – 600K/mo (+ global)", growthOutlook: "Emerging — SUPARCO expansion", aiRisk: "Very Low", skills: ["Aerospace Engineering", "Orbital Mechanics", "Embedded C", "RF Comms", "MATLAB"], universities: ["PIEAS", "NUST Aerospace", "GIKI", "Air Univ"], topEmployers: ["SUPARCO", "PAF Aerospace", "ESA (scholarship)", "NASA (Fulbright)"] },
};
const CAREERS = Object.keys(CAREER_DETAILS);

/* ─── Pricing ────────────────────────────────────────────── */
const PLANS = [
  {
    name: "Explorer", price: "Free", note: "Forever free",
    badge: null, highlight: false,
    cta: "Start Free", href: "/assessment",
    features: [
      { text: "12-question AI assessment",          ok: true  },
      { text: "MBTI type & personality report",     ok: true  },
      { text: "Top 3 career matches",               ok: true  },
      { text: "6-trait radar profile",              ok: true  },
      { text: "University & scholarship directory", ok: true  },
      { text: "Full 8 career matches",              ok: false },
      { text: "Scholarship eligibility checker",    ok: false },
      { text: "AI study plan & roadmap",            ok: false },
      { text: "Application tracker",                ok: false },
      { text: "Mock interview practice",            ok: false },
    ],
  },
  {
    name: "Pro Student", price: "PKR 999", note: "/month",
    badge: "Most Popular", highlight: true,
    cta: "Start Pro Trial", href: "/assessment",
    features: [
      { text: "Everything in Explorer",             ok: true  },
      { text: "Full 8 career matches + details",    ok: true  },
      { text: "Scholarship eligibility checker",    ok: true  },
      { text: "AI personalised study plan",         ok: true  },
      { text: "Career roadmap to 2030",             ok: true  },
      { text: "Scholarship deadline reminders",     ok: true  },
      { text: "University application tracker",     ok: true  },
      { text: "Mock interview practice (text AI)",  ok: true  },
      { text: "CV & personal statement builder",    ok: true  },
      { text: "Priority counselor session",         ok: false },
    ],
  },
  {
    name: "Premium", price: "PKR 2,499", note: "/month",
    badge: "Best Results", highlight: false,
    cta: "Go Premium", href: "/assessment",
    features: [
      { text: "Everything in Pro",                  ok: true  },
      { text: "Live 1-on-1 counselor session",      ok: true  },
      { text: "Video AI mock interview",            ok: true  },
      { text: "Weekly AI mentor check-ins",         ok: true  },
      { text: "HEC application walkthrough",        ok: true  },
      { text: "Scholarship essay coaching",         ok: true  },
      { text: "Parent progress dashboard",          ok: true  },
      { text: "Career roadmap to 2040",             ok: true  },
      { text: "Priority WhatsApp support",          ok: true  },
      { text: "Assessment certificate",             ok: true  },
    ],
  },
];

/* ─── Testimonials ───────────────────────────────────────── */
const TESTIMONIALS = [
  { name: "Fatima K.", city: "Lahore",    initials: "FK", quote: "PathAI matched me with biomedical engineering at NUST — exactly where I belong.",             stars: 5 },
  { name: "Ahmed R.",  city: "Karachi",   initials: "AR", quote: "The Career DNA showed me fintech was my path. Now I'm at IBA on a merit scholarship.",         stars: 5 },
  { name: "Zainab M.", city: "Islamabad", initials: "ZM", quote: "The scholarship finder helped me secure funding for my masters at Aga Khan University.",        stars: 5 },
];

type AuthMode = "signin" | "signup";

/* ─── Component ──────────────────────────────────────────── */
export default function Landing() {
  const [selectedCareer, setSelectedCareer] = useState<CareerDetail | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  function scrollTo(anchor: string) {
    document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openAuth(mode: AuthMode) {
    setAuthMode(mode); setAuthOpen(true);
    setEmail(""); setPassword(""); setFullName(""); setShowPwd(false);
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 h-16 px-6 lg:px-10 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-sm">P</div>
            <span className="font-extrabold text-base tracking-tight">PathAI <span className="text-emerald-600">360</span></span>
            <span className="hidden sm:inline text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">Pakistan</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            l.href
              ? <Link key={l.label} href={l.href}><button className="px-3.5 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">{l.label}</button></Link>
              : <button key={l.label} onClick={() => scrollTo(l.anchor!)} className="px-3.5 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">{l.label}</button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => openAuth("signin")} className="hidden sm:block text-sm font-semibold text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">Sign in</button>
          <button onClick={() => openAuth("signup")} className="hidden sm:block text-sm font-semibold text-emerald-700 border border-emerald-200 hover:bg-emerald-50 px-3.5 py-2 rounded-lg transition-colors">Sign up</button>
          <Link href="/assessment">
            <button className="text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">Start Free →</button>
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-16 pb-10 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[520px]">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-xs font-bold text-emerald-700 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Trusted by 85,000+ Pakistani students
            </div>

            <h1 className="text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] mb-5 text-gray-900">
              Find Your<br />
              Perfect Career<br />
              <span className="text-emerald-600">With AI</span>
            </h1>

            <p className="text-lg text-gray-500 mb-8 max-w-md leading-relaxed">
              AI-powered career assessment built for Pakistani students. Get your MBTI profile, top career matches, university fits, and scholarships — in one report.
            </p>

            {/* Feature chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["MBTI Assessment", "Career Matching", "University Fit", "Scholarships", "AI Risk Index"].map(f => (
                <span key={f} className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> {f}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link href="/assessment">
                <button className="h-13 px-7 py-3.5 text-base font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-200 transition-all hover:shadow-emerald-300 w-full sm:w-auto">
                  Start Free Assessment →
                </button>
              </Link>
              <Link href="/results/sample">
                <button className="h-13 px-7 py-3.5 text-base font-semibold text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl transition-all w-full sm:w-auto">
                  View Sample Report
                </button>
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["FK", "AR", "ZM", "SH", "MK"].map((i, idx) => (
                  <div key={idx} className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-white flex items-center justify-center text-white text-[9px] font-black">{i}</div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <span className="text-xs text-gray-500 font-medium">4.9 stars · 12,000+ reviews</span>
              </div>
            </div>
          </div>

          {/* Right — Report Preview Card */}
          <div className="hidden lg:block relative">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-2xl shadow-gray-100 overflow-hidden">
              {/* Card header */}
              <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 pb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-white/70 uppercase tracking-widest">Career Intelligence Report</span>
                  <span className="text-xs font-bold bg-white/20 text-white px-2.5 py-1 rounded-full">INTJ</span>
                </div>
                <p className="text-2xl font-black text-white mb-1">You are The Architect</p>
                <p className="text-sm text-white/70">Strategic · Independent · Systems thinker</p>
                <div className="flex gap-2 mt-4">
                  <span className="text-xs font-semibold bg-white/15 text-white px-2.5 py-1 rounded-full border border-white/20">92% Top Match</span>
                  <span className="text-xs font-semibold bg-white/15 text-white px-2.5 py-1 rounded-full border border-white/20">95 Analytical</span>
                </div>
              </div>
              {/* Card body */}
              <div className="p-5 space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Top Career Matches</p>
                {[
                  { title: "AI / ML Engineer",   score: 92, color: "bg-emerald-500" },
                  { title: "Data Scientist",      score: 87, color: "bg-blue-500"   },
                  { title: "Research Scientist",  score: 83, color: "bg-violet-500" },
                ].map(c => (
                  <div key={c.title} className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-800 flex-1">{c.title}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${c.color}`} style={{ width: `${c.score}%` }} />
                    </div>
                    <span className="text-xs font-bold text-gray-500 w-8 text-right">{c.score}%</span>
                  </div>
                ))}
                <Link href="/results/sample">
                  <button className="w-full mt-3 text-sm font-semibold text-emerald-600 hover:text-emerald-700 border border-emerald-100 hover:border-emerald-200 rounded-xl py-2.5 hover:bg-emerald-50 transition-colors">
                    View full sample report →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="border-y border-gray-100 bg-gray-50 py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: "85K+",  label: "Students guided",     color: "text-emerald-600" },
            { val: "120+",  label: "Career paths mapped", color: "text-blue-600"    },
            { val: "96%",   label: "AI match accuracy",   color: "text-violet-600"  },
            { val: "142",   label: "HEC universities",    color: "text-emerald-600" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className={`text-3xl font-black mb-1 ${s.color}`}>{s.val}</div>
              <div className="text-xs font-medium text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES (click to reveal) ── */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto scroll-mt-20">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Platform Features</span>
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">Everything you need to decide</h2>
          <p className="text-gray-500 text-sm max-w-sm mx-auto">Click any feature to learn more</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <button
              key={f.title}
              onClick={() => setSelectedFeature(f)}
              className="group text-left p-5 bg-white border border-gray-100 hover:border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all flex gap-4 items-start"
            >
              <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center shrink-0`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm text-gray-900 mb-0.5">{f.title}</h3>
                <p className="text-xs text-gray-400 group-hover:text-gray-500 transition-colors">Learn more →</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-gray-50 border-y border-gray-100 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-600 mb-3 px-3 py-1 bg-violet-50 border border-violet-100 rounded-full">Simple Process</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Get your report in 3 steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-7 left-[23%] right-[23%] h-px bg-gray-200" />
            {[
              { n: "01", color: "bg-emerald-500", title: "Take 12 Questions",          body: "Personality, aptitude, interests, values — under 8 minutes total." },
              { n: "02", color: "bg-cyan-500",     title: "AI Builds Your Profile",     body: "Maps your MBTI type and 6 career traits to generate your unique Career DNA." },
              { n: "03", color: "bg-violet-600",   title: "Get Your Intelligence Report",body: "Career matches, MBTI breakdown, university fits, scholarships & action plan." },
            ].map(h => (
              <div key={h.n} className="text-center">
                <div className={`w-14 h-14 mx-auto rounded-full ${h.color} text-white font-black text-lg flex items-center justify-center mb-5 shadow-lg ring-4 ring-white`}>{h.n}</div>
                <h3 className="font-bold text-sm mb-2 text-gray-900">{h.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREERS ── */}
      <section id="careers" className="py-20 px-6 max-w-6xl mx-auto scroll-mt-20">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Career Explorer</span>
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">120+ careers. Click to explore.</h2>
          <p className="text-sm text-gray-500">Salary, employers, universities & skills — specific to Pakistan</p>
        </div>
        <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
          {CAREERS.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCareer(CAREER_DETAILS[c])}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 hover:shadow-md transition-all"
            >
              {c} <span className="text-gray-300 ml-1">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── PRODUCTIVITY TOOLS ── */}
      <section className="bg-gray-50 border-y border-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600 mb-3 px-3 py-1 bg-amber-50 border border-amber-100 rounded-full">Pro & Premium</span>
            <h2 className="text-3xl font-extrabold tracking-tight mb-3">Tools that boost your productivity</h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">Unlock AI-powered tools that help you plan smarter, apply better, and stay ahead of every deadline.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: Map,         color: "text-emerald-600", bg: "bg-emerald-50", title: "AI Career Roadmap",              body: "Step-by-step plan from Matric to first job — universities, courses, certifications, timelines." },
              { icon: CalendarDays,color: "text-blue-600",    bg: "bg-blue-50",    title: "Scholarship Deadline Tracker",    body: "Never miss HEC, PEEF, Fulbright, or Chevening deadlines. Reminders 30, 14, and 3 days before close." },
              { icon: FileText,    color: "text-violet-600",  bg: "bg-violet-50",  title: "CV & Statement Builder",          body: "AI drafts a personal statement and CV tailored to your MBTI profile and target career." },
              { icon: Mic,         color: "text-rose-600",    bg: "bg-rose-50",    title: "Mock Interview Practice",         body: "AI interviews you for your top career match. Scored on confidence, clarity, and content." },
              { icon: Trophy,      color: "text-amber-600",   bg: "bg-amber-50",   title: "Progress & Achievement Tracker",  body: "Track extracurriculars, certifications, and milestones that strengthen your applications." },
              { icon: BellRing,    color: "text-cyan-600",    bg: "bg-cyan-50",    title: "Weekly AI Mentor Check-ins",      body: "A weekly nudge reviewing your goals, study progress, and next scholarship deadlines." },
            ].map(t => (
              <div key={t.title} className="flex gap-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${t.bg} flex items-center justify-center shrink-0`}>
                  <t.icon className={`w-5 h-5 ${t.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900 mb-1">{t.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Student Stories</span>
          <h2 className="text-3xl font-extrabold tracking-tight">They found their direction</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex mb-3">
                {Array(t.stars).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-black">{t.initials}</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="bg-gray-50 border-y border-gray-100 py-20 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">Pricing</span>
            <h2 className="text-3xl font-extrabold tracking-tight mb-3">Simple, student-friendly pricing</h2>
            <p className="text-sm text-gray-500">Start free — upgrade when you're ready for deeper guidance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 items-start">
            {PLANS.map(plan => (
              <div key={plan.name} className={`bg-white rounded-2xl p-6 relative flex flex-col border transition-shadow ${plan.highlight ? "border-emerald-400 ring-2 ring-emerald-100 shadow-xl" : "border-gray-200 shadow-sm"}`}>
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-black tracking-wider px-4 py-1 rounded-full whitespace-nowrap ${plan.highlight ? "bg-emerald-600 text-white" : "bg-gray-800 text-white"}`}>
                    {plan.badge}
                  </div>
                )}
                <div className="mb-5">
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">{plan.name}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-3xl font-black text-gray-900">{plan.price}</span>
                    {plan.note !== "Forever free" && <span className="text-sm text-gray-400 mb-1">{plan.note}</span>}
                  </div>
                  {plan.note === "Forever free" && <p className="text-xs text-gray-400 mt-0.5">No credit card needed</p>}
                </div>
                <Link href={plan.href} className="block mb-5">
                  <button className={`w-full py-2.5 text-sm font-bold rounded-xl transition-colors ${plan.highlight ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-gray-900 hover:bg-gray-800 text-white"}`}>
                    {plan.cta} →
                  </button>
                </Link>
                <ul className="space-y-2">
                  {plan.features.map(f => (
                    <li key={f.text} className="flex items-start gap-2.5">
                      {f.ok
                        ? <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        : <X    className="w-4 h-4 text-gray-200 mt-0.5 shrink-0" />}
                      <span className={`text-xs ${f.ok ? "text-gray-700" : "text-gray-300 line-through"}`}>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">All plans include the core assessment. Billed monthly, cancel anytime.</p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 border border-emerald-100 rounded-3xl p-12">
          <h2 className="text-3xl font-black tracking-tight mb-4">Ready to find your calling?</h2>
          <p className="text-gray-500 mb-8 text-sm max-w-sm mx-auto">Join 85,000+ Pakistani students who discovered their ideal career path with PathAI 360.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/assessment">
              <button className="px-8 py-3.5 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-100 transition-all w-full sm:w-auto">Start Free Assessment →</button>
            </Link>
            <Link href="/results/sample">
              <button className="px-8 py-3.5 text-sm font-semibold text-gray-700 border border-gray-200 hover:border-gray-300 bg-white rounded-xl transition-all w-full sm:w-auto">View Sample Report</button>
            </Link>
          </div>
          <p className="mt-5 text-xs text-gray-400">No credit card · 8 minutes · Instant results</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-8 px-6 lg:px-10 bg-white flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-[10px]">P</div>
          <span className="text-sm font-medium text-gray-400">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-400">
          {["Privacy", "Terms", "Contact"].map(l => <span key={l} className="hover:text-gray-700 cursor-pointer transition-colors">{l}</span>)}
        </div>
      </footer>

      {/* ══ MODALS ══════════════════════════════════════════ */}

      {/* Feature Detail Modal */}
      <Dialog open={!!selectedFeature} onOpenChange={open => { if (!open) setSelectedFeature(null); }}>
        <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
          {selectedFeature && (
            <>
              <div className={`p-6 pb-5 ${selectedFeature.bg} border-b border-gray-100`}>
                <DialogHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${selectedFeature.bg} border border-white/60 flex items-center justify-center`}>
                      <selectedFeature.icon className={`w-5 h-5 ${selectedFeature.color}`} />
                    </div>
                    <DialogTitle className="text-base font-extrabold text-gray-900">{selectedFeature.title}</DialogTitle>
                  </div>
                </DialogHeader>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{selectedFeature.detail}</p>
                <Link href="/assessment" onClick={() => setSelectedFeature(null)}>
                  <button className="w-full py-2.5 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors">Try it free →</button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Career Detail Modal */}
      <Dialog open={!!selectedCareer} onOpenChange={open => { if (!open) setSelectedCareer(null); }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto p-0 gap-0">
          {selectedCareer && (
            <>
              <div className="p-6 pb-5 border-b border-gray-100 bg-gray-50">
                <DialogHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${selectedCareer.iconBg}`}>
                      <selectedCareer.icon className={`w-6 h-6 ${selectedCareer.iconColor}`} />
                    </div>
                    <div>
                      <DialogTitle className="text-lg font-extrabold text-gray-900 mb-2">{selectedCareer.title}</DialogTitle>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full">{selectedCareer.salaryRange}</span>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${selectedCareer.aiRisk === "Low" || selectedCareer.aiRisk === "Very Low" ? "bg-emerald-50 text-emerald-700 border-emerald-100" : selectedCareer.aiRisk === "Medium" ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-red-50 text-red-700 border-red-100"}`}>AI Risk: {selectedCareer.aiRisk}</span>
                      </div>
                    </div>
                  </div>
                </DialogHeader>
              </div>
              <div className="p-6 space-y-5">
                <p className="text-sm text-gray-600 leading-relaxed">{selectedCareer.overview}</p>
                <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Growth Outlook</div>
                    <div className="text-sm font-semibold text-gray-800">{selectedCareer.growthOutlook}</div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2.5">Key Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.skills.map(s => <span key={s} className="text-xs font-medium bg-gray-50 border border-gray-200 text-gray-700 px-2.5 py-1 rounded-lg">{s}</span>)}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2.5">Top Universities in Pakistan</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.universities.map((u, i) => (
                      <span key={u} className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${i === 0 ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-gray-200 text-gray-600"}`}>{u}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2.5">Top Employers</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.topEmployers.map(e => <span key={e} className="text-xs font-medium bg-blue-50 border border-blue-100 text-blue-700 px-2.5 py-1 rounded-lg">{e}</span>)}
                  </div>
                </div>
                <Link href="/assessment" onClick={() => setSelectedCareer(null)}>
                  <button className="w-full py-3 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors mt-1">Check if this matches me →</button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Sign In / Sign Up Modal */}
      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent className="max-w-sm p-0 gap-0 overflow-hidden">
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 border-b border-gray-100 p-6">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-black text-sm">P</div>
                <div>
                  <DialogTitle className="text-base font-extrabold">{authMode === "signin" ? "Welcome back" : "Create your account"}</DialogTitle>
                  <p className="text-xs text-gray-500 mt-0.5">{authMode === "signin" ? "Sign in to access your reports" : "Join 85,000+ Pakistani students"}</p>
                </div>
              </div>
            </DialogHeader>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex rounded-xl bg-gray-100 p-1">
              {(["signin", "signup"] as AuthMode[]).map(m => (
                <button key={m} onClick={() => setAuthMode(m)} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMode === m ? "bg-white shadow-sm text-gray-900" : "text-gray-400 hover:text-gray-700"}`}>
                  {m === "signin" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {authMode === "signup" && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input type="text" placeholder="Full name" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 placeholder:text-gray-300 transition-all" />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 placeholder:text-gray-300 transition-all" />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input type={showPwd ? "text" : "password"} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 placeholder:text-gray-300 transition-all" />
                <button onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {authMode === "signin" && <div className="text-right -mt-1"><span className="text-xs text-emerald-600 font-semibold cursor-pointer hover:underline">Forgot password?</span></div>}
            <button className="w-full py-2.5 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors" onClick={() => setAuthOpen(false)}>
              {authMode === "signin" ? "Sign In →" : "Create Account →"}
            </button>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-400">or</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>
            <Link href="/assessment" onClick={() => setAuthOpen(false)}>
              <button className="w-full py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" /> Continue as guest
              </button>
            </Link>
            <p className="text-center text-[11px] text-gray-400">
              {authMode === "signup" ? "By signing up you agree to our Terms & Privacy Policy." : <>No account? <span className="text-emerald-600 font-semibold cursor-pointer hover:underline" onClick={() => setAuthMode("signup")}>Sign up free</span></>}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
