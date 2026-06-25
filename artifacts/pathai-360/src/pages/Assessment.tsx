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
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-teal-400" />
          </div>
          <p className="text-gray-400 text-sm font-medium animate-pulse">Loading assessment...</p>
        </div>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">No Questions Found</h2>
        <p className="text-gray-400 mb-6">We could not load the assessment at this time.</p>
        <Link href="/"><Button className="bg-teal-500 hover:bg-teal-600 text-black font-bold">Return Home</Button></Link>
      </div>
    );
  }

  const currentQ = questions[currentQIndex];
  const selectedOptionId = answers[currentQ.id];
  const isAnswered = !!selectedOptionId;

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
      const formattedAnswers = Object.entries(answers).map(([questionId, optionId]) => ({ questionId, optionId }));
      submitAssessment.mutate(
        { data: { answers: formattedAnswers } },
        { onSuccess: (result) => { setLocation(`/results/${result.sessionId}`); } }
      );
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) { setCurrentQIndex((i) => i - 1); setShowHint(false); }
  };

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const overallProgress = Math.round((answeredCount / totalQuestions) * 100);
  const categoryQuestions = questions.filter((q) => q.category === currentQ.category);
  const categoryAnswered = categoryQuestions.filter((q) => answers[q.id]).length;
  const getLabelChar = (i: number) => String.fromCharCode(65 + i);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 bg-[#0d1a2a]/90 backdrop-blur-xl border-b border-white/[0.07] px-6 flex items-center justify-between shrink-0 z-20 relative">
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-black font-black text-xs">P</div>
          <span className="font-extrabold text-sm hidden sm:inline text-white">PathAI <span className="text-teal-400">360</span></span>
          <span className="text-gray-600 mx-1">›</span>
          <span className="text-sm text-gray-400 font-medium truncate max-w-[120px] sm:max-w-none">Career Assessment</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:block">
            <div className="text-[10px] text-gray-500 font-bold text-right uppercase tracking-wider mb-1">Overall Progress</div>
            <div className="flex items-center gap-3">
              <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-teal-400 transition-all duration-300" style={{ width: `${overallProgress}%` }} />
              </div>
              <span className="text-xs font-bold text-teal-400 w-8 text-right">{overallProgress}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0a1520]/80 backdrop-blur-sm border-r border-white/[0.07] p-4 hidden md:flex flex-col gap-6 overflow-y-auto shrink-0 z-10">
          <div>
            <h3 className="text-[10px] font-black tracking-widest uppercase text-gray-500 ml-2 mb-4">Modules</h3>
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
                        ? 'bg-teal-500/10 border border-teal-500/20'
                        : isActiveOrDone
                        ? 'bg-transparent border border-transparent'
                        : 'opacity-40 grayscale border border-transparent'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isCurrent ? 'bg-teal-500/20' : isDone ? 'bg-teal-500/10' : 'bg-white/5'
                    }`}>
                      <BrainCircuit className={`w-4 h-4 ${isCurrent ? 'text-teal-400' : isDone ? 'text-teal-500' : 'text-gray-500'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-gray-200 truncate">{cat}</div>
                      <div className={`text-[10px] font-medium mt-0.5 ${
                        isDone ? 'text-teal-400' : isCurrent ? 'text-cyan-400' : 'text-gray-500'
                      }`}>
                        {isDone ? 'Completed' : isCurrent ? `${catAnsCount} / ${catQs.length} done` : 'Locked'}
                      </div>
                      {isCurrent && (
                        <div className="h-1 bg-teal-500/20 rounded-full mt-1.5 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-300" style={{ width: `${Math.round((catAnsCount / catQs.length) * 100)}%` }} />
                        </div>
                      )}
                    </div>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto relative">
          <div className="max-w-2xl mx-auto h-full flex flex-col">

            {/* Mobile category indicator */}
            <div className="md:hidden mb-6 flex items-center gap-2">
              <span className="px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-xs font-bold border border-teal-500/20">
                {currentQ.category}
              </span>
              <span className="text-xs text-gray-500 font-medium">Part {currentCategoryIndex + 1} of {categories.length}</span>
            </div>

            <div className="bg-[#0d1a2a]/90 backdrop-blur-sm border border-white/[0.07] shadow-xl rounded-2xl p-6 md:p-10 flex flex-col flex-1 relative overflow-hidden">
              {/* Subtle corner glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

              {/* Question Header */}
              <div className="flex justify-between items-center mb-8">
                <span className="hidden md:inline-flex px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-xs font-bold border border-teal-500/20">
                  {currentQ.category}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-500">Q{currentQIndex + 1} of {totalQuestions}</span>
                  <div className="flex gap-1">
                    {categoryQuestions.map((q) => (
                      <div
                        key={q.id}
                        className={`w-3 h-1.5 rounded-full transition-colors ${
                          answers[q.id]
                            ? 'bg-teal-400'
                            : q.id === currentQ.id
                            ? 'bg-cyan-400'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Question Text */}
              <div className="mb-8">
                <h2 className="text-xl md:text-2xl font-bold leading-snug text-white">
                  {currentQ.text}
                </h2>
                {showHint && (
                  <div className="mt-4 p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl flex gap-3 text-sm text-teal-300 animate-in slide-in-from-top-2 fade-in">
                    <Lightbulb className="w-5 h-5 shrink-0 text-teal-400" />
                    <p>There are no right or wrong answers. Choose the option that most naturally describes your behaviour in a typical work or study setting.</p>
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
                          ? 'bg-teal-500/10 border-teal-400 ring-2 ring-teal-400/10'
                          : 'bg-white/[0.03] border-white/[0.07] hover:border-teal-500/40 hover:bg-white/[0.06]'
                        }
                      `}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors
                        ${isSelected
                          ? 'bg-teal-400 text-black'
                          : 'bg-white/5 text-gray-500 group-hover:text-gray-300 group-hover:bg-white/10'
                        }
                      `}>
                        {getLabelChar(i)}
                      </div>
                      <span className={`text-sm md:text-base ${isSelected ? 'font-semibold text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="mt-auto pt-6 border-t border-white/[0.07] flex justify-between items-center">
                <div className="flex gap-2 md:gap-4">
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    disabled={currentQIndex === 0}
                    className="gap-2 px-3 md:px-5 bg-transparent border-white/10 text-gray-300 hover:bg-white/5 hover:border-white/20 hover:text-white disabled:opacity-30"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setShowHint(!showHint)}
                    className={`gap-2 ${showHint ? 'bg-teal-500/10 text-teal-400 hover:bg-teal-500/20' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span className="hidden sm:inline">Hint</span>
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  {!isAnswered && <span className="text-xs text-gray-600 hidden md:inline">Select an answer</span>}
                  <Button
                    onClick={handleNext}
                    disabled={!isAnswered || submitAssessment.isPending}
                    className={`gap-2 px-6 shadow-md transition-all font-bold ${
                      isAnswered
                        ? 'bg-teal-500 hover:bg-teal-400 text-black shadow-teal-500/25'
                        : 'bg-white/5 text-gray-600 cursor-not-allowed'
                    }`}
                  >
                    {submitAssessment.isPending ? (
                      <><Loader2 className="w-4 h-4 animate-spin" />Analyzing...</>
                    ) : (
                      <>{currentQIndex === totalQuestions - 1 ? 'Finish Assessment' : 'Next Question'}<ArrowLeft className="w-4 h-4 rotate-180" /></>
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
