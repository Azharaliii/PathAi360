import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Brain, Target, School, GraduationCap, Globe, Zap, ArrowRight, ArrowDown } from "lucide-react";

const NAV_LINKS = [
  { label: 'Features', anchor: '#features' },
  { label: 'Careers', anchor: '#careers' },
  { label: 'Universities', anchor: '#universities' },
  { label: 'Scholarships', anchor: '#scholarships' },
  { label: 'Pricing', anchor: '#pricing' },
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

const CAREERS = [
  'AI Engineer', 'Data Scientist', 'Cybersecurity Analyst', 'Biomedical Engineer',
  'Investment Banker', 'Environmental Engineer', 'Product Manager', 'Quantum Physicist',
  'Health Tech Founder', 'Policy Advisor', 'UX Researcher', 'Space Systems Engineer',
];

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
            <button key={l.label} onClick={() => scrollTo(l.anchor)} className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
              {l.label}
            </button>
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

        {/* Career pills */}
        <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
          {CAREERS.map(c => (
            <span key={c} className="px-4 py-1.5 rounded-full text-sm font-medium text-muted-foreground bg-surface border border-border shadow-sm">{c}</span>
          ))}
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
            {HOW.map((h, i) => (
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
    </div>
  );
}