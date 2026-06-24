import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Building2, MapPin, GraduationCap, Globe, BookOpen, FlaskConical, Search } from "lucide-react";

interface University {
  name: string;
  shortName?: string;
  province: Province;
  city: string;
  sector: "Public" | "Private";
  founded: number;
  type: string;
  programs: string[];
  ranking?: string;
  notable?: string;
  featured?: boolean;
}

type Province = "Punjab" | "Sindh" | "KPK" | "Balochistan" | "Islamabad (ICT)" | "AJK" | "Gilgit-Baltistan";

const PROVINCES: Province[] = ["Punjab", "Sindh", "KPK", "Balochistan", "Islamabad (ICT)", "AJK", "Gilgit-Baltistan"];

const PROVINCE_COLORS: Record<Province, { bg: string; text: string; border: string; badge: string }> = {
  "Punjab": { bg: "bg-primary/10", text: "text-primary", border: "border-primary/25", badge: "bg-primary" },
  "Sindh": { bg: "bg-cyan-500/10", text: "text-cyan-600", border: "border-cyan-500/25", badge: "bg-cyan-500" },
  "KPK": { bg: "bg-emerald-500/10", text: "text-emerald-600", border: "border-emerald-500/25", badge: "bg-emerald-500" },
  "Balochistan": { bg: "bg-amber-500/10", text: "text-amber-600", border: "border-amber-500/25", badge: "bg-amber-500" },
  "Islamabad (ICT)": { bg: "bg-purple-500/10", text: "text-purple-600", border: "border-purple-500/25", badge: "bg-purple-500" },
  "AJK": { bg: "bg-rose-500/10", text: "text-rose-600", border: "border-rose-500/25", badge: "bg-rose-500" },
  "Gilgit-Baltistan": { bg: "bg-orange-500/10", text: "text-orange-600", border: "border-orange-500/25", badge: "bg-orange-500" },
};

