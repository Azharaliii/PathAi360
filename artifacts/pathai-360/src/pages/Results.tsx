import { useParams, Link } from "wouter";
import { useGetAssessmentResult } from "@workspace/api-client-react";
import { getGetAssessmentResultQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import {
  Loader2, ArrowLeft, Download, Share, GraduationCap,
  TrendingUp, ShieldCheck, Star, BookOpen, Building2,
  Lightbulb, Zap, Users, Brain, Rocket, Award,
} from "lucide-react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, PolarRadiusAxis,
} from "recharts";

const MBTI_INFO: Record<string, {
  description: string;
  strengths: string[];
  careers: string[];
  color: string;
}> = {
  INTJ: { description: "Strategic, independent, and relentlessly driven. You see the world as a system to be understood and optimised. You thrive in complex, long-term problem solving and have a rare ability to turn abstract ideas into real plans.", strengths: ["Long-range planning", "Independent thinking", "Systems design", "Strategic vision"], careers: ["Software Architect", "Data Scientist", "Research Scientist", "Management Consultant"], color: "from-violet-600 to-indigo-700" },
  INTP: { description: "Curious, analytical, and endlessly questioning. You love deep intellectual exploration and finding the underlying logic in everything. You are often the most inventive thinker in the room.", strengths: ["Analytical depth", "Creative problem solving", "Logical reasoning", "Original ideas"], careers: ["AI Engineer", "Data Scientist", "Research Scientist", "Software Engineer"], color: "from-blue-600 to-cyan-700" },
  ENTJ: { description: "Bold, decisive, and a natural commander. You see inefficiency as a problem and immediately plan how to fix it. Leadership and challenge energise you.", strengths: ["Strategic leadership", "Decision making", "Goal orientation", "Confidence"], careers: ["Management Consultant", "Investment Banker", "Entrepreneur", "CEO"], color: "from-red-600 to-orange-600" },
  ENTP: { description: "Quick-witted, inventive, and energised by debate. You love challenging the status quo and find creative solutions by combining ideas others overlook.", strengths: ["Innovative thinking", "Debate & persuasion", "Entrepreneurialism", "Adaptability"], careers: ["Entrepreneur", "Management Consultant", "UX Designer", "Policy Advisor"], color: "from-orange-500 to-amber-600" },
  INFJ: { description: "Insightful, principled, and quietly determined. You combine deep empathy with big-picture thinking and are driven by a strong sense of meaning and purpose.", strengths: ["Empathy & insight", "Long-term vision", "Writing & communication", "Principled leadership"], careers: ["Policy Advisor", "Research Scientist", "Psychologist", "Social Entrepreneur"], color: "from-teal-600 to-emerald-700" },
  INFP: { description: "Idealistic, empathetic, and deeply values-driven. You seek meaning in everything you do and are motivated by helping others and expressing yourself creatively.", strengths: ["Deep empathy", "Creative writing", "Values alignment", "Open-mindedness"], careers: ["UX Designer", "Social Worker", "Writer", "Policy Advisor"], color: "from-emerald-500 to-teal-600" },
  ENFJ: { description: "Charismatic, inspiring, and deeply invested in people's growth. You naturally bring others together around a shared vision and lead with warmth and authority.", strengths: ["Inspiring leadership", "Communication", "Teambuilding", "Social intelligence"], careers: ["Management Consultant", "Policy Advisor", "Educator", "Non-profit Leader"], color: "from-green-600 to-emerald-700" },
  ENFP: { description: "Enthusiastic, imaginative, and always chasing new possibilities. You light up rooms, connect ideas across domains, and inspire people with your energy.", strengths: ["Creativity & vision", "People skills", "Adaptability", "Enthusiasm"], careers: ["Entrepreneur", "UX Designer", "Marketing Strategist", "Social Entrepreneur"], color: "from-yellow-500 to-orange-500" },
  ISTJ: { description: "Dependable, methodical, and thorough. You take your responsibilities seriously and are known for getting things done right the first time — every time.", strengths: ["Reliability", "Attention to detail", "Process management", "Integrity"], careers: ["Chartered Accountant", "Civil Engineer", "Software Engineer", "Cybersecurity Analyst"], color: "from-slate-600 to-blue-700" },
  ISFJ: { description: "Caring, practical, and committed to supporting others. You are the backbone of any team — quiet but indispensable, with a memory for detail that amazes everyone.", strengths: ["Supportive teamwork", "Memory for detail", "Patient dedication", "Empathy"], careers: ["MBBS Doctor", "Biomedical Engineer", "Education", "Public Service"], color: "from-pink-500 to-rose-600" },
  ESTJ: { description: "Organised, assertive, and a natural executor. You are direct, energetic, and excel at running projects, teams, and systems efficiently.", strengths: ["Organisational leadership", "Decisiveness", "Reliability", "Execution"], careers: ["Investment Banker", "Management Consultant", "Civil Engineer", "Chartered Accountant"], color: "from-blue-700 to-indigo-800" },
  ESFJ: { description: "Warm, conscientious, and highly attuned to others' needs. You build strong relationships and take great pride in being helpful and dependable.", strengths: ["Interpersonal warmth", "Teamwork", "Loyalty", "Community building"], careers: ["MBBS Doctor", "Policy Advisor", "Public Relations", "Educator"], color: "from-rose-500 to-pink-600" },
  ISTP: { description: "Hands-on, practical, and quietly confident. You master tools and systems through direct experience, and you can troubleshoot almost anything.", strengths: ["Technical mastery", "Crisis management", "Logical analysis", "Resourcefulness"], careers: ["Software Engineer", "Cybersecurity Analyst", "Civil Engineer", "Environmental Engineer"], color: "from-zinc-600 to-slate-700" },
  ISFP: { description: "Artistic, sensitive, and highly attuned to aesthetics. You live in the moment, lead with your values, and create beauty in everything you make.", strengths: ["Artistic vision", "Empathy", "Adaptability", "Hands-on creativity"], careers: ["UX / Product Designer", "Biomedical Engineer", "Environmental Engineer", "Creative Tech"], color: "from-violet-500 to-purple-700" },
  ESTP: { description: "Energetic, pragmatic, and action-oriented. You are the ultimate problem solver in the moment — bold, persuasive, and always ready to seize an opportunity.", strengths: ["Risk-taking", "Persuasion", "Real-world problem solving", "Adaptability"], careers: ["Entrepreneur", "Investment Banker", "Sales Leader", "Management Consultant"], color: "from-red-500 to-rose-600" },
  ESFP: { description: "Spontaneous, energetic, and the life of any team. You thrive in people-centred, fast-paced environments and have a natural gift for performance and connection.", strengths: ["People connection", "Enthusiasm", "Improvisation", "Teamwork"], careers: ["Entrepreneur", "UX Designer", "Public Relations", "Healthcare"], color: "from-amber-500 to-yellow-600" },
};

