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
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 h-14 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors text-sm">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          </Link>
          <span className="text-slate-200">|</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-[10px]">P</div>
            <span className="font-semibold text-sm tracking-tight text-slate-800">PathAI <span className="text-emerald-600">360</span></span>
          </div>
        </div>
        <Link href="/assessment">
          <Button size="sm" className="h-8 px-4 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700">Take Assessment</Button>
        </Link>
      </nav>

      {/* Page header */}
      <header className="border-b border-slate-100 bg-slate-50/60 px-4 md:px-8 py-10 max-w-7xl mx-auto">
        <p className="text-xs font-semibold text-emerald-600 tracking-widest uppercase mb-2">HEC Recognised Institutions</p>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
          Universities in Pakistan
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Complete directory of {UNIVERSITIES.length} Higher Education Commission (HEC) recognised universities — public and private — across all provinces and territories.
        </p>
        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <Stat label="Total" value={UNIVERSITIES.length} />
          <Stat label="Public" value={UNIVERSITIES.filter(u => u.sector === "Public").length} />
          <Stat label="Private" value={UNIVERSITIES.filter(u => u.sector === "Private").length} />
          <Stat label="Provinces" value={7} />
        </div>
      </header>

      {/* Search + filter bar */}
      <div className="border-b border-slate-200 bg-white px-4 md:px-8 py-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search university or city…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 placeholder:text-slate-400"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(v => !v)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-lg transition-colors ${showFilters || activeFilters > 0 ? "border-emerald-500 text-emerald-700 bg-emerald-50" : "border-slate-200 text-slate-600 hover:border-slate-300 bg-white"}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilters > 0 && (
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">{activeFilters}</span>
            )}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
          {activeFilters > 0 && (
            <button onClick={clearAll} className="text-sm text-slate-500 hover:text-slate-700 underline underline-offset-2 whitespace-nowrap">Clear all</button>
          )}
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="mt-4 space-y-4 pt-4 border-t border-slate-100">
            {/* Province */}
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Province / Territory</p>
              <div className="flex flex-wrap gap-1.5">
                <FilterPill active={province === "All"} onClick={() => setProvince("All")}>All Provinces</FilterPill>
                {PROVINCES.map(p => (
                  <FilterPill key={p} active={province === p} onClick={() => setProvince(p)}>
                    {p} <span className="opacity-50">({provinceCount(p)})</span>
                  </FilterPill>
                ))}
              </div>
            </div>
            {/* Sector + Category */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Sector</p>
                <div className="flex gap-1.5">
                  {(["All", "Public", "Private"] as const).map(s => (
                    <FilterPill key={s} active={sector === s} onClick={() => setSector(s)}>{s === "All" ? "All Sectors" : s}</FilterPill>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Category</p>
                <div className="flex flex-wrap gap-1.5">
                  <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
                  {CATEGORIES.map(c => (
                    <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">{filtered.length}</span> of {UNIVERSITIES.length} universities
            {province !== "All" && <span> in <span className="font-medium text-slate-800">{province}</span></span>}
          </p>
          <p className="text-xs text-slate-400 hidden sm:block">Select up to 3 universities to compare</p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-slate-400 font-medium">No universities match your search. Try adjusting filters.</p>
            <button onClick={clearAll} className="mt-3 text-sm text-emerald-600 hover:underline">Clear all filters</button>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider w-8">#</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">University</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">City</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Province</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Est.</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Sector</th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider text-center w-24">Compare</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((u, i) => {
                    const selected = isCompared(u);
                    const disabled = !selected && compareList.length >= 3;
                    return (
                      <tr key={u.name} className={`transition-colors group ${selected ? "bg-emerald-50/60" : "hover:bg-slate-50/70"}`}>
                        <td className="px-4 py-3 text-slate-300 font-mono text-xs">{i + 1}</td>
                        <td className="px-4 py-3">
                          <span className={`font-medium transition-colors ${selected ? "text-emerald-700" : "text-slate-900 group-hover:text-emerald-700"}`}>{u.name}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-500">{u.city}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs">{u.province}</td>
                        <td className="px-4 py-3 text-slate-400 font-mono text-xs">{u.established}</td>
                        <td className="px-4 py-3"><SectorBadge sector={u.sector} /></td>
                        <td className="px-4 py-3"><span className="text-xs text-slate-500">{u.category}</span></td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => toggleCompare(u)}
                            disabled={disabled}
                            title={disabled ? "Maximum 3 universities" : selected ? "Remove from comparison" : "Add to comparison"}
                            className={`w-7 h-7 rounded-md border flex items-center justify-center mx-auto transition-all ${
                              selected
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : disabled
                                ? "border-slate-100 text-slate-200 cursor-not-allowed"
                                : "border-slate-300 text-slate-400 hover:border-emerald-500 hover:text-emerald-600"
                            }`}
                          >
                            {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-2">
              {filtered.map((u, i) => {
                const selected = isCompared(u);
                const disabled = !selected && compareList.length >= 3;
                return (
                  <div key={u.name} className={`border rounded-xl p-4 transition-colors ${selected ? "border-emerald-300 bg-emerald-50/50" : "border-slate-200 bg-white"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-slate-300 mr-2">{i + 1}</span>
                        <p className={`font-medium text-sm leading-snug ${selected ? "text-emerald-700" : "text-slate-900"}`}>{u.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{u.city} · {u.province} · Est. {u.established}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <SectorBadge sector={u.sector} />
                        <button
                          onClick={() => toggleCompare(u)}
                          disabled={disabled}
                          className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all ${
                            selected
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : disabled
                              ? "border-slate-100 text-slate-200 cursor-not-allowed"
                              : "border-slate-300 text-slate-400"
                          }`}
                        >
                          {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">{u.category}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Province breakdown */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="text-sm font-semibold text-slate-700">Universities by Province</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 divide-x divide-y divide-slate-100">
            {PROVINCES.map(p => (
              <button
                key={p}
                onClick={() => { setProvince(province === p ? "All" : p); setShowFilters(true); }}
                className={`p-4 text-left hover:bg-slate-50 transition-colors ${province === p ? "bg-emerald-50" : ""}`}
              >
                <p className={`text-xl font-bold ${province === p ? "text-emerald-600" : "text-slate-800"}`}>{provinceCount(p)}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-tight">{p}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-slate-100 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-14 text-center">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-3">AI-powered matching</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Find your best-fit university</h2>
          <p className="text-slate-500 text-sm mb-6">Take PathAI 360's 18-minute assessment and get matched to the right university based on your personality, aptitude, and career goals.</p>
          <Link href="/assessment">
            <Button className="bg-emerald-600 hover:bg-emerald-700 font-semibold px-6">Start Free Assessment →</Button>
          </Link>
        </div>
      </div>

      {/* Sticky comparison bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white shadow-lg px-4 md:px-8 py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 shrink-0">
              <GitCompareArrows className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-slate-800">Comparing</span>
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">{compareList.length}</span>
              <span className="text-xs text-slate-400">of 3</span>
            </div>
            <div className="flex items-center gap-2 flex-1 flex-wrap">
              {compareList.map(u => (
                <div key={u.name} className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full pl-3 pr-1.5 py-1">
                  <span className="text-xs font-medium text-emerald-800 max-w-[160px] truncate">{u.name}</span>
                  <button onClick={() => toggleCompare(u)} className="w-4 h-4 rounded-full bg-emerald-200 hover:bg-emerald-300 text-emerald-700 flex items-center justify-center transition-colors">
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setCompareList([])} className="text-xs text-slate-400 hover:text-slate-600 underline underline-offset-2">Clear</button>
              <Button
                onClick={() => setShowComparison(true)}
                disabled={compareList.length < 2}
                className="h-8 px-4 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40"
              >
                Compare {compareList.length < 2 ? `(need ${2 - compareList.length} more)` : "Now →"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison modal */}
      {showComparison && compareList.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center p-4 pt-8 overflow-y-auto" onClick={() => setShowComparison(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl" onClick={e => e.stopPropagation()}>
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <GitCompareArrows className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base font-bold text-slate-900">University Comparison</h2>
                <span className="text-xs text-slate-400">{compareList.length} universities</span>
              </div>
              <button onClick={() => setShowComparison(false)} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Comparison table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-6 py-4 text-[11px] font-semibold text-slate-400 uppercase tracking-wider w-36 bg-slate-50">Field</th>
                    {compareList.map(u => (
                      <th key={u.name} className="px-6 py-4 text-left min-w-[220px]">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-bold text-slate-900 text-sm leading-snug">{u.name}</p>
                          <button onClick={() => { toggleCompare(u); if (compareList.length <= 2) setShowComparison(false); }} className="w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 shrink-0 mt-0.5">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "City",
                      render: (u: University) => <span className="text-slate-700">{u.city}</span>,
                      diff: compareList.map(u => u.city),
                    },
                    {
                      label: "Province",
                      render: (u: University) => <span className="text-slate-700">{u.province}</span>,
                      diff: compareList.map(u => u.province),
                    },
                    {
                      label: "Established",
                      render: (u: University) => <span className="font-mono text-slate-700">{u.established}</span>,
                      diff: compareList.map(u => String(u.established)),
                    },
                    {
                      label: "Sector",
                      render: (u: University) => <SectorBadge sector={u.sector} />,
                      diff: compareList.map(u => u.sector),
                    },
                    {
                      label: "Category",
                      render: (u: University) => <span className="text-slate-700">{u.category}</span>,
                      diff: compareList.map(u => u.category),
                    },
                    {
                      label: "Age (years)",
                      render: (u: University) => {
                        const age = 2026 - u.established;
                        const max = Math.max(...compareList.map(x => 2026 - x.established));
                        const pct = Math.round((age / max) * 100);
                        return (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-slate-100 rounded-full h-1.5 max-w-[100px]">
                              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-slate-700 text-xs font-mono">{age} yrs</span>
                          </div>
                        );
                      },
                      diff: null,
                    },
                  ].map((row, ri) => {
                    const allSame = row.diff ? new Set(row.diff).size === 1 : true;
                    return (
                      <tr key={ri} className={`border-b border-slate-50 ${ri % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}>
                        <td className="px-6 py-4 bg-slate-50 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{row.label}</td>
                        {compareList.map(u => (
                          <td key={u.name} className={`px-6 py-4 ${!allSame && row.diff ? "bg-amber-50/40" : ""}`}>
                            {row.render(u)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Highlighted differences */}
            {(() => {
              const diffs: string[] = [];
              if (new Set(compareList.map(u => u.sector)).size > 1) diffs.push("sector (Public vs Private)");
              if (new Set(compareList.map(u => u.province)).size > 1) diffs.push("province");
              if (new Set(compareList.map(u => u.category)).size > 1) diffs.push("category / specialisation");
              return diffs.length > 0 ? (
                <div className="px-6 py-4 border-t border-slate-100 bg-amber-50/60">
                  <p className="text-xs text-amber-700">
                    <span className="font-semibold">Key differences:</span> These universities differ in {diffs.join(", ")}.
                    Highlighted rows indicate where they diverge.
                  </p>
                </div>
              ) : (
                <div className="px-6 py-4 border-t border-slate-100 bg-emerald-50/60">
                  <p className="text-xs text-emerald-700">
                    <span className="font-semibold">Very similar:</span> These universities share the same province, sector, and category.
                  </p>
                </div>
              );
            })()}

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button onClick={() => { setShowComparison(false); setCompareList([]); }} className="text-xs text-slate-400 hover:text-slate-600 underline underline-offset-2">
                Clear & close
              </button>
              <div className="flex gap-3">
                <button onClick={() => setShowComparison(false)} className="text-sm text-slate-600 hover:text-slate-800 font-medium">
                  ← Back to list
                </button>
                <Link href="/assessment">
                  <Button className="h-8 px-4 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700">
                    Find my best match →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t border-slate-200 py-6 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 ${compareList.length > 0 ? "mb-16" : ""}`}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-[9px]">P</div>
          <span className="text-xs text-slate-400">PathAI 360 © 2026</span>
        </div>
        <div className="flex gap-5 text-xs text-slate-400">
          <Link href="/"><span className="hover:text-slate-700 cursor-pointer">Home</span></Link>
          <Link href="/scholarships"><span className="hover:text-slate-700 cursor-pointer">Scholarships</span></Link>
          <Link href="/assessment"><span className="hover:text-slate-700 cursor-pointer">Assessment</span></Link>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-xl font-bold text-slate-900">{value.toLocaleString()}</p>
      <p className="text-xs text-slate-400 mt-0.5">{label}</p>
    </div>
  );
}

function SectorBadge({ sector }: { sector: Sector }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${sector === "Public" ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-600"}`}>
      {sector}
    </span>
  );
}

function FilterPill({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${active ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"}`}
    >
      {children}
    </button>
  );
}