const UNIVERSITIES: University[] = [
  // ── PUNJAB ──────────────────────────────────────────────────
  {
    name: "Lahore University of Management Sciences",
    shortName: "LUMS",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 1984,
    type: "Business, Science, Engineering, Law, Humanities",
    programs: ["MBA", "Computer Science", "Electrical Engineering", "Law", "Economics", "Biology", "Mathematics"],
    ranking: "#1 Private University Pakistan",
    notable: "Pakistan's most prestigious research university; consistently top-ranked nationally",
    featured: true,
  },
  {
    name: "University of Engineering and Technology Lahore",
    shortName: "UET Lahore",
    province: "Punjab", city: "Lahore", sector: "Public", founded: 1921,
    type: "Engineering & Technology",
    programs: ["Civil Engineering", "Mechanical Engineering", "Electrical Engineering", "Computer Engineering", "Architecture"],
    ranking: "Top 3 Engineering Universities Pakistan",
    notable: "Oldest engineering university in Pakistan; leading institution for civil & mechanical engineering",
    featured: true,
  },
  {
    name: "Government College University Lahore",
    shortName: "GCU Lahore",
    province: "Punjab", city: "Lahore", sector: "Public", founded: 1864,
    type: "Arts, Science, Commerce, Law",
    programs: ["Physics", "Chemistry", "Mathematics", "English Literature", "History", "Economics", "Law"],
    ranking: "Top Public University Punjab",
    notable: "One of Pakistan's oldest and most storied universities; strong in pure sciences",
    featured: true,
  },
  {
    name: "University of the Punjab",
    shortName: "PU",
    province: "Punjab", city: "Lahore", sector: "Public", founded: 1882,
    type: "Comprehensive Multi-Faculty",
    programs: ["Law", "Commerce", "IT", "Social Sciences", "Natural Sciences", "Mass Communication", "Pharmacy"],
    ranking: "Largest university in Pakistan by enrollment",
    notable: "Pakistan's largest public university; over 40,000+ students",
  },
  {
    name: "Lahore School of Economics",
    shortName: "LSE",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 1993,
    type: "Economics, Business, Social Sciences",
    programs: ["Economics", "Business Administration", "Mathematics", "Computer Science", "Social Sciences"],
    notable: "Renowned for Economics and Business; produces top economists and bankers",
  },
  {
    name: "COMSATS University Islamabad – Lahore Campus",
    shortName: "COMSATS Lahore",
    province: "Punjab", city: "Lahore", sector: "Public", founded: 2000,
    type: "Science, Technology, Engineering",
    programs: ["Computer Science", "Software Engineering", "Electrical Engineering", "Biosciences", "Business"],
  },
  {
    name: "University of Agriculture Faisalabad",
    shortName: "UAF",
    province: "Punjab", city: "Faisalabad", sector: "Public", founded: 1961,
    type: "Agricultural Sciences",
    programs: ["Agriculture", "Food Technology", "Veterinary Science", "Agricultural Engineering", "Plant Breeding"],
    ranking: "Ranked among top agricultural universities in Asia",
    notable: "Pakistan's premier agricultural university; globally recognized for food & crop science",
    featured: true,
  },
  {
    name: "Beaconhouse National University",
    shortName: "BNU",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 2003,
    type: "Arts, Design, Social Sciences, Sciences",
    programs: ["Fine Arts", "Architecture", "Film & TV", "Psychology", "Political Science", "Computer Science"],
    notable: "Pakistan's leading arts and design university; UX research hub",
  },
  {
    name: "University of Central Punjab",
    shortName: "UCP",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 1999,
    type: "Business, IT, Engineering, Law, Sciences",
    programs: ["Business Administration", "Computer Science", "Civil Engineering", "Law", "Pharmacy", "Media Studies"],
  },
  {
    name: "PMAS Arid Agriculture University",
    shortName: "UAAR",
    province: "Punjab", city: "Rawalpindi", sector: "Public", founded: 1994,
    type: "Agriculture, Sciences, Engineering",
    programs: ["Agronomy", "Forestry", "Veterinary Sciences", "Computer Science", "Environmental Sciences"],
  },
  {
    name: "University of Sargodha",
    shortName: "UoS",
    province: "Punjab", city: "Sargodha", sector: "Public", founded: 2002,
    type: "Multi-Faculty",
    programs: ["Education", "Sciences", "Commerce", "IT", "Law", "Mass Communication"],
  },
  {
    name: "University of Gujrat",
    shortName: "UoG",
    province: "Punjab", city: "Gujrat", sector: "Public", founded: 2004,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Economics", "English", "Mathematics", "Biology", "Commerce"],
  },
  {
    name: "The Islamia University of Bahawalpur",
    shortName: "IUB",
    province: "Punjab", city: "Bahawalpur", sector: "Public", founded: 1925,
    type: "Multi-Faculty",
    programs: ["Islamic Studies", "Sciences", "Arts", "Commerce", "Engineering", "Agriculture"],
  },
  {
    name: "Bahauddin Zakariya University",
    shortName: "BZU",
    province: "Punjab", city: "Multan", sector: "Public", founded: 1975,
    type: "Multi-Faculty",
    programs: ["English", "Computer Science", "Business", "Law", "Sciences", "Engineering Technology"],
  },
  {
    name: "FAST National University – Lahore",
    shortName: "FAST-NUCES Lahore",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 2000,
    type: "Computer Science, Engineering",
    programs: ["Computer Science", "Software Engineering", "Electrical Engineering", "Civil Engineering", "Business"],
    notable: "Pakistan's top Computer Science university; strong IT industry links",
    featured: true,
  },
  {
    name: "Superior University",
    shortName: "Superior",
    province: "Punjab", city: "Lahore", sector: "Private", founded: 2000,
    type: "Business, Engineering, IT, Sciences",
    programs: ["Business Administration", "Computer Science", "Engineering", "Social Sciences", "Education"],
  },
  {
    name: "University of Education",
    province: "Punjab", city: "Lahore", sector: "Public", founded: 2002,
    type: "Education, Teacher Training",
    programs: ["Education", "English", "Mathematics", "Computer Science", "Science Education"],
  },
  {
    name: "Government College Women University Faisalabad",
    shortName: "GCWUF",
    province: "Punjab", city: "Faisalabad", sector: "Public", founded: 2013,
    type: "Multi-Faculty (Women's)",
    programs: ["Home Economics", "Sciences", "Social Sciences", "Arts", "Business"],
  },

  // ── SINDH ───────────────────────────────────────────────────
  {
    name: "Institute of Business Administration Karachi",
    shortName: "IBA Karachi",
    province: "Sindh", city: "Karachi", sector: "Public", founded: 1955,
    type: "Business, Economics, Computer Science",
    programs: ["MBA", "BBA", "Computer Science", "Economics", "Accounting & Finance", "Social Sciences"],
    ranking: "#1 Business School Pakistan",
    notable: "Pakistan's oldest and most prestigious business school; produces top bankers, CEOs, and economists",
    featured: true,
  },
  {
    name: "NED University of Engineering & Technology",
    shortName: "NED University",
    province: "Sindh", city: "Karachi", sector: "Public", founded: 1922,
    type: "Engineering & Technology",
    programs: ["Civil Engineering", "Electrical Engineering", "Computer Systems", "Industrial Engineering", "Architecture"],
    ranking: "Top Engineering University Sindh",
    notable: "Pakistan's second-oldest engineering university; key institution for Karachi's engineering talent",
    featured: true,
  },
  {
    name: "University of Karachi",
    shortName: "UoK",
    province: "Sindh", city: "Karachi", sector: "Public", founded: 1951,
    type: "Multi-Faculty",
    programs: ["Pharmacy", "Law", "Economics", "Political Science", "Biochemistry", "Journalism", "Commerce"],
    notable: "Pakistan's largest university by enrollment; strong in Pharmacy and Law",
  },
  {
    name: "Habib University",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 2014,
    type: "Liberal Arts, Sciences, Engineering",
    programs: ["Computer Science", "Electrical Engineering", "Social Development & Policy", "Arts & Humanities", "Mathematics"],
    notable: "Pakistan's only liberal arts & sciences university; acclaimed for interdisciplinary approach",
    featured: true,
  },
  {
    name: "Aga Khan University",
    shortName: "AKU",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 1983,
    type: "Medical, Nursing, Education",
    programs: ["MBBS", "Nursing", "Education", "Graduate Medical Sciences", "Clinical Psychology"],
    ranking: "Top Medical University Pakistan",
    notable: "Pakistan's leading medical and nursing institution; world-class hospital network",
    featured: true,
  },
  {
    name: "Sir Syed University of Engineering & Technology",
    shortName: "SSUET",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 1994,
    type: "Engineering & Technology",
    programs: ["Computer Engineering", "Electrical Engineering", "Civil Engineering", "Biomedical Engineering", "CS"],
  },
  {
    name: "Mehran University of Engineering and Technology",
    shortName: "MUET",
    province: "Sindh", city: "Jamshoro", sector: "Public", founded: 1977,
    type: "Engineering & Technology",
    programs: ["Civil Engineering", "Electrical Engineering", "Mechanical Engineering", "Computer Systems", "Agriculture Engineering"],
    notable: "Premier engineering university of interior Sindh",
    featured: true,
  },
  {
    name: "IBA Sukkur",
    province: "Sindh", city: "Sukkur", sector: "Public", founded: 1994,
    type: "Business, IT, Sciences",
    programs: ["Computer Science", "Business Administration", "Mathematics", "Environmental Sciences"],
    notable: "Quality business education for interior Sindh students at affordable cost",
  },
  {
    name: "University of Sindh",
    shortName: "University of Sindh",
    province: "Sindh", city: "Jamshoro", sector: "Public", founded: 1947,
    type: "Multi-Faculty",
    programs: ["Sindhi Literature", "Law", "Commerce", "Economics", "Sciences", "Social Sciences"],
  },
  {
    name: "Dawood University of Engineering and Technology",
    shortName: "DUET",
    province: "Sindh", city: "Karachi", sector: "Public", founded: 1962,
    type: "Engineering & Technology",
    programs: ["Computer Science", "Electrical Technology", "Textile Engineering", "Industrial Engineering", "Metallurgy"],
  },
  {
    name: "SZABIST",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 1995,
    type: "Business, Media, Computing, Engineering",
    programs: ["MBA", "Computer Science", "Media Sciences", "Social Sciences", "Electrical Engineering"],
  },
  {
    name: "DHA Suffa University",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 2012,
    type: "Engineering, Business, Computing",
    programs: ["Electrical Engineering", "Computer Science", "Business Administration", "Mechanical Engineering"],
  },
  {
    name: "CBM – College of Business Management",
    shortName: "CBM",
    province: "Sindh", city: "Karachi", sector: "Private", founded: 1995,
    type: "Business",
    programs: ["BBA", "MBA", "Accounting & Finance", "Marketing", "Human Resource Management"],
  },

  // ── KPK ─────────────────────────────────────────────────────
  {
    name: "University of Engineering and Technology Peshawar",
    shortName: "UET Peshawar",
    province: "KPK", city: "Peshawar", sector: "Public", founded: 1980,
    type: "Engineering & Technology",
    programs: ["Civil Engineering", "Electrical Engineering", "Mechanical Engineering", "Computer Systems", "Mining Engineering"],
    notable: "Premier engineering university of Khyber Pakhtunkhwa",
    featured: true,
  },
  {
    name: "University of Peshawar",
    shortName: "UoP",
    province: "KPK", city: "Peshawar", sector: "Public", founded: 1950,
    type: "Multi-Faculty",
    programs: ["Psychology", "Chemistry", "Physics", "Political Science", "Economics", "Journalism", "Law"],
  },
  {
    name: "Ghulam Ishaq Khan Institute",
    shortName: "GIKI",
    province: "KPK", city: "Topi (Swabi)", sector: "Private", founded: 1993,
    type: "Engineering & Technology",
    programs: ["Mechanical Engineering", "Electrical Engineering", "Computer Science", "Engineering Sciences", "Materials Engineering"],
    ranking: "Top 5 Engineering Universities Pakistan",
    notable: "Pakistan's most selective engineering university; residential campus; exceptional graduate outcomes",
    featured: true,
  },
  {
    name: "COMSATS University – Abbottabad Campus",
    shortName: "COMSATS Abbottabad",
    province: "KPK", city: "Abbottabad", sector: "Public", founded: 2001,
    type: "Science, Technology, Engineering",
    programs: ["Computer Science", "Civil Engineering", "Biosciences", "Electrical Engineering", "Management Sciences"],
  },
  {
    name: "Abdul Wali Khan University Mardan",
    shortName: "AWKUM",
    province: "KPK", city: "Mardan", sector: "Public", founded: 2009,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Business Administration", "Law", "Social Sciences", "Sciences"],
  },
  {
    name: "Khushal Khan Khattak University",
    shortName: "KKKUK",
    province: "KPK", city: "Karak", sector: "Public", founded: 2013,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Chemistry", "Physics", "Mathematics", "Management Sciences"],
  },
  {
    name: "University of Malakand",
    shortName: "UoM",
    province: "KPK", city: "Dir (Lower)", sector: "Public", founded: 2001,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Commerce", "Biotechnology", "Education", "Mathematics"],
  },
  {
    name: "Bacha Khan University",
    province: "KPK", city: "Charsadda", sector: "Public", founded: 2012,
    type: "Science, Arts, Commerce",
    programs: ["Chemistry", "Physics", "Botany", "English", "Economics", "Computer Science"],
  },
  {
    name: "Gomal University",
    province: "KPK", city: "Dera Ismail Khan", sector: "Public", founded: 1974,
    type: "Multi-Faculty",
    programs: ["Pharmacy", "Medical Technology", "Law", "Business", "Sciences"],
  },
  {
    name: "University of Science and Technology Bannu",
    shortName: "USTB",
    province: "KPK", city: "Bannu", sector: "Public", founded: 2005,
    type: "Science & Technology",
    programs: ["Computer Science", "Chemistry", "Physics", "Mathematics", "Mining Engineering"],
  },
  {
    name: "Hazara University",
    province: "KPK", city: "Mansehra", sector: "Public", founded: 2002,
    type: "Multi-Faculty",
    programs: ["Botany", "Zoology", "Chemistry", "Computer Science", "Commerce", "Tourism"],
  },

  // ── BALOCHISTAN ─────────────────────────────────────────────
  {
    name: "University of Balochistan",
    shortName: "UoB",
    province: "Balochistan", city: "Quetta", sector: "Public", founded: 1970,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Law", "Economics", "Geology", "Commerce", "Education", "Social Sciences"],
    notable: "Largest and oldest university in Balochistan",
    featured: true,
  },
  {
    name: "Balochistan University of Engineering and Technology",
    shortName: "BUET Khuzdar",
    province: "Balochistan", city: "Khuzdar", sector: "Public", founded: 2004,
    type: "Engineering & Technology",
    programs: ["Civil Engineering", "Mechanical Engineering", "Electrical Engineering", "Mining Engineering", "Computer Systems"],
    notable: "Primary engineering university serving Balochistan",
    featured: true,
  },
  {
    name: "Sardar Bahadur Khan Women's University",
    shortName: "SBKWU",
    province: "Balochistan", city: "Quetta", sector: "Public", founded: 2004,
    type: "Multi-Faculty (Women's)",
    programs: ["Education", "Social Sciences", "Computer Science", "Home Economics", "Chemistry", "Business"],
  },
  {
    name: "Lasbela University of Agriculture, Water & Marine Sciences",
    shortName: "LUAWMS",
    province: "Balochistan", city: "Uthal", sector: "Public", founded: 2005,
    type: "Agriculture, Marine Sciences",
    programs: ["Agriculture", "Marine Sciences", "Fisheries", "Computer Science", "Environmental Sciences"],
  },
  {
    name: "University of Turbat",
    province: "Balochistan", city: "Turbat", sector: "Public", founded: 2012,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Education", "Chemistry", "Mathematics", "Social Sciences"],
  },
  {
    name: "University of Loralai",
    province: "Balochistan", city: "Loralai", sector: "Public", founded: 2012,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Economics", "Mathematics", "English", "Pakistan Studies"],
  },
  {
    name: "Balochistan University of Information Technology, Engineering & Management Sciences",
    shortName: "BUITEMS",
    province: "Balochistan", city: "Quetta", sector: "Public", founded: 2002,
    type: "IT, Engineering, Business",
    programs: ["Computer Science", "Software Engineering", "Business Administration", "Civil Engineering", "Mining Engineering"],
    featured: true,
  },

  // ── ISLAMABAD (ICT) ─────────────────────────────────────────
  {
    name: "National University of Sciences and Technology",
    shortName: "NUST",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1991,
    type: "Engineering, Science, Business, Medicine",
    programs: ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Business", "Biomedical Engineering", "MBBS", "Architecture"],
    ranking: "#1 Public University Pakistan | Top 500 Globally (QS)",
    notable: "Pakistan's highest-ranked public university; world-class research; NUST is a benchmark for STEM",
    featured: true,
  },
  {
    name: "COMSATS University Islamabad",
    shortName: "COMSATS Islamabad",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1998,
    type: "Science, Technology, Engineering, Management",
    programs: ["Computer Science", "Software Engineering", "Electrical Engineering", "Biosciences", "Business", "Mathematics"],
    notable: "One of Pakistan's largest multi-campus universities",
    featured: true,
  },
  {
    name: "Quaid-i-Azam University",
    shortName: "QAU",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1967,
    type: "Natural Sciences, Social Sciences, Management",
    programs: ["Physics", "Chemistry", "Mathematics", "Biochemistry", "Economics", "International Relations", "Psychology"],
    ranking: "Top Research University Pakistan",
    notable: "Pakistan's leading research-focused institution in natural & social sciences",
    featured: true,
  },
  {
    name: "Pakistan Institute of Engineering and Applied Sciences",
    shortName: "PIEAS",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1967,
    type: "Nuclear, Engineering, Applied Sciences",
    programs: ["Nuclear Engineering", "Electrical Engineering", "Mechanical Engineering", "Computer Science", "Physics", "Chemical Engineering"],
    ranking: "Top 5 Engineering Pakistan",
    notable: "100% free education; only admits top 250 students nationally; associated with PAEC",
    featured: true,
  },
  {
    name: "International Islamic University Islamabad",
    shortName: "IIUI",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1980,
    type: "Islamic Studies, Law, Social Sciences, Engineering",
    programs: ["Islamic Studies", "Shariah & Law", "Economics", "Computer Science", "Engineering", "Education"],
    notable: "Pakistan's largest Islamic university; strong Islamic finance and law programmes",
  },
  {
    name: "Air University",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 2002,
    type: "Engineering, Business, Cybersecurity",
    programs: ["Avionics Engineering", "Electrical Engineering", "Cybersecurity", "Business Administration", "Computer Science"],
    notable: "Pakistan Air Force-affiliated; top cybersecurity and aerospace engineering",
    featured: true,
  },
  {
    name: "Bahria University Islamabad",
    shortName: "Bahria University",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 2000,
    type: "Engineering, Business, Computing, Earth Sciences",
    programs: ["Computer Science", "Electrical Engineering", "Earth Sciences", "Business Administration", "Marine Sciences"],
    notable: "Pakistan Navy-affiliated; known for earth sciences and marine programmes",
  },
  {
    name: "National University of Modern Languages",
    shortName: "NUML",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 1969,
    type: "Languages, Business, IT, Social Sciences",
    programs: ["English", "Chinese", "Arabic", "Persian", "Business Administration", "Computer Science", "Mass Communication"],
  },
  {
    name: "Institute of Space Technology",
    shortName: "IST",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Public", founded: 2002,
    type: "Space, Aerospace, Engineering",
    programs: ["Aerospace Engineering", "Avionics", "Remote Sensing & GIS", "Electrical Engineering", "Computer Science"],
    notable: "Pakistan's only dedicated space technology university; affiliated with SUPARCO",
    featured: true,
  },
  {
    name: "Riphah International University",
    province: "Islamabad (ICT)", city: "Islamabad", sector: "Private", founded: 2002,
    type: "Medical, Pharmacy, Business, Engineering",
    programs: ["MBBS", "Pharmacy", "Physiotherapy", "Business Administration", "Computer Science", "Electrical Engineering"],
  },

  // ── AJK ─────────────────────────────────────────────────────
  {
    name: "University of Azad Jammu & Kashmir",
    shortName: "UAJK",
    province: "AJK", city: "Muzaffarabad", sector: "Public", founded: 1980,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Education", "Social Sciences", "Sciences", "Commerce", "Law"],
    notable: "Main university serving Azad Kashmir; multiple sub-campuses",
    featured: true,
  },
  {
    name: "Mirpur University of Science and Technology",
    shortName: "MUST",
    province: "AJK", city: "Mirpur", sector: "Public", founded: 2008,
    type: "Science & Technology",
    programs: ["Computer Science", "Electrical Engineering", "Civil Engineering", "Business Administration", "Mathematics"],
  },

  // ── GILGIT-BALTISTAN ────────────────────────────────────────
  {
    name: "University of Gilgit-Baltistan",
    shortName: "UGB",
    province: "Gilgit-Baltistan", city: "Gilgit", sector: "Public", founded: 2015,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Education", "Chemistry", "Physics", "Management Sciences", "Disaster Management"],
    notable: "Main university serving Gilgit-Baltistan region",
    featured: true,
  },
  {
    name: "Karakorum International University",
    shortName: "KIU",
    province: "Gilgit-Baltistan", city: "Gilgit", sector: "Public", founded: 2002,
    type: "Multi-Faculty",
    programs: ["Computer Science", "Business Administration", "Social Sciences", "Sciences", "Tourism", "Environmental Sciences"],
    featured: true,
  },
];

