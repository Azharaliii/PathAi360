import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap, Globe, Building2, Award, Clock, DollarSign, ExternalLink, Search, X, BookOpen } from "lucide-react";

interface Scholarship {
  id: string;
  name: string;
  provider: string;
  type: "Government" | "University" | "International" | "Provincial";
  level: ("Undergraduate" | "Postgraduate" | "PhD" | "All Levels")[];
  amount: string;
  deadline: string;
  description: string;
  eligibility: string[];
  universities?: string[];
  programmes: string[];
  link?: string;
  featured?: boolean;
}

const ALL_PROGRAMMES = [
  "Computer Science & IT",
  "Engineering",
  "Business & Finance",
  "Medicine & Health",
  "Agriculture",
  "Law",
  "Social Sciences",
  "Education",
  "Natural Sciences",
  "Arts & Humanities",
  "Islamic Studies",
  "Architecture",
] as const;

const SCHOLARSHIPS: Scholarship[] = [
  {
    id: "hec-need-based",
    name: "HEC Need Based Scholarship",
    provider: "Higher Education Commission (HEC)",
    type: "Government",
    level: ["Undergraduate"],
    amount: "Full tuition + PKR 3,000/month stipend",
    deadline: "October (annual)",
    description: "Pakistan's largest need-based scholarship programme covering full tuition fees and monthly stipend for financially deserving students at HEC-recognized universities.",
    eligibility: ["Pakistani national", "Family income < PKR 45,000/month", "Enrolled in HEC-recognized public university", "Minimum 60% marks in Matric & Intermediate"],
    universities: ["All HEC-recognized public universities"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
    featured: true,
  },
  {
    id: "hec-merit",
    name: "HEC Merit Scholarship (Phase II)",
    provider: "Higher Education Commission (HEC)",
    type: "Government",
    level: ["Undergraduate"],
    amount: "Full tuition fee waiver",
    deadline: "September (annual)",
    description: "Awarded to top-performing students based on academic excellence in Intermediate/A-levels. Covers complete tuition at public universities.",
    eligibility: ["Top 5% in board exams / 90%+ marks", "Admission in HEC-recognized public university", "Pakistani national"],
    universities: ["All HEC-recognized public universities"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
    featured: true,
  },
  {
    id: "hec-overseas-phd",
    name: "HEC Overseas Scholarship (PhD)",
    provider: "Higher Education Commission (HEC)",
    type: "Government",
    level: ["PhD"],
    amount: "Full funding (tuition, living, travel)",
    deadline: "December – January",
    description: "Fully-funded PhD scholarships at top world-ranked universities in USA, UK, Europe, China, and Australia. HEC's flagship overseas scholarship programme.",
    eligibility: ["Pakistani national", "16 years of education (MS/MPhil)", "CGPA ≥ 3.0/4.0", "Age < 35 years", "Faculty/research background preferred"],
    programmes: ["Computer Science & IT", "Engineering", "Natural Sciences", "Social Sciences", "Medicine & Health", "Business & Finance", "Agriculture", "Education", "Arts & Humanities"],
    featured: true,
  },
  {
    id: "hec-indigenous-phd",
    name: "HEC Indigenous PhD Fellowship",
    provider: "Higher Education Commission (HEC)",
    type: "Government",
    level: ["PhD"],
    amount: "Full tuition + PKR 30,000/month stipend",
    deadline: "Rolling (semester-wise)",
    description: "Supports PhD studies within Pakistan at public-sector universities. Aims to develop a cadre of qualified faculty and researchers in the country.",
    eligibility: ["Pakistani national", "MS/MPhil degree", "Admission in approved HEC university", "Research proposal required"],
    universities: ["QAU Islamabad", "NUST", "UET Lahore", "UoK", "GCU Lahore"],
    programmes: ["Computer Science & IT", "Engineering", "Natural Sciences", "Social Sciences", "Medicine & Health", "Business & Finance", "Agriculture", "Education"],
  },
  {
    id: "hec-startup-research",
    name: "HEC Technology & Innovation Grant",
    provider: "Higher Education Commission (HEC)",
    type: "Government",
    level: ["Postgraduate", "PhD"],
    amount: "Up to PKR 5,000,000",
    deadline: "Quarterly",
    description: "Research & development grants for innovative tech projects and startups incubated at HEC-recognized universities.",
    eligibility: ["Enrolled in HEC university", "Research-based project", "Faculty supervisor required"],
    programmes: ["Computer Science & IT", "Engineering", "Natural Sciences"],
  },
  {
    id: "lums-financial-aid",
    name: "LUMS Financial Aid Program",
    provider: "Lahore University of Management Sciences (LUMS)",
    type: "University",
    level: ["Undergraduate", "Postgraduate"],
    amount: "Up to 100% tuition waiver",
    deadline: "With admission application",
    description: "LUMS provides need-blind financial aid to ensure no deserving student is turned away due to financial constraints. Over 40% of LUMS students receive some form of aid.",
    eligibility: ["Admission to LUMS", "Demonstrated financial need", "Strong academic record"],
    universities: ["LUMS Lahore"],
    programmes: ["Business & Finance", "Computer Science & IT", "Engineering", "Law", "Social Sciences", "Natural Sciences"],
    featured: true,
  },
  {
    id: "nust-merit-scholarship",
    name: "NUST Excellence Scholarship",
    provider: "National University of Sciences and Technology (NUST)",
    type: "University",
    level: ["Undergraduate"],
    amount: "Full tuition fee",
    deadline: "With NET admission",
    description: "Awarded to students with the highest scores in the NUST Entry Test (NET). Automatically granted to top-ranked students at admission.",
    eligibility: ["Top 50 rank in NUST NET", "Pakistani national", "Strong FSc/A-level grades"],
    universities: ["NUST Islamabad"],
    programmes: ["Engineering", "Computer Science & IT", "Business & Finance", "Medicine & Health", "Architecture"],
  },
  {
    id: "iba-merit",
    name: "IBA Merit Scholarship",
    provider: "Institute of Business Administration (IBA) Karachi",
    type: "University",
    level: ["Undergraduate", "Postgraduate"],
    amount: "Full tuition + hostel",
    deadline: "With IBA admission",
    description: "IBA Karachi offers merit-based scholarships to the highest-ranked students in its competitive admission test, covering full tuition and accommodation.",
    eligibility: ["Top performers in IBA admission test", "Pakistani national", "Minimum 85% in Intermediate"],
    universities: ["IBA Karachi"],
    programmes: ["Business & Finance", "Computer Science & IT", "Social Sciences", "Economics"],
  },
  {
    id: "aga-khan-education",
    name: "Aga Khan Education Services Scholarship",
    provider: "Aga Khan Foundation Pakistan",
    type: "University",
    level: ["Undergraduate", "Postgraduate"],
    amount: "Partial to full funding",
    deadline: "March (annual)",
    description: "Supports students from disadvantaged communities to access quality higher education. Priority given to Aga Khan University students and underserved regions.",
    eligibility: ["Financial need demonstrated", "Strong academic record", "Community service commitment", "Pakistani national"],
    universities: ["Aga Khan University", "Other recognized universities"],
    programmes: ["Medicine & Health", "Education", "Social Sciences"],
  },
  {
    id: "punjab-endowment-fund",
    name: "Punjab Educational Endowment Fund (PEEF)",
    provider: "Government of Punjab",
    type: "Provincial",
    level: ["Undergraduate", "Postgraduate"],
    amount: "PKR 36,000 – 96,000 per year",
    deadline: "July – August (annual)",
    description: "Punjab government's flagship scholarship programme for talented students from low-income families domiciled in Punjab. One of Pakistan's largest provincial scholarship schemes.",
    eligibility: ["Punjab domicile", "Family income < PKR 35,000/month", "Minimum 60% in last qualification", "Enrolled in recognized Punjab university"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
    featured: true,
  },
  {
    id: "sindh-endowment",
    name: "Sindh Higher Education Commission Scholarship",
    provider: "Sindh Higher Education Commission",
    type: "Provincial",
    level: ["Undergraduate"],
    amount: "PKR 30,000 – 80,000 per year",
    deadline: "October (annual)",
    description: "Sindh government scholarships for meritorious and needy students from Sindh pursuing higher education at recognized universities.",
    eligibility: ["Sindh domicile", "Financial need or merit criteria", "Enrolled in Sindh HEC-recognized university"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
  },
  {
    id: "kp-endowment",
    name: "KP Educational Endowment Fund",
    provider: "Government of Khyber Pakhtunkhwa",
    type: "Provincial",
    level: ["Undergraduate"],
    amount: "Full tuition up to PKR 150,000/year",
    deadline: "September (annual)",
    description: "Khyber Pakhtunkhwa government's scholarship fund to support students from KP pursuing higher education at public and private universities.",
    eligibility: ["KP domicile", "Family income < PKR 30,000/month", "Enrolled in recognized university"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
  },
  {
    id: "balochistan-scholarship",
    name: "Balochistan Scholarship Programme",
    provider: "Government of Balochistan",
    type: "Provincial",
    level: ["Undergraduate", "Postgraduate"],
    amount: "Full tuition + PKR 5,000/month",
    deadline: "August (annual)",
    description: "Special scholarship for students from Balochistan to study at top universities across Pakistan, prioritizing underrepresented districts.",
    eligibility: ["Balochistan domicile", "Admission in top-ranked university outside Balochistan", "Strong academic record"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
  },
  {
    id: "fulbright-pakistan",
    name: "Fulbright Pakistan Scholarship",
    provider: "US-Pakistan Educational Foundation (USEFP) / US Government",
    type: "International",
    level: ["Postgraduate", "PhD"],
    amount: "Full funding (tuition, living, flights, insurance)",
    deadline: "December (annual)",
    description: "The most prestigious US government scholarship for Pakistani students to pursue Master's or PhD at top American universities. Covers all expenses for 2-3 years.",
    eligibility: ["Pakistani national (residing in Pakistan)", "Bachelor's degree with ≥ 3.0 CGPA", "Strong GRE/GMAT score", "2 years work experience preferred", "English proficiency"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities"],
    featured: true,
  },
  {
    id: "chevening-pakistan",
    name: "Chevening Scholarship",
    provider: "UK Foreign Commonwealth & Development Office",
    type: "International",
    level: ["Postgraduate"],
    amount: "Full funding (tuition, living, return flights)",
    deadline: "November (annual)",
    description: "UK government's global scholarship for future leaders. Funds one year Master's at any UK university. Highly competitive and prestigious.",
    eligibility: ["Pakistani national", "Bachelor's degree", "2+ years work experience", "Leadership potential", "Plan to return to Pakistan post-study"],
    programmes: ["Law", "Business & Finance", "Social Sciences", "Education", "Engineering", "Natural Sciences", "Arts & Humanities"],
    featured: true,
  },
  {
    id: "daad-pakistan",
    name: "DAAD Scholarship (Germany)",
    provider: "German Academic Exchange Service (DAAD)",
    type: "International",
    level: ["Postgraduate", "PhD"],
    amount: "€934/month stipend + tuition + insurance",
    deadline: "October – November (varies)",
    description: "German government scholarships for Pakistani students to pursue Master's or PhD at German universities. Germany offers tuition-free education at public universities.",
    eligibility: ["Pakistani national", "Bachelor's with excellent grades", "Relevant academic background", "German or English language skills"],
    programmes: ["Engineering", "Natural Sciences", "Agriculture", "Architecture", "Arts & Humanities", "Social Sciences"],
  },
  {
    id: "commonwealth-pakistan",
    name: "Commonwealth Scholarship (UK)",
    provider: "Commonwealth Scholarship Commission",
    type: "International",
    level: ["Postgraduate", "PhD"],
    amount: "Full funding (tuition, living, airfare)",
    deadline: "October (annual)",
    description: "Commonwealth government-funded scholarships for students from developing Commonwealth countries to study in the UK. Pakistan is an eligible country.",
    eligibility: ["Pakistani national", "Bachelor's degree with upper second class", "Cannot be studying/living in UK", "Commitment to development impact"],
    programmes: ["Social Sciences", "Natural Sciences", "Engineering", "Medicine & Health", "Education", "Agriculture", "Law"],
  },
  {
    id: "chinese-government-scholarship",
    name: "Chinese Government Scholarship (CSC)",
    provider: "Chinese Scholarship Council (CSC) / HEC Pakistan",
    type: "International",
    level: ["Undergraduate", "Postgraduate", "PhD"],
    amount: "Full funding (tuition, accommodation, stipend)",
    deadline: "January – March (annual)",
    description: "Fully-funded scholarships for Pakistani students to study at top Chinese universities under the China-Pakistan Economic Corridor (CPEC) educational initiative.",
    eligibility: ["Pakistani national", "Age < 45 (PhD), < 35 (Masters), < 25 (UG)", "Strong academic record", "Medical fitness certificate"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Natural Sciences", "Architecture"],
  },
  {
    id: "turkish-government-scholarship",
    name: "Türkiye Scholarships",
    provider: "Government of Turkey (YTB)",
    type: "International",
    level: ["Undergraduate", "Postgraduate", "PhD"],
    amount: "Full funding + monthly stipend + Turkish language course",
    deadline: "February (annual)",
    description: "Turkish government's international scholarship programme covering full tuition, accommodation, health insurance, and monthly allowance at top Turkish universities.",
    eligibility: ["Pakistani national", "Age requirements vary by level", "Strong academic record", "Not enrolled in Turkish university"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance", "Medicine & Health", "Agriculture", "Law", "Social Sciences", "Education", "Natural Sciences", "Arts & Humanities", "Islamic Studies", "Architecture"],
  },
  {
    id: "fast-nuces-merit",
    name: "FAST-NUCES Merit Scholarship",
    provider: "FAST National University (NUCES)",
    type: "University",
    level: ["Undergraduate"],
    amount: "25% – 100% tuition waiver",
    deadline: "With admission application",
    description: "FAST-NUCES awards merit scholarships based on entry test scores and Matric/FSc performance. Multiple tiers available depending on academic standing.",
    eligibility: ["High NUCES entry test score", "Strong FSc/A-level grades", "Pakistani national"],
    universities: ["FAST-NUCES Lahore", "FAST-NUCES Islamabad", "FAST-NUCES Karachi", "FAST-NUCES Peshawar"],
    programmes: ["Computer Science & IT", "Engineering", "Business & Finance"],
  },
  {
    id: "giki-scholarship",
    name: "GIKI Need-Based & Merit Scholarship",
    provider: "Ghulam Ishaq Khan Institute (GIKI)",
    type: "University",
    level: ["Undergraduate"],
    amount: "Full or partial tuition waiver",
    deadline: "With GIKI admission",
    description: "GIKI offers both merit and need-based scholarships to ensure top engineering talent from across Pakistan can access its programmes regardless of financial background.",
    eligibility: ["Admission to GIKI", "Strong ECAT / GIKI entry test performance", "Need-based: family income criteria"],
    universities: ["GIKI Topi, KPK"],
    programmes: ["Engineering", "Computer Science & IT", "Natural Sciences"],
  },
  {
    id: "pieas-scholarship",
    name: "PIEAS Free Education Programme",
    provider: "Pakistan Institute of Engineering and Applied Sciences",
    type: "University",
    level: ["Undergraduate"],
    amount: "100% free education (tuition + hostel + stipend)",
    deadline: "With PIEAS NTS entry test",
    description: "PIEAS offers completely free education to all its undergraduate students — one of the only universities in Pakistan to do so. Students receive stipend during studies.",
    eligibility: ["Top performance in PIEAS entry test", "Pakistani national", "Commitment to work at PAEC/PIEAS affiliated organizations post-graduation"],
    universities: ["PIEAS Islamabad"],
    programmes: ["Engineering", "Natural Sciences", "Computer Science & IT"],
    featured: true,
  },
];

const TYPE_COLORS: Record<Scholarship["type"], { bg: string; text: string; border: string }> = {
  Government: { bg: "bg-teal-500/10", text: "text-teal-400", border: "border-teal-500/20" },
  University: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  International: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20" },
  Provincial: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
};

const LEVEL_OPTIONS = ["All Levels", "Undergraduate", "Postgraduate", "PhD"] as const;
const TYPE_OPTIONS = ["All Types", "Government", "University", "International", "Provincial"] as const;

export default function Scholarships() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All Levels");
  const [selectedType, setSelectedType] = useState<string>("All Types");
  const [selected, setSelected] = useState<Scholarship | null>(null);
  const [programmeQuery, setProgrammeQuery] = useState<string>("");
  const [selectedProgramme, setSelectedProgramme] = useState<string>("");

  const activeProgramme = selectedProgramme || programmeQuery.trim();

  const filtered = useMemo(() => {
    return SCHOLARSHIPS.filter((s) => {
      const levelMatch = selectedLevel === "All Levels" || s.level.includes(selectedLevel as any) || s.level.includes("All Levels");
      const typeMatch = selectedType === "All Types" || s.type === selectedType;
      const programmeMatch = !activeProgramme || s.programmes.some(p =>
        p.toLowerCase().includes(activeProgramme.toLowerCase())
      );
      return levelMatch && typeMatch && programmeMatch;
    });
  }, [selectedLevel, selectedType, activeProgramme]);

  const featured = filtered.filter((s) => s.featured);
  const rest = filtered.filter((s) => !s.featured);

  function handleProgrammeChip(prog: string) {
    if (selectedProgramme === prog) { setSelectedProgramme(""); }
    else { setSelectedProgramme(prog); setProgrammeQuery(""); }
  }

  function clearProgramme() { setSelectedProgramme(""); setProgrammeQuery(""); }

  return (
    <div className="min-h-screen text-gray-100">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#070e1a]/90 backdrop-blur-xl border-b border-white/[0.07] h-16 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back</span>
            </button>
          </Link>
          <div className="w-px h-5 bg-white/10 mx-1" />
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-xs">P</div>
          <span className="font-extrabold tracking-tight text-white">PathAI <span className="text-teal-400">360</span></span>
        </div>
        <Link href="/assessment">
          <Button size="sm" className="font-bold bg-teal-500 hover:bg-teal-400 text-black shadow-md shadow-teal-500/20">Start Assessment →</Button>
        </Link>
      </nav>

      {/* Header */}
      <section className="pt-16 pb-12 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-bold tracking-wide">
          <GraduationCap className="w-3.5 h-3.5" />
          Pakistan's Best Scholarships
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white">
          Scholarships for <span className="text-teal-400">Pakistani Students</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
          Explore {SCHOLARSHIPS.length}+ scholarships from HEC, top Pakistani universities, provincial governments, and international bodies — covering undergraduate to PhD.
        </p>

        {/* Stats */}
        <div className="mt-8 flex flex-wrap gap-6">
          {[
            { label: "HEC Scholarships", val: SCHOLARSHIPS.filter(s => s.provider.includes("HEC")).length, color: "text-teal-400" },
            { label: "International Awards", val: SCHOLARSHIPS.filter(s => s.type === "International").length, color: "text-cyan-400" },
            { label: "University Scholarships", val: SCHOLARSHIPS.filter(s => s.type === "University").length, color: "text-purple-400" },
            { label: "Provincial Funds", val: SCHOLARSHIPS.filter(s => s.type === "Provincial").length, color: "text-amber-400" },
          ].map(s => (
            <div key={s.label} className="flex items-center gap-2">
              <span className={`text-2xl font-black ${s.color}`}>{s.val}</span>
              <span className="text-sm text-gray-500 font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Programme Search */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto mb-6">
        <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-2xl p-5 md:p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-bold text-white">Find by Field of Study</span>
            {activeProgramme && (
              <span className="ml-auto flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
                {filtered.length} scholarship{filtered.length !== 1 ? "s" : ""} for "{activeProgramme}"
                <button onClick={clearProgramme} className="hover:text-teal-300 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          {/* Search input */}
          <div className="relative mb-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            <input
              type="text"
              value={programmeQuery}
              onChange={e => { setProgrammeQuery(e.target.value); setSelectedProgramme(""); }}
              placeholder="e.g. Computer Science, Medicine, Law, Agriculture..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-white/[0.07] bg-white/[0.04] text-gray-200 text-sm placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/50 transition-all"
            />
            {programmeQuery && (
              <button onClick={clearProgramme} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Programme chips */}
          <div className="flex flex-wrap gap-2">
            {ALL_PROGRAMMES.map(prog => {
              const matchCount = SCHOLARSHIPS.filter(s => s.programmes.includes(prog)).length;
              const isActive = selectedProgramme === prog;
              return (
                <button
                  key={prog}
                  onClick={() => handleProgrammeChip(prog)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${isActive ? "bg-teal-500 text-black border-teal-500 shadow-sm shadow-teal-500/20" : "bg-white/[0.04] border-white/[0.07] text-gray-400 hover:border-teal-500/40 hover:text-gray-200"}`}
                >
                  {prog}
                  <span className={`text-[10px] font-bold ${isActive ? "text-black/70" : "text-gray-600"}`}>{matchCount}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto mb-10">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Level:</span>
            {LEVEL_OPTIONS.map(l => (
              <button
                key={l}
                onClick={() => setSelectedLevel(l)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${selectedLevel === l ? "bg-teal-500 text-black border-teal-500" : "bg-white/[0.04] border-white/[0.07] text-gray-400 hover:border-teal-500/40 hover:text-gray-200"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Type:</span>
            {TYPE_OPTIONS.map(t => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${selectedType === t ? "bg-teal-500 text-black border-teal-500" : "bg-white/[0.04] border-white/[0.07] text-gray-400 hover:border-teal-500/40 hover:text-gray-200"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          Showing <span className="font-bold text-gray-200">{filtered.length}</span> scholarship{filtered.length !== 1 ? "s" : ""}
          {activeProgramme && <span className="text-teal-400 font-semibold"> for {activeProgramme}</span>}
        </p>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="px-6 md:px-12 max-w-6xl mx-auto mb-10">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-teal-400" /> Featured / Most Popular
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {featured.map(s => (
              <ScholarshipCard key={s.id} s={s} onClick={() => setSelected(s)} featured />
            ))}
          </div>
        </section>
      )}

      {/* Rest */}
      {rest.length > 0 && (
        <section className="px-6 md:px-12 max-w-6xl mx-auto mb-20">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">All Scholarships</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map(s => (
              <ScholarshipCard key={s.id} s={s} onClick={() => setSelected(s)} />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="px-6 md:px-12 max-w-6xl mx-auto mb-20 text-center py-24 text-gray-600">
          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="font-medium">No scholarships match your filter. Try changing the level or type.</p>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div
            className="bg-[#0d1a2a] border border-white/[0.1] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/50"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="p-6 border-b border-white/[0.07] bg-[#0a1520] sticky top-0 z-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${TYPE_COLORS[selected.type].bg}`}>
                    {selected.type === "International" ? <Globe className={`w-6 h-6 ${TYPE_COLORS[selected.type].text}`} /> :
                     selected.type === "University" ? <Building2 className={`w-6 h-6 ${TYPE_COLORS[selected.type].text}`} /> :
                     <GraduationCap className={`w-6 h-6 ${TYPE_COLORS[selected.type].text}`} />}
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-tight leading-tight text-white">{selected.name}</h2>
                    <p className="text-sm text-gray-400 mt-0.5">{selected.provider}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${TYPE_COLORS[selected.type].bg} ${TYPE_COLORS[selected.type].text} ${TYPE_COLORS[selected.type].border}`}>
                        {selected.type}
                      </span>
                      {selected.level.map(l => (
                        <span key={l} className="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-white/5 text-gray-400 border-white/10">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-white transition-colors shrink-0 mt-1 text-xl leading-none">&times;</button>
              </div>
            </div>

            {/* Modal body */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-teal-500/5 border border-teal-500/15 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-400">Amount</span>
                  </div>
                  <p className="text-sm font-bold text-white">{selected.amount}</p>
                </div>
                <div className="p-4 bg-amber-500/5 border border-amber-500/15 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Deadline</span>
                  </div>
                  <p className="text-sm font-bold text-white">{selected.deadline}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">About this Scholarship</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{selected.description}</p>
              </div>

              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">Eligibility Criteria</h3>
                <ul className="space-y-2">
                  {selected.eligibility.map((e, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">{i + 1}</span>
                      <span className="text-gray-300 leading-snug">{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.universities && selected.universities.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">Applicable Universities</h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.universities.map(u => (
                      <span key={u} className="px-3 py-1 bg-white/5 border border-white/[0.07] rounded-full text-xs font-medium text-gray-300">{u}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex gap-3">
                <Link href="/assessment" className="flex-1">
                  <Button className="w-full font-bold bg-teal-500 hover:bg-teal-400 text-black">Check My Eligibility with AI →</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/[0.07] py-8 px-6 md:px-12 bg-[#070e1a]/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-[10px]">P</div>
          <span className="text-sm font-medium text-gray-500">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-500">
          <Link href="/"><span className="hover:text-white cursor-pointer transition-colors">Home</span></Link>
          <Link href="/universities"><span className="hover:text-white cursor-pointer transition-colors">Universities</span></Link>
        </div>
      </footer>
    </div>
  );
}

function ScholarshipCard({ s, onClick, featured }: { s: Scholarship; onClick: () => void; featured?: boolean }) {
  const colors = TYPE_COLORS[s.type];
  return (
    <div
      onClick={onClick}
      className={`bg-[#0d1a2a]/90 backdrop-blur-sm border rounded-2xl p-5 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5 ${featured ? "border-teal-500/30 shadow-sm shadow-teal-500/5" : "border-white/[0.07] hover:border-white/[0.12]"}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${colors.bg} ${colors.text} ${colors.border}`}>{s.type}</span>
            {featured && <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">★ Popular</span>}
          </div>
          <h3 className="font-bold text-sm leading-snug text-white">{s.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{s.provider}</p>
        </div>
      </div>
      <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{s.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold ${colors.text}`}>{s.amount.split(" ")[0] === "Full" ? "Full Funding" : s.amount.length > 30 ? s.amount.substring(0, 30) + "…" : s.amount}</span>
          <span className="text-xs text-gray-600">· {s.deadline}</span>
        </div>
        <ExternalLink className="w-3.5 h-3.5 text-gray-600" />
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {s.level.map(l => (
          <span key={l} className="px-2 py-0.5 bg-white/5 rounded-full text-[10px] font-medium text-gray-500">{l}</span>
        ))}
      </div>
    </div>
  );
}
