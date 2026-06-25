import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, SlidersHorizontal, ChevronDown, X, GitCompareArrows, Check, Plus, Minus } from "lucide-react";

type Province = "Islamabad (ICT)" | "Punjab" | "Sindh" | "KPK" | "Balochistan" | "AJK" | "Gilgit-Baltistan";
type Sector = "Public" | "Private";
type Category =
  | "General"
  | "Engineering & Technology"
  | "Medical & Health Sciences"
  | "Agriculture & Veterinary"
  | "Business & Management"
  | "Computing & IT"
  | "Arts & Design"
  | "Education"
  | "Islamic Studies"
  | "Law";

interface University {
  name: string;
  city: string;
  province: Province;
  established: number;
  sector: Sector;
  category: Category;
}

const UNIVERSITIES: University[] = [
  // ── ISLAMABAD / ICT ──────────────────────────────────────────────
  { name: "Quaid-i-Azam University", city: "Islamabad", province: "Islamabad (ICT)", established: 1967, sector: "Public", category: "General" },
  { name: "International Islamic University Islamabad", city: "Islamabad", province: "Islamabad (ICT)", established: 1980, sector: "Public", category: "Islamic Studies" },
  { name: "National University of Sciences & Technology (NUST)", city: "Islamabad", province: "Islamabad (ICT)", established: 1991, sector: "Public", category: "Engineering & Technology" },
  { name: "Air University", city: "Islamabad", province: "Islamabad (ICT)", established: 2002, sector: "Public", category: "Engineering & Technology" },
  { name: "Allama Iqbal Open University", city: "Islamabad", province: "Islamabad (ICT)", established: 1974, sector: "Public", category: "General" },
  { name: "COMSATS University Islamabad", city: "Islamabad", province: "Islamabad (ICT)", established: 1998, sector: "Public", category: "Computing & IT" },
  { name: "Bahria University", city: "Islamabad", province: "Islamabad (ICT)", established: 2000, sector: "Public", category: "General" },
  { name: "Federal Urdu University of Arts, Science & Technology", city: "Islamabad", province: "Islamabad (ICT)", established: 2002, sector: "Public", category: "General" },
  { name: "Pakistan Institute of Engineering & Applied Sciences (PIEAS)", city: "Islamabad", province: "Islamabad (ICT)", established: 1967, sector: "Public", category: "Engineering & Technology" },
  { name: "National University of Modern Languages (NUML)", city: "Islamabad", province: "Islamabad (ICT)", established: 1969, sector: "Public", category: "General" },
  { name: "Institute of Space Technology (IST)", city: "Islamabad", province: "Islamabad (ICT)", established: 2002, sector: "Public", category: "Engineering & Technology" },
  { name: "National Defence University", city: "Islamabad", province: "Islamabad (ICT)", established: 2007, sector: "Public", category: "General" },
  { name: "Pakistan Institute of Development Economics (PIDE)", city: "Islamabad", province: "Islamabad (ICT)", established: 1957, sector: "Public", category: "Business & Management" },
  { name: "Riphah International University", city: "Islamabad", province: "Islamabad (ICT)", established: 2002, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Capital University of Science & Technology", city: "Islamabad", province: "Islamabad (ICT)", established: 2000, sector: "Private", category: "Computing & IT" },
  { name: "Foundation University Islamabad", city: "Islamabad", province: "Islamabad (ICT)", established: 2002, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Shaheed Zulfikar Ali Bhutto Institute of Science & Technology (SZABIST)", city: "Islamabad", province: "Islamabad (ICT)", established: 1995, sector: "Private", category: "Computing & IT" },
  { name: "Muhammad Ali Jinnah University", city: "Islamabad", province: "Islamabad (ICT)", established: 2000, sector: "Private", category: "Computing & IT" },
  { name: "Hamdard University (Islamabad Campus)", city: "Islamabad", province: "Islamabad (ICT)", established: 1991, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Iqra University (Islamabad Campus)", city: "Islamabad", province: "Islamabad (ICT)", established: 2006, sector: "Private", category: "Business & Management" },
  { name: "Preston University (Islamabad Campus)", city: "Islamabad", province: "Islamabad (ICT)", established: 2004, sector: "Private", category: "General" },
  { name: "Arid Agriculture University Rawalpindi", city: "Rawalpindi", province: "Islamabad (ICT)", established: 1994, sector: "Public", category: "Agriculture & Veterinary" },

  // ── PUNJAB ────────────────────────────────────────────────────────
  { name: "University of the Punjab", city: "Lahore", province: "Punjab", established: 1882, sector: "Public", category: "General" },
  { name: "University of Engineering & Technology (UET) Lahore", city: "Lahore", province: "Punjab", established: 1921, sector: "Public", category: "Engineering & Technology" },
  { name: "Government College University (GCU) Lahore", city: "Lahore", province: "Punjab", established: 1864, sector: "Public", category: "General" },
  { name: "University of Agriculture Faisalabad", city: "Faisalabad", province: "Punjab", established: 1961, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "Bahauddin Zakariya University", city: "Multan", province: "Punjab", established: 1975, sector: "Public", category: "General" },
  { name: "The Islamia University of Bahawalpur", city: "Bahawalpur", province: "Punjab", established: 1925, sector: "Public", category: "General" },
  { name: "University of Sargodha", city: "Sargodha", province: "Punjab", established: 2002, sector: "Public", category: "General" },
  { name: "University of Gujrat", city: "Gujrat", province: "Punjab", established: 2004, sector: "Public", category: "General" },
  { name: "University of Education", city: "Lahore", province: "Punjab", established: 2002, sector: "Public", category: "Education" },
  { name: "University of Health Sciences", city: "Lahore", province: "Punjab", established: 2002, sector: "Public", category: "Medical & Health Sciences" },
  { name: "King Edward Medical University", city: "Lahore", province: "Punjab", established: 1860, sector: "Public", category: "Medical & Health Sciences" },
  { name: "Fatima Jinnah Medical University", city: "Lahore", province: "Punjab", established: 1948, sector: "Public", category: "Medical & Health Sciences" },
  { name: "University of Engineering & Technology Taxila", city: "Taxila", province: "Punjab", established: 1975, sector: "Public", category: "Engineering & Technology" },
  { name: "Muhammad Nawaz Sharif University of Engineering & Technology", city: "Multan", province: "Punjab", established: 2013, sector: "Public", category: "Engineering & Technology" },
  { name: "GC University Faisalabad", city: "Faisalabad", province: "Punjab", established: 2002, sector: "Public", category: "General" },
  { name: "Government College Women University Faisalabad", city: "Faisalabad", province: "Punjab", established: 2013, sector: "Public", category: "General" },
  { name: "Women University Multan", city: "Multan", province: "Punjab", established: 2012, sector: "Public", category: "General" },
  { name: "University of Veterinary & Animal Sciences", city: "Lahore", province: "Punjab", established: 2002, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "Virtual University of Pakistan", city: "Lahore", province: "Punjab", established: 2002, sector: "Public", category: "Computing & IT" },
  { name: "National College of Arts", city: "Lahore", province: "Punjab", established: 1875, sector: "Public", category: "Arts & Design" },
  { name: "University of Okara", city: "Okara", province: "Punjab", established: 2012, sector: "Public", category: "General" },
  { name: "University of Narowal", city: "Narowal", province: "Punjab", established: 2018, sector: "Public", category: "General" },
  { name: "University of Sahiwal", city: "Sahiwal", province: "Punjab", established: 2012, sector: "Public", category: "General" },
  { name: "University of Jhang", city: "Jhang", province: "Punjab", established: 2014, sector: "Public", category: "General" },
  { name: "University of Mianwali", city: "Mianwali", province: "Punjab", established: 2018, sector: "Public", category: "General" },
  { name: "University of Pakpattan", city: "Pakpattan", province: "Punjab", established: 2012, sector: "Public", category: "General" },
  { name: "University of Chakwal", city: "Chakwal", province: "Punjab", established: 2019, sector: "Public", category: "General" },
  { name: "Lahore University of Management Sciences (LUMS)", city: "Lahore", province: "Punjab", established: 1984, sector: "Private", category: "Business & Management" },
  { name: "FAST National University – Lahore", city: "Lahore", province: "Punjab", established: 2000, sector: "Private", category: "Computing & IT" },
  { name: "Lahore School of Economics", city: "Lahore", province: "Punjab", established: 1993, sector: "Private", category: "Business & Management" },
  { name: "Beaconhouse National University", city: "Lahore", province: "Punjab", established: 2003, sector: "Private", category: "Arts & Design" },
  { name: "University of Central Punjab", city: "Lahore", province: "Punjab", established: 1999, sector: "Private", category: "General" },
  { name: "Superior University", city: "Lahore", province: "Punjab", established: 2000, sector: "Private", category: "General" },
  { name: "University of Lahore", city: "Lahore", province: "Punjab", established: 1999, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Minhaj University", city: "Lahore", province: "Punjab", established: 1997, sector: "Private", category: "General" },
  { name: "University of Sialkot", city: "Sialkot", province: "Punjab", established: 2014, sector: "Private", category: "General" },
  { name: "Kinnaird College for Women University", city: "Lahore", province: "Punjab", established: 1913, sector: "Private", category: "General" },
  { name: "Forman Christian College University", city: "Lahore", province: "Punjab", established: 1864, sector: "Private", category: "General" },
  { name: "University of Wah", city: "Wah Cantonment", province: "Punjab", established: 2005, sector: "Private", category: "Engineering & Technology" },
  { name: "COMSATS University – Lahore Campus", city: "Lahore", province: "Punjab", established: 1998, sector: "Public", category: "Computing & IT" },
  { name: "COMSATS University – Vehari Campus", city: "Vehari", province: "Punjab", established: 1998, sector: "Public", category: "Computing & IT" },
  { name: "COMSATS University – Sahiwal Campus", city: "Sahiwal", province: "Punjab", established: 1998, sector: "Public", category: "Computing & IT" },
  { name: "COMSATS University – Attock Campus", city: "Attock", province: "Punjab", established: 1998, sector: "Public", category: "Computing & IT" },
  { name: "Hamdard University (Lahore Campus)", city: "Lahore", province: "Punjab", established: 1991, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Rashid Latif Medical College", city: "Lahore", province: "Punjab", established: 2001, sector: "Private", category: "Medical & Health Sciences" },

  // ── SINDH ─────────────────────────────────────────────────────────
  { name: "University of Karachi", city: "Karachi", province: "Sindh", established: 1951, sector: "Public", category: "General" },
  { name: "University of Sindh", city: "Jamshoro", province: "Sindh", established: 1947, sector: "Public", category: "General" },
  { name: "NED University of Engineering & Technology", city: "Karachi", province: "Sindh", established: 1922, sector: "Public", category: "Engineering & Technology" },
  { name: "Institute of Business Administration (IBA) Karachi", city: "Karachi", province: "Sindh", established: 1955, sector: "Public", category: "Business & Management" },
  { name: "Mehran University of Engineering & Technology", city: "Jamshoro", province: "Sindh", established: 1977, sector: "Public", category: "Engineering & Technology" },
  { name: "Dawood University of Engineering & Technology", city: "Karachi", province: "Sindh", established: 1962, sector: "Public", category: "Engineering & Technology" },
  { name: "Dow University of Health Sciences", city: "Karachi", province: "Sindh", established: 1945, sector: "Public", category: "Medical & Health Sciences" },
  { name: "Liaquat University of Medical & Health Sciences", city: "Jamshoro", province: "Sindh", established: 1951, sector: "Public", category: "Medical & Health Sciences" },
  { name: "Shah Abdul Latif University", city: "Khairpur", province: "Sindh", established: 1987, sector: "Public", category: "General" },
  { name: "Sindh Agriculture University", city: "Tandojam", province: "Sindh", established: 1977, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "Quaid-e-Awam University of Engineering, Science & Technology", city: "Nawabshah", province: "Sindh", established: 1963, sector: "Public", category: "Engineering & Technology" },
  { name: "Shaheed Benazir Bhutto University Shaheed Benazirabad", city: "Shaheed Benazirabad", province: "Sindh", established: 2010, sector: "Public", category: "General" },
  { name: "IBA Sukkur", city: "Sukkur", province: "Sindh", established: 1994, sector: "Public", category: "Business & Management" },
  { name: "Federal Urdu University (Karachi Campus)", city: "Karachi", province: "Sindh", established: 2002, sector: "Public", category: "General" },
  { name: "Benazir Bhutto Shaheed University Lyari", city: "Karachi", province: "Sindh", established: 2012, sector: "Public", category: "General" },
  { name: "Sardar Patel University of Agriculture & Allied Sciences", city: "Naushahro Feroze", province: "Sindh", established: 2019, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "Habib University", city: "Karachi", province: "Sindh", established: 2014, sector: "Private", category: "General" },
  { name: "Aga Khan University", city: "Karachi", province: "Sindh", established: 1983, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Sir Syed University of Engineering & Technology (SSUET)", city: "Karachi", province: "Sindh", established: 1994, sector: "Private", category: "Engineering & Technology" },
  { name: "Hamdard University Karachi", city: "Karachi", province: "Sindh", established: 1991, sector: "Private", category: "Medical & Health Sciences" },
  { name: "SZABIST Karachi", city: "Karachi", province: "Sindh", established: 1995, sector: "Private", category: "Computing & IT" },
  { name: "Baqai Medical University", city: "Karachi", province: "Sindh", established: 1988, sector: "Private", category: "Medical & Health Sciences" },
  { name: "DHA Suffa University", city: "Karachi", province: "Sindh", established: 2012, sector: "Private", category: "Engineering & Technology" },
  { name: "Indus University", city: "Karachi", province: "Sindh", established: 1999, sector: "Private", category: "Engineering & Technology" },
  { name: "CBM – Institute of Business Management", city: "Karachi", province: "Sindh", established: 1995, sector: "Private", category: "Business & Management" },
  { name: "ISRA University", city: "Hyderabad", province: "Sindh", established: 1997, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Iqra University (Karachi Campus)", city: "Karachi", province: "Sindh", established: 2000, sector: "Private", category: "Business & Management" },
  { name: "Ziauddin University", city: "Karachi", province: "Sindh", established: 1996, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Karachi Institute of Economics & Technology", city: "Karachi", province: "Sindh", established: 1990, sector: "Private", category: "Business & Management" },
  { name: "Greenwich University", city: "Karachi", province: "Sindh", established: 2002, sector: "Private", category: "Computing & IT" },

  // ── KPK ───────────────────────────────────────────────────────────
  { name: "University of Engineering & Technology Peshawar", city: "Peshawar", province: "KPK", established: 1980, sector: "Public", category: "Engineering & Technology" },
  { name: "University of Peshawar", city: "Peshawar", province: "KPK", established: 1950, sector: "Public", category: "General" },
  { name: "Agriculture University Peshawar", city: "Peshawar", province: "KPK", established: 1981, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "Islamia College University Peshawar", city: "Peshawar", province: "KPK", established: 1913, sector: "Public", category: "General" },
  { name: "Abdul Wali Khan University Mardan", city: "Mardan", province: "KPK", established: 2009, sector: "Public", category: "General" },
  { name: "Hazara University Mansehra", city: "Mansehra", province: "KPK", established: 2002, sector: "Public", category: "General" },
  { name: "Gomal University", city: "Dera Ismail Khan", province: "KPK", established: 1974, sector: "Public", category: "General" },
  { name: "University of Malakand", city: "Chakdara, Dir", province: "KPK", established: 2001, sector: "Public", category: "General" },
  { name: "Bacha Khan University", city: "Charsadda", province: "KPK", established: 2012, sector: "Public", category: "General" },
  { name: "University of Science & Technology Bannu", city: "Bannu", province: "KPK", established: 2005, sector: "Public", category: "Engineering & Technology" },
  { name: "Khushal Khan Khattak University", city: "Karak", province: "KPK", established: 2013, sector: "Public", category: "General" },
  { name: "Swat University", city: "Swat", province: "KPK", established: 2012, sector: "Public", category: "General" },
  { name: "University of Swabi", city: "Swabi", province: "KPK", established: 2012, sector: "Public", category: "General" },
  { name: "Shaheed Benazir Bhutto University Sheringal", city: "Upper Dir", province: "KPK", established: 2012, sector: "Public", category: "General" },
  { name: "University of Buner", city: "Buner", province: "KPK", established: 2019, sector: "Public", category: "General" },
  { name: "University of Lower Dir", city: "Lower Dir", province: "KPK", established: 2019, sector: "Public", category: "General" },
  { name: "Women University Swabi", city: "Swabi", province: "KPK", established: 2019, sector: "Public", category: "General" },
  { name: "University of Chitral", city: "Chitral", province: "KPK", established: 2019, sector: "Public", category: "General" },
  { name: "Ghulam Ishaq Khan Institute (GIKI)", city: "Topi, Swabi", province: "KPK", established: 1993, sector: "Private", category: "Engineering & Technology" },
  { name: "COMSATS University – Abbottabad Campus", city: "Abbottabad", province: "KPK", established: 2001, sector: "Public", category: "Computing & IT" },
  { name: "Abasyn University Peshawar", city: "Peshawar", province: "KPK", established: 2009, sector: "Private", category: "Computing & IT" },
  { name: "City University of Science & IT Peshawar", city: "Peshawar", province: "KPK", established: 2001, sector: "Private", category: "Computing & IT" },
  { name: "Sarhad University of Science & IT", city: "Peshawar", province: "KPK", established: 2001, sector: "Private", category: "Computing & IT" },
  { name: "Qurtuba University of Science & IT", city: "Dera Ismail Khan", province: "KPK", established: 2001, sector: "Private", category: "Computing & IT" },
  { name: "Khyber Medical University", city: "Peshawar", province: "KPK", established: 2007, sector: "Public", category: "Medical & Health Sciences" },
  { name: "University of Haripur", city: "Haripur", province: "KPK", established: 2012, sector: "Public", category: "General" },

  // ── BALOCHISTAN ───────────────────────────────────────────────────
  { name: "University of Balochistan", city: "Quetta", province: "Balochistan", established: 1970, sector: "Public", category: "General" },
  { name: "Balochistan University of Engineering & Technology (BUET)", city: "Khuzdar", province: "Balochistan", established: 2004, sector: "Public", category: "Engineering & Technology" },
  { name: "Balochistan University of IT, Engineering & Management Sciences (BUITEMS)", city: "Quetta", province: "Balochistan", established: 2002, sector: "Public", category: "Computing & IT" },
  { name: "Sardar Bahadur Khan Women's University", city: "Quetta", province: "Balochistan", established: 2004, sector: "Public", category: "General" },
  { name: "Lasbela University of Agriculture, Water & Marine Sciences", city: "Uthal", province: "Balochistan", established: 2005, sector: "Public", category: "Agriculture & Veterinary" },
  { name: "University of Turbat", city: "Turbat", province: "Balochistan", established: 2012, sector: "Public", category: "General" },
  { name: "University of Loralai", city: "Loralai", province: "Balochistan", established: 2013, sector: "Public", category: "General" },
  { name: "University of Gwadar", city: "Gwadar", province: "Balochistan", established: 2019, sector: "Public", category: "General" },
  { name: "University of Zhob", city: "Zhob", province: "Balochistan", established: 2019, sector: "Public", category: "General" },
  { name: "University of Panjgur", city: "Panjgur", province: "Balochistan", established: 2019, sector: "Public", category: "General" },
  { name: "University of Khuzdar", city: "Khuzdar", province: "Balochistan", established: 2012, sector: "Public", category: "General" },
  { name: "Balochistan Medical College", city: "Quetta", province: "Balochistan", established: 2010, sector: "Private", category: "Medical & Health Sciences" },
  { name: "Jhalawan University Khuzdar", city: "Khuzdar", province: "Balochistan", established: 2019, sector: "Public", category: "General" },

  // ── AJK ───────────────────────────────────────────────────────────
  { name: "University of Azad Jammu & Kashmir", city: "Muzaffarabad", province: "AJK", established: 1980, sector: "Public", category: "General" },
  { name: "Mirpur University of Science & Technology (MUST)", city: "Mirpur", province: "AJK", established: 2008, sector: "Public", category: "Computing & IT" },
  { name: "University of Kotli", city: "Kotli", province: "AJK", established: 2015, sector: "Public", category: "General" },
  { name: "University of Poonch Rawalakot", city: "Rawalakot", province: "AJK", established: 2014, sector: "Public", category: "General" },

  // ── GILGIT-BALTISTAN ─────────────────────────────────────────────
  { name: "Karakorum International University", city: "Gilgit", province: "Gilgit-Baltistan", established: 2002, sector: "Public", category: "General" },
  { name: "University of Gilgit-Baltistan", city: "Gilgit", province: "Gilgit-Baltistan", established: 2015, sector: "Public", category: "General" },
];

const PROVINCES: Province[] = ["Punjab", "Sindh", "KPK", "Balochistan", "Islamabad (ICT)", "AJK", "Gilgit-Baltistan"];

const CATEGORIES: Category[] = [
  "General", "Engineering & Technology", "Medical & Health Sciences",
  "Agriculture & Veterinary", "Business & Management", "Computing & IT",
  "Arts & Design", "Education", "Islamic Studies", "Law",
];

export default function Universities() {
  const [search, setSearch] = useState("");
  const [province, setProvince] = useState<Province | "All">("All");
  const [sector, setSector] = useState<Sector | "All">("All");
  const [category, setCategory] = useState<Category | "All">("All");
  const [showFilters, setShowFilters] = useState(false);
  const [compareList, setCompareList] = useState<University[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const toggleCompare = (u: University) => {
    setCompareList(prev => {
      const exists = prev.find(x => x.name === u.name);
      if (exists) return prev.filter(x => x.name !== u.name);
      if (prev.length >= 3) return prev;
      return [...prev, u];
    });
  };
  const isCompared = (u: University) => compareList.some(x => x.name === u.name);

  const filtered = useMemo(() => {
    return UNIVERSITIES.filter((u) => {
      if (province !== "All" && u.province !== province) return false;
      if (sector !== "All" && u.sector !== sector) return false;
      if (category !== "All" && u.category !== category) return false;
      if (search) {
        const q = search.toLowerCase();
        return u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q);
      }
      return true;
    });
  }, [search, province, sector, category]);

  const provinceCount = (p: Province) => UNIVERSITIES.filter(u => u.province === p).length;
  const activeFilters = [province !== "All", sector !== "All", category !== "All"].filter(Boolean).length;
  const clearAll = () => { setProvince("All"); setSector("All"); setCategory("All"); setSearch(""); };

  return (
    <div className="min-h-screen text-gray-100">
      {/* Top nav */}
      <nav className="sticky top-0 z-50 bg-[#070e1a]/90 backdrop-blur-xl border-b border-white/[0.07] h-14 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          </Link>
          <span className="text-white/10">|</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-[10px]">P</div>
            <span className="font-semibold text-sm tracking-tight text-white">PathAI <span className="text-teal-400">360</span></span>
          </div>
        </div>
        <Link href="/assessment">
          <Button size="sm" className="h-8 px-4 text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-black">Take Assessment</Button>
        </Link>
      </nav>

      {/* Page header */}
      <header className="border-b border-white/[0.07] px-4 md:px-8 py-10 max-w-7xl mx-auto">
        <p className="text-xs font-semibold text-teal-400 tracking-widest uppercase mb-2">HEC Recognised Institutions</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Universities in Pakistan</h1>
        <p className="text-gray-400 text-sm max-w-xl">
          Complete directory of {UNIVERSITIES.length} Higher Education Commission (HEC) recognised universities — public and private — across all provinces and territories.
        </p>
        <div className="mt-6 flex flex-wrap gap-8 text-sm">
          {[
            { label: "Total", value: UNIVERSITIES.length },
            { label: "Public", value: UNIVERSITIES.filter(u => u.sector === "Public").length },
            { label: "Private", value: UNIVERSITIES.filter(u => u.sector === "Private").length },
            { label: "Provinces", value: 7 },
          ].map(s => (
            <div key={s.label}>
              <p className="text-xl font-bold text-white">{s.value.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Search + filter bar */}
      <div className="border-b border-white/[0.07] bg-[#0d1a2a]/50 px-4 md:px-8 py-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search university or city…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-white/[0.07] rounded-lg bg-white/[0.04] text-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500/50 placeholder:text-gray-600 transition-all"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(v => !v)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-lg transition-colors ${showFilters || activeFilters > 0 ? "border-teal-500/50 text-teal-400 bg-teal-500/10" : "border-white/[0.07] text-gray-400 hover:border-white/[0.15] bg-white/[0.03]"}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilters > 0 && (
              <span className="w-5 h-5 rounded-full bg-teal-500 text-black text-[10px] font-bold flex items-center justify-center">{activeFilters}</span>
            )}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
          {activeFilters > 0 && (
            <button onClick={clearAll} className="text-sm text-gray-500 hover:text-gray-300 underline underline-offset-2 whitespace-nowrap">Clear all</button>
          )}
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mt-4 space-y-4 pt-4 border-t border-white/[0.07]">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Province</p>
              <div className="flex flex-wrap gap-2">
                <FilterPill active={province === "All"} onClick={() => setProvince("All")}>All</FilterPill>
                {PROVINCES.map(p => (
                  <FilterPill key={p} active={province === p} onClick={() => setProvince(p)}>{p}</FilterPill>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Sector</p>
              <div className="flex flex-wrap gap-2">
                {(["All", "Public", "Private"] as const).map(s => (
                  <FilterPill key={s} active={sector === s} onClick={() => setSector(s as any)}>{s}</FilterPill>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
                {CATEGORIES.map(c => (
                  <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <p className="text-xs font-semibold text-gray-500 mb-4">
          Showing <span className="text-white font-bold">{filtered.length}</span> of {UNIVERSITIES.length} universities
          {activeFilters > 0 && <span className="text-teal-400"> · filtered</span>}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-600">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="font-medium">No universities match your filters.</p>
            <button onClick={clearAll} className="mt-3 text-teal-400 text-sm underline underline-offset-2">Clear filters</button>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((u, i) => {
                const selected = isCompared(u);
                const disabled = !selected && compareList.length >= 3;
                return (
                  <div key={u.name} className={`border rounded-xl p-4 transition-colors ${selected ? "border-teal-500/40 bg-teal-500/5" : "border-white/[0.07] bg-[#0d1a2a]/60 hover:border-white/[0.12]"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-gray-700 mr-2">{i + 1}</span>
                        <p className={`font-medium text-sm leading-snug ${selected ? "text-teal-300" : "text-gray-100"}`}>{u.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{u.city} · {u.province} · Est. {u.established}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <SectorBadge sector={u.sector} />
                        <button
                          onClick={() => toggleCompare(u)}
                          disabled={disabled}
                          className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all ${
                            selected
                              ? "bg-teal-500 border-teal-500 text-black"
                              : disabled
                              ? "border-white/[0.05] text-gray-700 cursor-not-allowed"
                              : "border-white/10 text-gray-500 hover:border-teal-500/40 hover:text-teal-400"
                          }`}
                        >
                          {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-600 mt-2">{u.category}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Province breakdown */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="border border-white/[0.07] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07] bg-[#0d1a2a]/50">
            <h2 className="text-sm font-semibold text-gray-300">Universities by Province</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 divide-x divide-y divide-white/[0.05]">
            {PROVINCES.map(p => (
              <button
                key={p}
                onClick={() => { setProvince(province === p ? "All" : p); setShowFilters(true); }}
                className={`p-4 text-left transition-colors ${province === p ? "bg-teal-500/10" : "hover:bg-white/[0.03]"}`}
              >
                <p className={`text-xl font-bold ${province === p ? "text-teal-400" : "text-white"}`}>{provinceCount(p)}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-tight">{p}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-white/[0.07] bg-[#0d1a2a]/50">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-14 text-center">
          <p className="text-xs font-semibold text-teal-400 uppercase tracking-widest mb-3">AI-powered matching</p>
          <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">Find your best-fit university</h2>
          <p className="text-gray-400 text-sm mb-6">Take PathAI 360's assessment and get matched to the right university based on your personality, aptitude, and career goals.</p>
          <Link href="/assessment">
            <Button className="bg-teal-500 hover:bg-teal-400 text-black font-semibold px-6">Start Free Assessment →</Button>
          </Link>
        </div>
      </div>

      {/* Sticky comparison bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.07] bg-[#0d1a2a]/95 backdrop-blur-xl shadow-lg px-4 md:px-8 py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 shrink-0">
              <GitCompareArrows className="w-4 h-4 text-teal-400" />
              <span className="text-sm font-semibold text-white">Comparing</span>
              <span className="w-5 h-5 rounded-full bg-teal-500 text-black text-[10px] font-bold flex items-center justify-center">{compareList.length}</span>
              <span className="text-xs text-gray-500">of 3</span>
            </div>
            <div className="flex items-center gap-2 flex-1 flex-wrap">
              {compareList.map(u => (
                <div key={u.name} className="flex items-center gap-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full pl-3 pr-1.5 py-1">
                  <span className="text-xs font-medium text-teal-300 max-w-[160px] truncate">{u.name}</span>
                  <button onClick={() => toggleCompare(u)} className="w-4 h-4 rounded-full bg-teal-500/20 hover:bg-teal-500/40 text-teal-400 flex items-center justify-center transition-colors">
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setCompareList([])} className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-2">Clear</button>
              <Button
                onClick={() => setShowComparison(true)}
                disabled={compareList.length < 2}
                className="h-8 px-4 text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-black disabled:opacity-40"
              >
                Compare {compareList.length < 2 ? `(need ${2 - compareList.length} more)` : "Now →"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison modal */}
      {showComparison && compareList.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 pt-8 overflow-y-auto" onClick={() => setShowComparison(false)}>
          <div className="bg-[#0d1a2a] border border-white/[0.1] rounded-2xl shadow-2xl w-full max-w-5xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-2">
                <GitCompareArrows className="w-5 h-5 text-teal-400" />
                <h2 className="text-base font-bold text-white">University Comparison</h2>
                <span className="text-xs text-gray-500">{compareList.length} universities</span>
              </div>
              <button onClick={() => setShowComparison(false)} className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-gray-500 hover:text-gray-200 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07]">
                    <th className="text-left px-6 py-4 text-[11px] font-semibold text-gray-500 uppercase tracking-wider w-36 bg-white/[0.02]">Field</th>
                    {compareList.map(u => (
                      <th key={u.name} className="px-6 py-4 text-left min-w-[220px]">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-bold text-white text-sm leading-snug">{u.name}</p>
                          <button onClick={() => { toggleCompare(u); if (compareList.length <= 2) setShowComparison(false); }} className="w-5 h-5 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-500 shrink-0 mt-0.5">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "City", render: (u: University) => <span className="text-gray-300">{u.city}</span>, diff: compareList.map(u => u.city) },
                    { label: "Province", render: (u: University) => <span className="text-gray-300">{u.province}</span>, diff: compareList.map(u => u.province) },
                    { label: "Established", render: (u: University) => <span className="font-mono text-gray-300">{u.established}</span>, diff: compareList.map(u => String(u.established)) },
                    { label: "Sector", render: (u: University) => <SectorBadge sector={u.sector} />, diff: compareList.map(u => u.sector) },
                    { label: "Category", render: (u: University) => <span className="text-gray-300">{u.category}</span>, diff: compareList.map(u => u.category) },
                    {
                      label: "Age (years)",
                      render: (u: University) => {
                        const age = 2026 - u.established;
                        const max = Math.max(...compareList.map(x => 2026 - x.established));
                        const pct = Math.round((age / max) * 100);
                        return (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-white/5 rounded-full h-1.5 max-w-[100px]">
                              <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-gray-300 text-xs font-mono">{age} yrs</span>
                          </div>
                        );
                      },
                      diff: null,
                    },
                  ].map((row, ri) => {
                    const allSame = row.diff ? new Set(row.diff).size === 1 : true;
                    return (
                      <tr key={ri} className={`border-b border-white/[0.05] ${ri % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}`}>
                        <td className="px-6 py-4 bg-white/[0.02] text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{row.label}</td>
                        {compareList.map(u => (
                          <td key={u.name} className={`px-6 py-4 ${!allSame && row.diff ? "bg-amber-500/5" : ""}`}>
                            {row.render(u)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {(() => {
              const diffs: string[] = [];
              if (new Set(compareList.map(u => u.sector)).size > 1) diffs.push("sector (Public vs Private)");
              if (new Set(compareList.map(u => u.province)).size > 1) diffs.push("province");
              if (new Set(compareList.map(u => u.category)).size > 1) diffs.push("category / specialisation");
              return diffs.length > 0 ? (
                <div className="px-6 py-4 border-t border-white/[0.07] bg-amber-500/5">
                  <p className="text-xs text-amber-400"><span className="font-semibold">Key differences:</span> These universities differ in {diffs.join(", ")}. Highlighted rows indicate divergence.</p>
                </div>
              ) : (
                <div className="px-6 py-4 border-t border-white/[0.07] bg-teal-500/5">
                  <p className="text-xs text-teal-400"><span className="font-semibold">Very similar:</span> These universities share the same province, sector, and category.</p>
                </div>
              );
            })()}

            <div className="px-6 py-4 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button onClick={() => { setShowComparison(false); setCompareList([]); }} className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-2">Clear & close</button>
              <div className="flex gap-3">
                <button onClick={() => setShowComparison(false)} className="text-sm text-gray-400 hover:text-white font-medium">← Back to list</button>
                <Link href="/assessment">
                  <Button className="h-8 px-4 text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-black">Find my best match →</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t border-white/[0.07] py-6 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 bg-[#070e1a]/50 ${compareList.length > 0 ? "mb-16" : ""}`}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-[9px]">P</div>
          <span className="text-xs text-gray-500">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-5 text-xs text-gray-500">
          <Link href="/"><span className="hover:text-white cursor-pointer transition-colors">Home</span></Link>
          <Link href="/scholarships"><span className="hover:text-white cursor-pointer transition-colors">Scholarships</span></Link>
          <Link href="/assessment"><span className="hover:text-white cursor-pointer transition-colors">Assessment</span></Link>
        </div>
      </footer>
    </div>
  );
}

function SectorBadge({ sector }: { sector: Sector }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${sector === "Public" ? "bg-teal-500/10 text-teal-400" : "bg-white/5 text-gray-400"}`}>
      {sector}
    </span>
  );
}

function FilterPill({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${active ? "bg-teal-500 text-black border-teal-500" : "bg-white/[0.03] border-white/[0.07] text-gray-400 hover:border-teal-500/40 hover:text-gray-200"}`}
    >
      {children}
    </button>
  );
}