export default function Results() {
  const params = useParams();
  const sessionId = params.sessionId || "";

  const { data: result, isLoading } = useGetAssessmentResult(sessionId, {
    query: {
      enabled: !!sessionId,
      queryKey: getGetAssessmentResultQueryKey(sessionId),
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-teal-400" />
        </div>
        <p className="text-gray-400 font-medium animate-pulse">Generating your career intelligence report...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Report Not Found</h2>
        <p className="text-gray-400 mb-6">We couldn't find this assessment result.</p>
        <Link href="/"><Button className="bg-teal-500 hover:bg-teal-400 text-black font-bold">Return Home</Button></Link>
      </div>
    );
  }

  const mbtiInfo = MBTI_INFO[result.personalityType] ?? {
    description: "A unique, balanced profile. You adapt well across different environments and draw from a wide range of strengths.",
    strengths: ["Adaptability", "Balance", "Versatility"],
    careers: [],
    color: "from-emerald-600 to-teal-700",
  };

  const radarData = [
    { subject: "Analytical", score: result.radarProfile.analytical },
    { subject: "Technical", score: result.radarProfile.technical },
    { subject: "Social", score: result.radarProfile.social },
    { subject: "Creative", score: result.radarProfile.creative },
    { subject: "Business", score: result.radarProfile.business },
    { subject: "Scientific", score: result.radarProfile.scientific },
  ];

  const mbti = result.mbtiScores;

  const dimensions = mbti ? [
    { left: "Extrovert", leftPct: mbti.eScore, right: "Introvert", rightPct: mbti.iScore, leftCode: "E", rightCode: "I", dominant: mbti.eScore >= mbti.iScore ? "E" : "I" },
    { left: "Sensing", leftPct: mbti.sScore, right: "Intuitive", rightPct: mbti.nScore, leftCode: "S", rightCode: "N", dominant: mbti.sScore >= mbti.nScore ? "S" : "N" },
    { left: "Thinking", leftPct: mbti.tScore, right: "Feeling", rightPct: mbti.fScore, leftCode: "T", rightCode: "F", dominant: mbti.tScore >= mbti.fScore ? "T" : "F" },
    { left: "Judging", leftPct: mbti.jScore, right: "Perceiving", rightPct: mbti.pScore, leftCode: "J", rightCode: "P", dominant: mbti.jScore >= mbti.pScore ? "J" : "P" },
  ] : [];

  const topTrait = [...radarData].sort((a, b) => b.score - a.score)[0];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#070e1a]/90 backdrop-blur-xl border-b border-white/[0.07] h-16 px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-xs">P</div>
          <span className="font-extrabold text-sm hidden sm:inline text-white">PathAI <span className="text-teal-400">360</span></span>
          <span className="text-gray-600 mx-1">›</span>
          <span className="text-sm text-gray-400 font-medium">Career Intelligence Report</span>
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2 text-xs bg-transparent border-white/10 text-gray-300 hover:bg-white/5 hover:text-white">
            <Share className="w-3.5 h-3.5" /> Share
          </Button>
          <Button size="sm" className="gap-2 text-xs bg-teal-500 hover:bg-teal-400 text-black font-bold">
            <Download className="w-3.5 h-3.5" /> Save PDF
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">

        {/* ── MBTI HERO ── */}
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${mbtiInfo.color} text-white p-8 md:p-12 shadow-xl`}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white 0%, transparent 60%)" }} />
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="shrink-0">
              <div className="w-28 h-28 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex flex-col items-center justify-center">
                <span className="text-4xl font-black tracking-tighter leading-none">{result.personalityType}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 mt-1">MBTI Type</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-bold uppercase tracking-wider">{result.personalityLabel}</span>
                <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-bold uppercase tracking-wider">Pakistan Career Profile</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black mb-3 leading-tight">You are {result.personalityLabel ?? result.personalityType}</h1>
              <p className="text-white/85 text-base leading-relaxed max-w-2xl">{mbtiInfo.description}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {mbtiInfo.strengths.map(s => (
                  <span key={s} className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold">{s}</span>
                ))}
              </div>
            </div>
            <div className="flex md:flex-col items-center gap-4 shrink-0">
              <div className="text-center bg-white/15 rounded-2xl p-4 border border-white/20 min-w-[80px]">
                <div className="text-3xl font-black">{result.careerMatches[0]?.matchScore ?? 0}%</div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80 mt-0.5">Top Match</div>
              </div>
              <div className="text-center bg-white/15 rounded-2xl p-4 border border-white/20 min-w-[80px]">
                <div className="text-3xl font-black">{topTrait?.score ?? 0}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80 mt-0.5">{topTrait?.subject}</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MBTI DIMENSIONS + RADAR ── */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* MBTI Dimension Bars */}
          {dimensions.length > 0 && (
            <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 shadow-sm">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">Personality Dimensions</span>
                <h2 className="text-lg font-bold text-white">Your MBTI Breakdown</h2>
                <p className="text-xs text-gray-500 mt-1">How strongly you lean in each dimension</p>
              </div>
              <div className="space-y-5">
                {dimensions.map(dim => (
                  <div key={dim.leftCode}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`text-sm font-bold ${dim.dominant === dim.leftCode ? "text-white" : "text-gray-600"}`}>
                        {dim.left} <span className="text-xs">({dim.leftCode})</span>
                      </span>
                      <span className={`text-sm font-bold ${dim.dominant === dim.rightCode ? "text-white" : "text-gray-600"}`}>
                        {dim.right} <span className="text-xs">({dim.rightCode})</span>
                      </span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden flex">
                      <div className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-l-full transition-all duration-700" style={{ width: `${dim.leftPct}%` }} />
                      <div className="h-full bg-gradient-to-r from-white/10 to-white/5 rounded-r-full" style={{ width: `${dim.rightPct}%` }} />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className={`text-xs font-semibold ${dim.dominant === dim.leftCode ? "text-teal-400" : "text-gray-600"}`}>{dim.leftPct}%</span>
                      <span className={`text-xs font-semibold ${dim.dominant === dim.rightCode ? "text-teal-400" : "text-gray-600"}`}>{dim.rightPct}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Radar Chart */}
          <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">Career DNA</span>
              <h2 className="text-lg font-bold text-white">Your 6-Trait Profile</h2>
            </div>
            <div className="flex-1 min-h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#6b7280", fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Student" dataKey="score" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {[...radarData].sort((a, b) => b.score - a.score).slice(0, 3).map((trait) => (
                <div key={trait.subject}>
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-sm font-semibold text-gray-200">{trait.subject}</span>
                    <span className="text-sm font-bold text-teal-400">{trait.score}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-400 rounded-full" style={{ width: `${trait.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CAREER MATCHES ── */}
        <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">AI Matched</span>
              <h2 className="text-xl font-bold text-white">Your Top Career Paths</h2>
            </div>
            <span className="text-sm text-gray-500 hidden sm:inline-block">Tailored for Pakistan</span>
          </div>

          <div className="space-y-4">
            {result.careerMatches.map((career) => (
              <div
                key={career.rank}
                className={`p-5 rounded-2xl border transition-all ${career.rank === 1 ? "bg-teal-500/5 border-teal-500/30 ring-1 ring-teal-500/10" : "bg-white/[0.02] border-white/[0.07] hover:border-teal-500/20"}`}
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0 ${career.rank === 1 ? "bg-teal-500 text-black shadow-md shadow-teal-500/20" : "bg-white/5 text-gray-400"}`}>
                    #{career.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white truncate">{career.career}</h3>
                      <span className="px-2 py-0.5 bg-white/5 text-gray-400 rounded-md text-[10px] font-bold uppercase tracking-wider">{career.category}</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3 leading-relaxed">{career.description}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-white/[0.07]">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-teal-400" />
                        <span className="text-sm font-semibold text-gray-200">{career.salaryRange}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-gray-400">{career.matchLabel}</span>
                      </div>
                    </div>
                    {career.universities && career.universities.length > 0 && (
                      <div className="mt-3 flex gap-2 flex-wrap">
                        <span className="text-xs font-semibold text-gray-500 flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" /> Best fit:</span>
                        {career.universities.map(uni => (
                          <span key={uni} className="px-2 py-0.5 bg-white/5 border border-white/[0.07] rounded text-xs font-medium text-gray-300">{uni}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex sm:flex-col items-center justify-center gap-2 shrink-0 px-4 py-3 sm:p-0 bg-white/[0.02] sm:bg-transparent rounded-xl border border-white/[0.07] sm:border-none">
                    <div className="text-center">
                      <div className={`text-2xl font-black ${career.rank === 1 ? "text-teal-400" : "text-gray-300"}`}>{career.matchScore}%</div>
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Match</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SUGGESTIONS GRID ── */}
        <div className="grid md:grid-cols-3 gap-5">
          <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-4">
              <Award className="w-5 h-5 text-teal-400" />
            </div>
            <h3 className="font-bold text-white mb-2">Scholarships</h3>
            <p className="text-sm text-gray-400 leading-relaxed flex-1">Find 22+ HEC, government, university, and international scholarships matching your career path.</p>
            <Link href="/scholarships" className="mt-5 block">
              <Button className="w-full bg-teal-500 hover:bg-teal-400 text-black text-sm font-bold">Browse Scholarships →</Button>
            </Link>
          </div>

          <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
              <Building2 className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="font-bold text-white mb-2">Universities</h3>
            <p className="text-sm text-gray-400 leading-relaxed flex-1">Compare 142 HEC-recognised universities across Pakistan by province, sector, and category.</p>
            <Link href="/universities" className="mt-5 block">
              <Button variant="outline" className="w-full text-sm font-bold bg-transparent border-white/10 text-gray-300 hover:bg-white/5 hover:text-white">Explore Universities →</Button>
            </Link>
          </div>

          <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4">
              <Rocket className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-bold text-white mb-2">Reassess Later</h3>
            <p className="text-sm text-gray-400 leading-relaxed flex-1">Your interests and strengths evolve. Retake the assessment at any time for updated results.</p>
            <Link href="/assessment" className="mt-5 block">
              <Button variant="outline" className="w-full text-sm font-bold bg-transparent border-white/10 text-gray-300 hover:bg-white/5 hover:text-white">Retake Assessment →</Button>
            </Link>
          </div>
        </div>

        {/* ── NEXT STEPS ── */}
        <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">Action Plan</span>
            <h2 className="text-xl font-bold text-white">Suggested Next Steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: BookOpen, title: "Research your #1 career", body: `Spend one hour learning about "${result.careerMatches[0]?.career ?? "your top match"}" — what the day-to-day looks like, required qualifications in Pakistan, and salary growth trajectory.`, color: "text-teal-400", bg: "bg-teal-500/10" },
              { icon: GraduationCap, title: "Apply for scholarships", body: "HEC Need-Based and Merit scholarships open every September. Start your application at hec.gov.pk and gather your Matric/FSc result documents now.", color: "text-cyan-400", bg: "bg-cyan-500/10" },
              { icon: Brain, title: "Explore your MBTI type", body: `As ${result.personalityType} (${result.personalityLabel}), read about the careers, working environments, and communication styles that suit your type most.`, color: "text-purple-400", bg: "bg-purple-500/10" },
              { icon: Users, title: "Connect with professionals", body: "Reach out to 3 professionals in your top career on LinkedIn. Most Pakistanis in industry are happy to share advice with students who ask respectfully.", color: "text-rose-400", bg: "bg-rose-500/10" },
            ].map(step => (
              <div key={step.title} className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.07]">
                <div className={`w-9 h-9 rounded-xl ${step.bg} flex items-center justify-center shrink-0`}>
                  <step.icon className={`w-4 h-4 ${step.color}`} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">{step.title}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="relative overflow-hidden bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl p-8 md:p-12 text-white shadow-xl shadow-teal-900/20 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-black mb-3">Ready to start your journey?</h2>
            <p className="text-white/80 font-medium text-base max-w-xl">Explore scholarships, compare universities, and find the best career path — all on PathAI 360.</p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link href="/scholarships">
              <Button variant="secondary" size="lg" className="font-bold w-full sm:w-auto bg-white text-teal-700 hover:bg-white/90">Find Scholarships</Button>
            </Link>
            <Link href="/universities">
              <Button variant="outline" size="lg" className="bg-transparent border-white/30 text-white hover:bg-white/10 w-full sm:w-auto font-bold">Explore Universities</Button>
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}
