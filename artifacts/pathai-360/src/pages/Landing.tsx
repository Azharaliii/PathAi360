import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Brain, Target, School, GraduationCap, Globe, Zap, X, Code2, BarChart3, Shield, Heart, TrendingUp, Lightbulb, Microscope, FlaskConical, BookOpen, Rocket, Scale, Search, Satellite } from "lucide-react";

const NAV_LINKS = [
  { label: 'Features', anchor: '#features', href: null },
  { label: 'Careers', anchor: '#careers', href: null },
  { label: 'Universities', anchor: null, href: '/universities' },
  { label: 'Scholarships', anchor: null, href: '/scholarships' },
  { label: 'Pricing', anchor: '#pricing', href: null },
];

const STATS = [
  { value: '85K+', label: 'Pakistani students guided', color: 'text-primary' },
  { value: '120+', label: 'Career paths mapped', color: 'text-cyan-500' },
  { value: '96%', label: 'AI match accuracy', color: 'text-purple-500' },
  { value: '18', label: 'Top Pakistani universities', color: 'text-primary' },
];

const FEATURES = [
  { icon: Brain, title: 'MBTI + Career DNA', desc: '60-question personality deep-dive mapped to 20 career traits tailored for Pakistan\'s job market.', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Target, title: 'AI Career Matching', desc: 'Match with 120+ careers ranked by compatibility — from FMCG and banking to deep tech and startups.', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  { icon: School, title: 'Pakistani University Match', desc: 'Get matched with LUMS, NUST, IBA, Aga Khan, FAST and 14 other top institutions based on your profile.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { icon: GraduationCap, title: 'HEC & Global Scholarships', desc: 'Discover HEC scholarships, DAAD, Chevening, Fulbright and 50+ funding opportunities for Pakistanis.', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Globe, title: 'Future Simulator', desc: 'Preview your career trajectory in 2030, 2035 and 2040 across Pakistan, Middle East and beyond.', color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  { icon: Zap, title: 'AI Automation Risk Index', desc: 'Know which careers are safe and which face automation risk — crucial for making the right choice today.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

interface CareerDetail {
  title: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  overview: string;
  salaryRange: string;
  growthOutlook: string;
  aiRisk: 'Low' | 'Medium' | 'High';
  skills: string[];
  universities: string[];
  topEmployers: string[];
}

const CAREER_DETAILS: Record<string, CareerDetail> = {
  'AI Engineer': {
    title: 'AI Engineer',
    icon: Code2,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    overview: 'AI Engineers design, build, and deploy machine learning models and intelligent systems. In Pakistan, demand is surging across fintech, healthtech, and e-commerce with companies like Systems Limited, Arbisoft, and 10Pearls leading hiring.',
    salaryRange: 'PKR 150,000 – 600,000/mo',
    growthOutlook: 'Very High — 40% YoY growth in Pakistan',
    aiRisk: 'Low',
    skills: ['Python', 'TensorFlow / PyTorch', 'Machine Learning', 'Data Engineering', 'MLOps', 'Cloud (AWS/GCP)', 'Mathematics & Statistics'],
    universities: ['NUST', 'FAST-NUCES', 'LUMS', 'GIKI', 'UET Lahore'],
    topEmployers: ['Systems Ltd', 'Arbisoft', '10Pearls', 'Inbox Business', 'Contour Software'],
  },
  'Data Scientist': {
    title: 'Data Scientist',
    icon: BarChart3,
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-600',
    overview: 'Data Scientists turn raw data into business insights using statistical analysis and machine learning. A booming role in Pakistan\'s banking, telecom, and retail sectors. Highly valued at HBL, Jazz, and Careem-affiliated startups.',
    salaryRange: 'PKR 120,000 – 500,000/mo',
    growthOutlook: 'High — Digital transformation driving demand',
    aiRisk: 'Low',
    skills: ['Python / R', 'SQL', 'Statistical Modeling', 'Data Visualization', 'Machine Learning', 'Power BI / Tableau', 'Big Data (Spark)'],
    universities: ['LUMS', 'NUST', 'IBA Karachi', 'FAST-NUCES', 'Lahore School of Economics'],
    topEmployers: ['HBL', 'Jazz Telecom', 'Engro', 'Telenor Pakistan', 'Netsol Technologies'],
  },
  'Cybersecurity Analyst': {
    title: 'Cybersecurity Analyst',
    icon: Shield,
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-600',
    overview: 'Cybersecurity Analysts protect organizations from digital threats. With Pakistan\'s rapid digitization and rising cyber incidents, demand from banking, government, and defense sectors is at an all-time high.',
    salaryRange: 'PKR 100,000 – 450,000/mo',
    growthOutlook: 'Very High — Critical national infrastructure priority',
    aiRisk: 'Low',
    skills: ['Network Security', 'Ethical Hacking / Penetration Testing', 'SIEM Tools', 'Incident Response', 'ISO 27001', 'Python scripting', 'Cloud Security'],
    universities: ['NUST', 'FAST-NUCES', 'Air University Islamabad', 'COMSATS', 'UET Lahore'],
    topEmployers: ['State Bank of Pakistan', 'FBR', 'Askari Bank', 'TRG Pakistan', 'Folio3'],
  },
  'Biomedical Engineer': {
    title: 'Biomedical Engineer',
    icon: Heart,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    overview: 'Biomedical Engineers bridge medicine and technology, designing medical devices and healthcare systems. Pakistan\'s expanding hospital network and medical device import-substitution drive growing local demand.',
    salaryRange: 'PKR 80,000 – 300,000/mo',
    growthOutlook: 'Medium-High — Healthcare expansion underway',
    aiRisk: 'Low',
    skills: ['Medical Device Design', 'Biomechanics', 'Medical Imaging', 'Electronics', 'Programming (MATLAB)', 'Regulatory Affairs', 'Signal Processing'],
    universities: ['NUST', 'Aga Khan University', 'PIEAS', 'NED University', 'Bahria University'],
    topEmployers: ['Aga Khan Health Services', 'CMH Hospitals', 'Siemens Healthineers Pakistan', 'GE Healthcare PK', 'Ministry of Health'],
  },
  'Investment Banker': {
    title: 'Investment Banker',
    icon: TrendingUp,
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-600',
    overview: 'Investment Bankers advise corporations on fundraising, mergers, and capital markets. Pakistan\'s PSX and growing startup ecosystem (Bykea, Airlift-era ventures) have created strong demand for finance talent at top firms.',
    salaryRange: 'PKR 200,000 – 900,000/mo',
    growthOutlook: 'High — Capital markets modernizing rapidly',
    aiRisk: 'Medium',
    skills: ['Financial Modeling', 'Valuation (DCF, Comparables)', 'Excel / Bloomberg', 'Mergers & Acquisitions', 'CFA knowledge', 'Capital Markets', 'Corporate Finance'],
    universities: ['IBA Karachi', 'LUMS', 'CBM Karachi', 'NUST Business School', 'Shaheed Zulfikar Ali Bhutto Institute'],
    topEmployers: ['MCB Arif Habib', 'JS Group', 'EFG Hermes Pakistan', 'UBL Fund Managers', 'KASB Securities'],
  },
  'Environmental Engineer': {
    title: 'Environmental Engineer',
    icon: Globe,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    overview: 'Environmental Engineers develop solutions for water treatment, air quality, and waste management. Pakistan\'s climate vulnerability ranking and upcoming CPEC infrastructure projects create strong public-sector demand.',
    salaryRange: 'PKR 70,000 – 280,000/mo',
    growthOutlook: 'High — Climate action & CPEC projects',
    aiRisk: 'Low',
    skills: ['Water Treatment', 'Environmental Impact Assessment', 'GIS', 'Waste Management', 'Environmental Law', 'Hydrology', 'AutoCAD'],
    universities: ['UET Lahore', 'NED University', 'NUST', 'Mehran University', 'COMSATS'],
    topEmployers: ['WASA Lahore', 'NESPAK', 'Engro Polymer', 'UNDP Pakistan', 'WAPDA'],
  },
  'Product Manager': {
    title: 'Product Manager',
    icon: Lightbulb,
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-600',
    overview: 'Product Managers define product vision and work with engineering and design to ship great products. Pakistan\'s tech startup boom (Bykea, Foodpanda PK, Airlift) has made PM one of the most sought-after roles in Karachi, Lahore, and Islamabad.',
    salaryRange: 'PKR 150,000 – 700,000/mo',
    growthOutlook: 'Very High — Startup & tech boom',
    aiRisk: 'Low',
    skills: ['Product Strategy', 'User Research', 'Roadmapping', 'Agile / Scrum', 'Data Analysis', 'Wireframing (Figma)', 'Stakeholder Management'],
    universities: ['LUMS', 'IBA Karachi', 'NUST', 'Habib University', 'FAST-NUCES'],
    topEmployers: ['Careem', 'Bykea', 'Foodpanda', 'Daraz', 'Airlift Technologies'],
  },
  'Quantum Physicist': {
    title: 'Quantum Physicist',
    icon: FlaskConical,
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-600',
    overview: 'Quantum Physicists research quantum mechanics and its applications in computing, cryptography, and sensing. An emerging field in Pakistan led by PIEAS, NUST, and international collaborations under HEC\'s scholarship programs.',
    salaryRange: 'PKR 120,000 – 500,000/mo (Research) | USD salary abroad',
    growthOutlook: 'Emerging — Most opportunities via HEC scholarships abroad',
    aiRisk: 'Very Low',
    skills: ['Quantum Mechanics', 'Linear Algebra', 'C++ / Python', 'Quantum Computing (Qiskit)', 'Laser Physics', 'Research Methodology', 'Scientific Writing'],
    universities: ['PIEAS', 'NUST', 'Quaid-i-Azam University', 'GC University Lahore', 'LUMS'],
    topEmployers: ['PAEC', 'PIEAS Research Labs', 'International Quantum Research Centers', 'HEC Funded Positions', 'CERN (via scholarship)'],
  },
  'Health Tech Founder': {
    title: 'Health Tech Founder',
    icon: Rocket,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    overview: 'Health Tech Founders build startups solving Pakistan\'s healthcare access gaps. With <1 doctor per 1,000 patients in rural areas, telemedicine and AI diagnostics startups like Sehat Kahani and Dawaai are raising seed and Series A rounds.',
    salaryRange: 'Equity-based | PKR 0 – 10M+ depending on funding stage',
    growthOutlook: 'Very High — $2B+ addressable market in Pakistan',
    aiRisk: 'Low',
    skills: ['Entrepreneurship', 'Healthcare Domain Knowledge', 'Product Development', 'Fundraising (Pitch Decks)', 'Regulatory (DRAP)', 'Team Building', 'Business Modeling'],
    universities: ['LUMS (Entrepreneurship Center)', 'IBA Karachi', 'Aga Khan University', 'NUST', 'Habib University'],
    topEmployers: ['Self-Founded', 'i2i Ventures', 'Indus Valley Capital', 'Lakson Investments', 'SECP Innovation Sandbox'],
  },
  'Policy Advisor': {
    title: 'Policy Advisor',
    icon: Scale,
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-600',
    overview: 'Policy Advisors shape government strategies in education, economy, health, and technology. High-impact roles available in Pakistan\'s federal ministries, think tanks like PIDE and SDPI, and international bodies like UNDP and World Bank.',
    salaryRange: 'PKR 100,000 – 500,000/mo | International roles pay USD',
    growthOutlook: 'Stable — Public sector reform programs expanding',
    aiRisk: 'Low',
    skills: ['Economic Analysis', 'Policy Writing', 'Stakeholder Engagement', 'Quantitative Research', 'Political Economy', 'Public Finance', 'Legal Drafting'],
    universities: ['LUMS', 'QAU Islamabad', 'Pakistan Institute of Development Economics', 'IBA Karachi', 'University of Karachi'],
    topEmployers: ['Planning Commission', 'Ministry of Finance', 'PIDE', 'UNDP Pakistan', 'World Bank Pakistan Office'],
  },
  'UX Researcher': {
    title: 'UX Researcher',
    icon: Search,
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-600',
    overview: 'UX Researchers study how users interact with products to guide design decisions. As Pakistani tech companies mature (Careem, Airlift, Bykea), investment in user research is accelerating, especially for mobile-first products serving Urdu-speaking audiences.',
    salaryRange: 'PKR 100,000 – 450,000/mo',
    growthOutlook: 'High — Product design maturing in Pakistani tech',
    aiRisk: 'Low',
    skills: ['User Interviews', 'Usability Testing', 'Figma / Miro', 'Survey Design', 'Affinity Mapping', 'Data Analysis', 'Report Writing'],
    universities: ['Habib University', 'LUMS', 'NCA Lahore', 'Beaconhouse National University', 'IBA Karachi'],
    topEmployers: ['Careem', 'Daraz', 'Bykea', 'TRG Pakistan', 'Systems Ltd'],
  },
  'Space Systems Engineer': {
    title: 'Space Systems Engineer',
    icon: Satellite,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    overview: 'Space Systems Engineers design and operate satellites and launch systems. Pakistan\'s SUPARCO is expanding under China-Pakistan space cooperation, and global space agencies actively recruit Pakistani engineers via HEC-funded foreign scholarships.',
    salaryRange: 'PKR 150,000 – 600,000/mo | Global opportunities pay significantly more',
    growthOutlook: 'Emerging — SUPARCO expansion + global demand',
    aiRisk: 'Very Low',
    skills: ['Aerospace Engineering', 'Orbital Mechanics', 'Systems Integration', 'Embedded C', 'RF Communications', 'MATLAB / ANSYS', 'Mission Planning'],
    universities: ['PIEAS', 'NUST Aerospace', 'IST Islamabad', 'GIKI', 'Air University'],
    topEmployers: ['SUPARCO', 'PAF Aerospace', 'China-Pakistan Space Programs', 'ESA (scholarship)', 'NASA (Fulbright)'],
  },
};

const CAREERS = Object.keys(CAREER_DETAILS);

const CAREER_ICONS: Record<string, string> = {
  'Low': 'text-primary bg-primary/10',
  'Medium': 'text-amber-600 bg-amber-500/10',
  'High': 'text-red-600 bg-red-500/10',
  'Very Low': 'text-primary bg-primary/10',
  'Very High': 'text-red-600 bg-red-500/10',
};

const HOW = [
  { step: '01', title: 'Take 6 Assessments', desc: 'Personality, aptitude, interests, learning style and more — 18 minutes total.', color: 'bg-primary' },
  { step: '02', title: 'AI Builds Your Profile', desc: 'Our model maps 20+ traits to generate your unique Career DNA.', color: 'bg-cyan-500' },
  { step: '03', title: 'Get Your Intelligence Report', desc: 'Detailed career matches, university fits, scholarships and a roadmap.', color: 'bg-purple-500' },
];

const TESTIMONIALS = [
  { name: 'Fatima K.', city: 'Lahore', quote: 'PathAI matched me with biomedical engineering at NUST — exactly where I belong. The report changed everything.', avatar: 'FK', bg: 'bg-primary/10', color: 'text-primary' },
  { name: 'Ahmed R.', city: 'Karachi', quote: 'I was torn between CS and finance. The Career DNA showed me fintech was my path. Now I\'m at IBA on a merit scholarship.', avatar: 'AR', bg: 'bg-cyan-500/10', color: 'text-cyan-600' },
  { name: 'Zainab M.', city: 'Islamabad', quote: 'The HEC scholarship finder alone was worth it. PathAI helped me secure funding for my masters at Aga Khan University.', avatar: 'ZM', bg: 'bg-purple-500/10', color: 'text-purple-500' },
];

export default function Landing() {
  const [selectedCareer, setSelectedCareer] = useState<CareerDetail | null>(null);

  const scrollTo = (anchor: string) => {
    document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border h-16 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-sm">P</div>
          <span className="font-extrabold text-lg tracking-tight">PathAI <span className="text-primary">360</span></span>
          <span className="ml-1 text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full border border-primary/20">Pakistan</span>
        </div>
        <div className="hidden md:flex gap-2">
          {NAV_LINKS.map(l => (
            l.href
              ? <Link key={l.label} href={l.href}><button className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">{l.label}</button></Link>
              : <button key={l.label} onClick={() => scrollTo(l.anchor!)} className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">{l.label}</button>
          ))}
        </div>
        <div className="flex gap-3 items-center">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
          <Link href="/assessment">
            <Button size="sm" className="font-bold shadow-md shadow-primary/20">Start Free &rarr;</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-6 md:px-12 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Pakistan's #1 AI Career Platform
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tighter mb-6 text-balance text-foreground">
          Find Your Perfect Career<br />
          <span className="text-primary">with AI Intelligence</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          PathAI 360 analyses your personality, aptitude, and interests to match you with careers, Pakistani universities, and scholarships — all in one report.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <Link href="/assessment">
            <Button size="lg" className="h-14 px-8 text-base font-bold shadow-lg shadow-primary/20 w-full sm:w-auto">Start Free Assessment &rarr;</Button>
          </Link>
          <Link href="/results/sample">
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold w-full sm:w-auto">View Sample Report</Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground mb-16">
          No credit card &middot; 18 minutes &middot; Instant results &middot; Available in English
        </p>

        {/* Career pills — interactive, scrollable anchor */}
        <div id="careers" className="scroll-mt-20">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Click any career to explore →</p>
          <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
            {CAREERS.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCareer(CAREER_DETAILS[c])}
                className="px-4 py-1.5 rounded-full text-sm font-medium text-foreground bg-card border border-border shadow-sm hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all duration-150 cursor-pointer group"
              >
                {c}
                <span className="ml-1.5 opacity-0 group-hover:opacity-60 text-xs transition-opacity">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/50 border-y border-border py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {STATS.map((s, i) => (
            <div key={s.label} className={`text-center ${i < 3 ? 'md:border-r border-border' : ''}`}>
              <div className={`text-4xl font-black mb-1 ${s.color}`}>{s.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">Everything in one platform</span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Built for Pakistani students</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Every feature is designed around the unique opportunities and challenges of Pakistan's education landscape.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, idx) => (
            <div key={idx} className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${f.bg} ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="universities" className="bg-muted/30 border-y border-border py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 bg-purple-500/10 text-purple-600 border border-purple-500/20 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">Simple process</span>
            <h2 className="text-4xl font-extrabold tracking-tight">Get your report in 3 steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-8 left-[20%] right-[20%] h-0.5 bg-border -z-10" />
            {HOW.map((h) => (
              <div key={h.step} className="text-center relative">
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white text-xl font-black mb-6 ${h.color} shadow-xl ring-8 ring-background`}>
                  {h.step}
                </div>
                <h3 className="text-lg font-bold mb-3">{h.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="scholarships" className="bg-card border-y border-border py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">Real Pakistani students</span>
            <h2 className="text-4xl font-extrabold tracking-tight">They found their direction</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-background border border-border p-6 rounded-2xl shadow-sm">
                <p className="text-muted-foreground leading-relaxed text-sm italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${t.bg} ${t.color}`}>{t.avatar}</div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/5 to-cyan-500/5 border border-primary/20 rounded-3xl p-12 md:p-16">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">Free to start</span>
          <h2 className="text-4xl font-black tracking-tight mb-6">Ready to find your calling?</h2>
          <p className="text-muted-foreground mb-10 text-lg">Join 85,000+ Pakistani students who discovered their ideal career path with PathAI 360.</p>
          <Link href="/assessment">
            <Button size="lg" className="h-14 px-10 text-base font-bold shadow-lg shadow-primary/20 w-full sm:w-auto">Start Your Free Assessment &rarr;</Button>
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">No credit card required</p>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-6 md:px-12 bg-muted/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-[10px]">P</div>
          <span className="text-sm font-medium text-muted-foreground">PathAI 360 &copy; 2026</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-muted-foreground">
          <span className="hover:text-foreground cursor-pointer">Privacy</span>
          <span className="hover:text-foreground cursor-pointer">Terms</span>
          <span className="hover:text-foreground cursor-pointer">Contact</span>
        </div>
      </footer>

      {/* Career Detail Modal */}
      <Dialog open={!!selectedCareer} onOpenChange={(open) => { if (!open) setSelectedCareer(null); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0">
          {selectedCareer && (
            <>
              {/* Modal Header */}
              <div className="p-6 pb-5 border-b border-border bg-gradient-to-br from-background to-muted/30">
                <DialogHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${selectedCareer.iconBg} ${selectedCareer.iconColor}`}>
                      <selectedCareer.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <DialogTitle className="text-xl font-black tracking-tight mb-2">{selectedCareer.title}</DialogTitle>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold">
                          {selectedCareer.salaryRange}
                        </span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${selectedCareer.aiRisk === 'Low' || selectedCareer.aiRisk === 'Very Low' ? 'bg-primary/10 text-primary border-primary/20' : selectedCareer.aiRisk === 'Medium' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-red-500/10 text-red-600 border-red-500/20'}`}>
                          AI Risk: {selectedCareer.aiRisk}
                        </span>
                      </div>
                    </div>
                  </div>
                </DialogHeader>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Overview */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Career Overview</h3>
                  <p className="text-sm text-foreground leading-relaxed">{selectedCareer.overview}</p>
                </div>

                {/* Growth */}
                <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/15 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Growth Outlook</div>
                    <div className="text-sm font-semibold text-foreground">{selectedCareer.growthOutlook}</div>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-muted border border-border rounded-lg text-xs font-semibold text-foreground">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Universities */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Top Pakistani Universities</h3>
                  <div className="space-y-2">
                    {selectedCareer.universities.map((uni, i) => (
                      <div key={uni} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 ${
                          i === 0 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          #{i + 1}
                        </div>
                        <span className="text-sm font-semibold">{uni}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Employers */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Top Employers in Pakistan</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.topEmployers.map(emp => (
                      <span key={emp} className="px-3 py-1.5 bg-cyan-500/5 border border-cyan-500/20 rounded-lg text-xs font-semibold text-cyan-700">
                        {emp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <Link href="/assessment" onClick={() => setSelectedCareer(null)}>
                    <Button className="w-full h-12 text-sm font-bold shadow-md shadow-primary/20">
                      Take Assessment to See If This Matches You &rarr;
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
