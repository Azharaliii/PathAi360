import { useParams, Link } from "wouter";
import { useGetAssessmentResult } from "@workspace/api-client-react";
import { getGetAssessmentResultQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Download, Share, Briefcase, GraduationCap, Building2, TrendingUp, ShieldCheck } from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  PolarRadiusAxis,
} from "recharts";

export default function Results() {
  const params = useParams();
  const sessionId = params.sessionId || "";

  const { data: result, isLoading } = useGetAssessmentResult(sessionId, {
    query: {
      enabled: !!sessionId,
      queryKey: getGetAssessmentResultQueryKey(sessionId)
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Generating your career intelligence report...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Report Not Found</h2>
        <p className="text-muted-foreground mb-6">We couldn't find the assessment result you're looking for.</p>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }

  const radarData = [
    { subject: 'Analytical', score: result.radarProfile.analytical },
    { subject: 'Technical', score: result.radarProfile.technical },
    { subject: 'Social', score: result.radarProfile.social },
    { subject: 'Creative', score: result.radarProfile.creative },
    { subject: 'Business', score: result.radarProfile.business },
    { subject: 'Scientific', score: result.radarProfile.scientific },
  ];

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border h-16 px-6 flex items-center justify-between shadow-sm">
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-xs">P</div>
          <span className="font-extrabold text-sm hidden sm:inline">PathAI <span className="text-primary">360</span></span>
          <span className="text-muted-foreground mx-1">&rsaquo;</span>
          <span className="text-sm text-muted-foreground font-medium">Career Intelligence Report</span>
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Share className="w-4 h-4" /> Share
          </Button>
          <Button size="sm" className="gap-2 shadow-sm">
            <Download className="w-4 h-4" /> Download PDF
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Hero Result Banner */}
        <div className="bg-gradient-to-br from-primary/10 via-cyan-500/10 to-purple-500/10 border border-primary/20 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-cyan-500/20 border-2 border-primary/30 flex items-center justify-center text-primary shrink-0">
              <BrainCircuit className="w-10 h-10" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-wider">{result.personalityType}</span>
                {result.personalityLabel && (
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 rounded-full text-xs font-bold uppercase tracking-wider">{result.personalityLabel}</span>
                )}
                <span className="px-3 py-1 bg-background/50 text-muted-foreground border border-border rounded-full text-xs font-bold uppercase tracking-wider">Pakistan Region</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight mb-2">
                Your Career Intelligence Profile
              </h1>
              <p className="text-sm text-muted-foreground font-medium">
                Completed on {new Date(result.completedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })} &middot; AI-powered analysis
              </p>
            </div>
          </div>

          <div className="flex gap-6 w-full md:w-auto justify-start md:justify-end relative z-10">
            <div className="text-center bg-background/50 backdrop-blur-sm rounded-2xl p-4 border border-border flex-1 md:flex-none">
              <div className="text-3xl font-black text-primary mb-1">{result.careerMatches[0]?.matchScore || 0}%</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Top Match</div>
            </div>
            <div className="text-center bg-background/50 backdrop-blur-sm rounded-2xl p-4 border border-border flex-1 md:flex-none hidden sm:block">
              <div className="text-3xl font-black text-purple-600 mb-1">Low</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">AI Risk</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Radar Chart Panel */}
          <div className="lg:col-span-1 bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">Career DNA</span>
              <h2 className="text-lg font-bold">Your 6-Trait Profile</h2>
            </div>
            
            <div className="flex-1 min-h-[300px] w-full relative -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Student"
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4 mt-6">
              {radarData.sort((a, b) => b.score - a.score).slice(0, 3).map((trait, i) => (
                <div key={trait.subject}>
                  <div className="flex justify-between items-end mb-1.5">
                    <span className="text-sm font-semibold">{trait.subject}</span>
                    <span className="text-sm font-bold text-primary">{trait.score}/100</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: `${trait.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Matches */}
          <div className="lg:col-span-2 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 rounded-full text-xs font-bold uppercase tracking-wider mb-3">AI Matched</span>
                <h2 className="text-xl font-bold">Top Career Paths</h2>
              </div>
              <span className="text-sm text-muted-foreground hidden sm:inline-block">Tailored for Pakistan market</span>
            </div>

            <div className="space-y-4">
              {result.careerMatches.map((career) => (
                <div 
                  key={career.rank}
                  className={`p-5 rounded-2xl border transition-all ${
                    career.rank === 1 
                      ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/10' 
                      : 'bg-background border-border hover:border-primary/30'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0 ${
                      career.rank === 1 ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-muted text-muted-foreground'
                    }`}>
                      #{career.rank}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-foreground truncate">{career.career}</h3>
                        <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {career.category}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {career.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-x-6 gap-y-3 mt-4 pt-4 border-t border-border/50">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-cyan-500" />
                          <span className="text-sm font-semibold">{career.salaryRange}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-purple-500" />
                          <span className="text-sm font-medium text-muted-foreground">{career.matchLabel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center justify-center sm:justify-start gap-4 sm:gap-1 shrink-0 px-4 py-3 sm:p-0 bg-muted/50 sm:bg-transparent rounded-xl border border-border sm:border-none">
                      <div className="text-center">
                        <div className={`text-2xl font-black ${career.rank === 1 ? 'text-primary' : 'text-foreground'}`}>
                          {career.matchScore}%
                        </div>
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Match</div>
                      </div>
                    </div>
                  </div>

                  {career.universities && career.universities.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/50 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                      <div className="flex items-center gap-1.5 shrink-0 text-xs font-semibold text-muted-foreground pr-2">
                        <GraduationCap className="w-3.5 h-3.5" /> Best fit:
                      </div>
                      {career.universities.map(uni => (
                        <span key={uni} className="px-2.5 py-1 bg-background border border-border rounded-md text-xs font-medium shrink-0 whitespace-nowrap">
                          {uni}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-primary to-cyan-500 rounded-3xl p-8 md:p-12 text-white shadow-xl shadow-primary/20 flex flex-col md:flex-row items-center justify-between gap-8 mt-12 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-black mb-3">Ready to start your journey?</h2>
            <p className="text-primary-foreground/80 font-medium text-lg max-w-xl">
              Connect with an AI Mentor to discuss these results, book university counseling, or explore HEC scholarships.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Button variant="secondary" size="lg" className="font-bold w-full sm:w-auto">
              Talk to AI Mentor
            </Button>
            <Link href="/">
              <Button variant="outline" size="lg" className="bg-transparent border-white/30 text-white hover:bg-white/10 w-full sm:w-auto">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}

// Temporary icon components until we can use lucide-react full list
function BrainCircuit(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08 2.5 2.5 0 0 0 4.91.05L12 20V4.5Z" />
      <path d="M16 8V5c0-1.1.9-2 2-2" />
      <path d="M12 13h4" />
      <path d="M15 18h1c1.1 0 2-.9 2-2v-5" />
      <path d="M12 8h8" />
    </svg>
  );
}
