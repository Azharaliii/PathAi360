import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useGetQuestions, useSubmitAssessment } from "@workspace/api-client-react";
import { Loader2, ArrowLeft, Lightbulb, CheckCircle2, BrainCircuit } from "lucide-react";

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { data: questions, isLoading: isLoadingQuestions } = useGetQuestions();
  const submitAssessment = useSubmitAssessment();

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);

  if (isLoadingQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">No Questions Found</h2>
        <p className="text-muted-foreground mb-6">We could not load the assessment at this time.</p>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentQIndex];
  const selectedOptionId = answers[currentQ.id];
  const isAnswered = !!selectedOptionId;

  // Derive modules/categories from questions
  const categories = Array.from(new Set(questions.map((q) => q.category)));
  const currentCategoryIndex = categories.indexOf(currentQ.category);

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
    setShowHint(false);
  };

  const handleNext = () => {
    if (!isAnswered) return;
    
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex((i) => i + 1);
      setShowHint(false);
    } else {
      // Submit
      const formattedAnswers = Object.entries(answers).map(([questionId, optionId]) => ({
        questionId,
        optionId,
      }));

      submitAssessment.mutate(
        { data: { answers: formattedAnswers } },
        {
          onSuccess: (result) => {
            setLocation(`/results/${result.sessionId}`);
          },
        }
      );
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex((i) => i - 1);
      setShowHint(false);
    }
  };

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const overallProgress = Math.round((answeredCount / totalQuestions) * 100);

  // Group questions by category to show category progress
  const categoryQuestions = questions.filter((q) => q.category === currentQ.category);
  const categoryAnswered = categoryQuestions.filter((q) => answers[q.id]).length;
  const categoryProgress = Math.round((categoryAnswered / categoryQuestions.length) * 100);

  const getLabelChar = (i: number) => String.fromCharCode(65 + i);

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Top Bar */}
      <header className="h-14 bg-card border-b border-border px-6 flex items-center justify-between shrink-0 shadow-sm z-10 relative">
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-black text-xs">P</div>
          <span className="font-extrabold text-sm hidden sm:inline">PathAI <span className="text-primary">360</span></span>
          <span className="text-muted-foreground mx-1">&rsaquo;</span>
          <span className="text-sm text-muted-foreground font-medium truncate max-w-[120px] sm:max-w-none">Career Assessment</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:block">
            <div className="text-[10px] text-muted-foreground font-bold text-right uppercase tracking-wider mb-1">Overall Progress</div>
            <div className="flex items-center gap-3">
              <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <span className="text-xs font-bold text-primary w-8 text-right">{overallProgress}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r border-border p-4 hidden md:flex flex-col gap-6 overflow-y-auto shrink-0 z-0">
          <div>
            <h3 className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-2 mb-4">Modules</h3>
            <div className="space-y-1">
              {categories.map((cat, i) => {
                const catQs = questions.filter(q => q.category === cat);
                const isCurrent = cat === currentQ.category;
                const catAnsCount = catQs.filter(q => answers[q.id]).length;
                const isDone = catAnsCount === catQs.length;
                const isActiveOrDone = i <= currentCategoryIndex;
                
                return (
                  <div 
                    key={cat} 
                    className={`p-3 rounded-xl flex items-center gap-3 transition-all duration-200 ${
                      isCurrent 
                        ? 'bg-purple-500/10 border border-purple-500/20' 
                        : isActiveOrDone
                        ? 'bg-transparent border border-transparent'
                        : 'opacity-50 grayscale border border-transparent'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-foreground shrink-0">
                      <BrainCircuit className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold truncate">{cat}</div>
                      <div className={`text-[10px] font-medium mt-0.5 ${
                        isDone ? 'text-primary' : isCurrent ? 'text-purple-500' : 'text-muted-foreground'
                      }`}>
                        {isDone ? 'Completed' : isCurrent ? `${catAnsCount} / ${catQs.length} done` : 'Locked'}
                      </div>
                      {isCurrent && (
                        <div className="h-1 bg-purple-500/20 rounded-full mt-1.5 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300" style={{ width: `${Math.round((catAnsCount / catQs.length) * 100)}%` }} />
                        </div>
                      )}
                    </div>
                    {isDone && (
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-muted/30 p-4 md:p-8 overflow-y-auto relative">
          <div className="max-w-2xl mx-auto h-full flex flex-col">
            
            {/* Mobile category indicator */}
            <div className="md:hidden mb-6 flex items-center gap-2">
              <span className="px-3 py-1 bg-purple-500/10 text-purple-600 rounded-full text-xs font-bold border border-purple-500/20">
                {currentQ.category}
              </span>
              <span className="text-xs text-muted-foreground font-medium">Part {currentCategoryIndex + 1} of {categories.length}</span>
            </div>

            <div className="bg-card border border-border shadow-sm rounded-2xl p-6 md:p-10 flex flex-col flex-1 relative overflow-hidden">
              {/* Question Header */}
              <div className="flex justify-between items-center mb-8">
                <span className="hidden md:inline-flex px-3 py-1 bg-purple-500/10 text-purple-600 rounded-full text-xs font-bold border border-purple-500/20">
                  {currentQ.category}
                </span>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-muted-foreground">Q{currentQIndex + 1} of {totalQuestions}</span>
                  <div className="flex gap-1">
                    {/* Small progress ticks for current category */}
                    {categoryQuestions.map((q) => (
                      <div 
                        key={q.id}
                        className={`w-3 h-1.5 rounded-full transition-colors ${
                          answers[q.id] 
                            ? 'bg-primary' 
                            : q.id === currentQ.id 
                            ? 'bg-purple-500' 
                            : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Question Text */}
              <div className="mb-8">
                <h2 className="text-xl md:text-2xl font-bold leading-snug text-foreground">
                  {currentQ.text}
                </h2>
                
                {showHint && (
                  <div className="mt-4 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex gap-3 text-sm text-cyan-700 animate-in slide-in-from-top-2 fade-in">
                    <Lightbulb className="w-5 h-5 shrink-0" />
                    <p>There are no right or wrong answers in a personality assessment. Choose the option that most naturally describes your behavior in a typical work setting.</p>
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid gap-3 mb-8">
                {currentQ.options.map((opt, i) => {
                  const isSelected = selectedOptionId === opt.id;
                  
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      className={`text-left p-4 rounded-xl flex items-center gap-4 transition-all duration-200 border-2 group
                        ${isSelected 
                          ? 'bg-purple-500/10 border-purple-500 ring-2 ring-purple-500/10' 
                          : 'bg-card border-border hover:border-purple-500/40 hover:bg-muted'
                        }
                      `}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors
                        ${isSelected
                          ? 'bg-purple-500 text-white'
                          : 'bg-muted text-muted-foreground group-hover:text-foreground group-hover:bg-muted-foreground/10'
                        }
                      `}>
                        {getLabelChar(i)}
                      </div>
                      <span className={`text-sm md:text-base ${isSelected ? 'font-semibold text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Actions */}
              <div className="mt-auto pt-6 border-t border-border flex justify-between items-center">
                <div className="flex gap-2 md:gap-4">
                  <Button 
                    variant="outline" 
                    onClick={handlePrev} 
                    disabled={currentQIndex === 0}
                    className="gap-2 px-3 md:px-5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowHint(!showHint)}
                    className={`gap-2 ${showHint ? 'bg-cyan-500/10 text-cyan-600 hover:bg-cyan-500/20 hover:text-cyan-700' : ''}`}
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span className="hidden sm:inline">Hint</span>
                  </Button>
                </div>
                
                <div className="flex items-center gap-4">
                  {!isAnswered && <span className="text-xs text-muted-foreground hidden md:inline">Select an answer</span>}
                  <Button 
                    onClick={handleNext} 
                    disabled={!isAnswered || submitAssessment.isPending}
                    className={`gap-2 px-6 shadow-md transition-all ${
                      isAnswered ? 'shadow-purple-500/20 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600' : ''
                    }`}
                  >
                    {submitAssessment.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        {currentQIndex === totalQuestions - 1 ? 'Finish Assessment' : 'Next Question'}
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </>
                    )}
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