const SECTOR_OPTIONS = ["All", "Public", "Private"] as const;

export default function Universities() {
  const [selectedProvince, setSelectedProvince] = useState<Province | "All">("All");
  const [selectedSector, setSelectedSector] = useState<"All" | "Public" | "Private">("All");
  const [search, setSearch] = useState("");

  const filtered = UNIVERSITIES.filter((u) => {
    const provinceMatch = selectedProvince === "All" || u.province === selectedProvince;
    const sectorMatch = selectedSector === "All" || u.sector === selectedSector;
    const searchMatch = search === "" ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      (u.shortName?.toLowerCase().includes(search.toLowerCase())) ||
      u.city.toLowerCase().includes(search.toLowerCase());
    return provinceMatch && sectorMatch && searchMatch;
  });

  const featured = filtered.filter(u => u.featured);
  const rest = filtered.filter(u => !u.featured);

  const countByProvince = (p: Province) => UNIVERSITIES.filter(u => u.province === p).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border h-16 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back</span>
            </button>
          </Link>
          <div className="w-px h-5 bg-border mx-1" />
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-xs">P</div>
          <span className="font-extrabold tracking-tight">PathAI <span className="text-primary">360</span></span>
        </div>
        <Link href="/assessment">
          <Button size="sm" className="font-bold shadow-md shadow-primary/20">Start Assessment →</Button>
        </Link>
      </nav>

      {/* Header */}
      <section className="pt-16 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20 text-xs font-bold tracking-wide">
          <Building2 className="w-3.5 h-3.5" />
          HEC Recognized Universities
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
          Universities Across <span className="text-primary">Pakistan</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          All {UNIVERSITIES.length}+ HEC-recognized universities across all provinces and territories of Pakistan. Filter by province to find the right institution for you.
        </p>

        {/* Province stat pills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {PROVINCES.map(p => {
            const c = PROVINCE_COLORS[p];
            return (
              <div key={p} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${c.bg} ${c.border}`}>
                <span className={`w-2 h-2 rounded-full ${c.badge}`} />
                <span className={`text-xs font-bold ${c.text}`}>{p}</span>
                <span className={`text-xs font-medium ${c.text} opacity-70`}>{countByProvince(p)}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Province Filter */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-6">
        <div className="p-5 bg-card border border-border rounded-2xl space-y-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-1.5">
              <MapPin className="w-3 h-3" /> Filter by Province / Territory
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedProvince("All")}
                className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${selectedProvince === "All" ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20" : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
              >
                All Provinces
              </button>
              {PROVINCES.map(p => {
                const c = PROVINCE_COLORS[p];
                const active = selectedProvince === p;
                return (
                  <button
                    key={p}
                    onClick={() => setSelectedProvince(p)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${active ? `${c.bg} ${c.text} ${c.border} shadow-sm` : "bg-background border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"}`}
                  >
                    {p}
                    <span className="ml-1.5 opacity-60 text-xs">({countByProvince(p)})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search university or city…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
              />
            </div>
            {/* Sector filter */}
            <div className="flex gap-2">
              {SECTOR_OPTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSector(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${selectedSector === s ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:text-foreground"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Showing <span className="font-bold text-foreground">{filtered.length}</span> of {UNIVERSITIES.length} universities
          {selectedProvince !== "All" && <span> in <span className="font-bold text-foreground">{selectedProvince}</span></span>}
        </p>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-10">
          <h2 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-primary" /> Featured / Top Ranked
          </h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {featured.map(u => (
              <UniversityCard key={u.name} u={u} featured />
            ))}
          </div>
        </section>
      )}

      {/* Rest */}
      {rest.length > 0 && (
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
          {featured.length > 0 && (
            <h2 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">All Universities</h2>
          )}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {rest.map(u => (
              <UniversityCard key={u.name} u={u} />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-20 text-center py-24 text-muted-foreground">
          <Building2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="font-medium">No universities found. Try adjusting your filters or search.</p>
        </div>
      )}

      {/* CTA */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto mb-16">
        <div className="bg-gradient-to-br from-primary/5 to-cyan-500/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-black tracking-tight mb-3">Find Your Best-Fit University with AI</h2>
          <p className="text-muted-foreground mb-6">Take PathAI 360's assessment and get matched to the right universities based on your personality, aptitude, and career goals.</p>
          <Link href="/assessment">
            <Button size="lg" className="font-bold shadow-lg shadow-primary/20">Start Free Assessment →</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 md:px-12 bg-muted/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-[10px]">P</div>
          <span className="text-sm font-medium text-muted-foreground">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/"><span className="hover:text-foreground cursor-pointer">Home</span></Link>
          <Link href="/scholarships"><span className="hover:text-foreground cursor-pointer">Scholarships</span></Link>
        </div>
      </footer>
    </div>
  );
}

function UniversityCard({ u, featured }: { u: University; featured?: boolean }) {
  const c = PROVINCE_COLORS[u.province];
  return (
    <div className={`bg-card border rounded-2xl p-5 flex flex-col transition-all hover:shadow-md hover:-translate-y-0.5 ${featured ? "border-primary/25 shadow-sm shadow-primary/5" : "border-border"}`}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${c.bg} ${c.text} ${c.border}`}>{u.province}</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${u.sector === "Public" ? "bg-primary/10 text-primary border-primary/20" : "bg-purple-500/10 text-purple-600 border-purple-500/20"}`}>{u.sector}</span>
            {featured && <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20">★ Top Ranked</span>}
          </div>
          <h3 className="font-bold text-sm leading-snug">{u.shortName || u.name}</h3>
          {u.shortName && <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{u.name}</p>}
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-2">
        <MapPin className="w-3 h-3 text-muted-foreground shrink-0" />
        <span className="text-xs text-muted-foreground">{u.city} · Est. {u.founded}</span>
      </div>

      {u.ranking && (
        <div className="mb-2 px-2.5 py-1 bg-amber-500/8 border border-amber-500/20 rounded-lg">
          <p className="text-[11px] font-bold text-amber-600">{u.ranking}</p>
        </div>
      )}

      {u.notable && (
        <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{u.notable}</p>
      )}

      <div className="mt-auto">
        <div className="flex items-center gap-1 mb-2">
          <BookOpen className="w-3 h-3 text-muted-foreground" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Key Programs</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {u.programs.slice(0, 4).map(p => (
            <span key={p} className="px-2 py-0.5 bg-muted/60 rounded-full text-[10px] font-medium text-muted-foreground">{p}</span>
          ))}
          {u.programs.length > 4 && (
            <span className="px-2 py-0.5 bg-muted/60 rounded-full text-[10px] font-medium text-muted-foreground">+{u.programs.length - 4} more</span>
          )}
        </div>
      </div>
    </div>
  );
}
