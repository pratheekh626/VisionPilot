"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3, LockKeyhole, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assessmentQuestions, sectionMeta } from "@/lib/assessment/data";
import { calculateDiagnostic } from "@/lib/assessment/engine";
import { readAnswers, saveAnswers, saveDiagnosticResult } from "@/lib/assessment/storage";
import { AssessmentAnswers } from "@/lib/assessment/types";

export function AssessmentExperience() {
  const router = useRouter();
  const [answers, setAnswers] = useState<AssessmentAnswers>(() => readAnswers());
  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = readAnswers();
    const firstUnanswered = assessmentQuestions.findIndex((question) => saved[question.id] === undefined);
    return firstUnanswered >= 0 ? firstUnanswered : 0;
  });
  const [hasStarted, setHasStarted] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const question = assessmentQuestions[currentIndex];
  const section = sectionMeta.find((item) => item.id === question.section) ?? sectionMeta[0];
  const sectionQuestions = assessmentQuestions.filter((item) => item.section === question.section);
  const questionInSection = sectionQuestions.findIndex((item) => item.id === question.id);
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / assessmentQuestions.length) * 100);
  const canContinue = answers[question.id] !== undefined;

  function choose(optionId: string) {
    setAnswers((current) => {
      const previous = current[question.id];
      let next: string | string[] = optionId;
      if (question.type === "multi") {
        const selected = Array.isArray(previous) ? previous : [];
        next = selected.includes(optionId) ? selected.filter((id) => id !== optionId) : [...selected, optionId];
      }
      const updated = { ...current, [question.id]: next };
      saveAnswers(updated);
      return updated;
    });
  }

  function goNext() {
    if (!canContinue) return;
    if (currentIndex === assessmentQuestions.length - 1) {
      const result = calculateDiagnostic(readAnswers());
      saveDiagnosticResult(result);
      setIsAnalyzing(true);
      window.setTimeout(() => router.push("/assessment/results"), 1800);
      return;
    }
    setCurrentIndex((index) => index + 1);
  }

  if (isAnalyzing) {
    return (
      <main className="min-h-[calc(100vh-76px)] flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl text-center space-y-8">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center animate-pulse">
            <Sparkles className="w-7 h-7 text-sky-300" />
          </div>
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-sky-300 font-semibold">Analyzing your profile</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Building your career intelligence</h1>
            <p className="text-sm text-slate-400">We&apos;re connecting your signals across seven dimensions. This Phase 1 prototype uses a local scoring model; no production AI service is connected.</p>
          </div>
          <div className="space-y-3 text-left p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            {["Personality profile", "Aptitude signals", "Technical strengths", "Interest patterns", "Communication baseline", "Work style", "Career preferences"].map((item, index) => (
              <div key={item} className="flex items-center gap-3 text-sm text-slate-300" style={{ animationDelay: `${index * 80}ms` }}>
                <Check className="w-4 h-4 text-emerald-400" /> {item}
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!hasStarted) {
    const dimensions = ["Personality", "Aptitude", "Technical skills", "Interests", "Communication", "Work style", "Career preferences"];

    return (
      <main className="min-h-[calc(100vh-76px)] px-4 sm:px-6 py-10 sm:py-16 flex items-center">
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-center">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/25 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300"><Sparkles className="w-3.5 h-3.5" /> Career diagnostic</div>
            <div className="space-y-4"><h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">Let&apos;s map your career trajectory.</h1><p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">VisionPilot analyzes how you think, what you know, what you enjoy, and where you want to go before it recommends a path.</p></div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3"><Button variant="gradient" size="xl" onClick={() => setHasStarted(true)}>Start Assessment <ArrowRight className="w-4 h-4 ml-1.5" /></Button><button type="button" onClick={() => setShowHowItWorks((value) => !value)} className="h-11 px-4 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.05] transition-colors">How does this work?</button></div>
            {showHowItWorks && <p className="max-w-xl text-sm text-slate-400 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">Your answers are scored locally in this Phase 1 prototype. The result is a transparent starting point, and the recommendation layer is intentionally separate so a future backend can replace it cleanly.</p>}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500"><span>Estimated time: 5–8 minutes</span><span>{assessmentQuestions.length} questions</span><span>No right or wrong personality answers</span></div>
            <div className="flex items-center gap-2 text-xs text-slate-500"><LockKeyhole className="w-3.5 h-3.5 text-emerald-400" /> Your answers stay on this device until you choose to save your path.</div>
          </div>
          <div className="p-5 sm:p-7 rounded-3xl bg-[#11121C] border border-white/[0.1] shadow-2xl space-y-4"><div className="flex items-center justify-between"><div><p className="text-xs uppercase tracking-[0.18em] text-slate-500 font-semibold">Your diagnostic map</p><h2 className="text-xl font-bold text-white mt-1">Seven signals, one clearer next step.</h2></div><span className="text-xs text-sky-300">0%</span></div><div className="h-2 bg-white/[0.07] rounded-full"><div className="h-full w-0 rounded-full bg-sky-400" /></div><div className="space-y-2 pt-2">{dimensions.map((dimension, index) => <div key={dimension} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]"><span className="w-6 h-6 rounded-lg bg-white/[0.06] text-slate-500 flex items-center justify-center text-[10px]">0{index + 1}</span><span className="text-sm text-slate-300">{dimension}</span><span className="ml-auto text-[10px] uppercase tracking-wider text-slate-600">Ready</span></div>)}</div></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-76px)] px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold"><span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" /> Career Diagnostic</div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">Build your career intelligence profile.</h1>
            <p className="text-sm sm:text-base text-slate-400">Answer honestly. There are no right personality answers, and your first result stays private until you choose to save it.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400"><Clock3 className="w-4 h-4 text-sky-300" /> 5–8 minutes <span className="text-white/20">•</span> autosaved locally</div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-10">
          <aside className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between"><span className="text-xs font-semibold text-white">Diagnostic progress</span><span className="text-xs text-sky-300">{progress}%</span></div>
              <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden"><div className="h-full bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full transition-all duration-500" style={{ width: `${Math.max(progress, 2)}%` }} /></div>
              <p className="text-[11px] leading-relaxed text-slate-500">You&apos;re building the signals behind your career map.</p>
            </div>
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {sectionMeta.map((item, index) => {
                const completed = assessmentQuestions.filter((questionItem) => questionItem.section === item.id).every((questionItem) => answers[questionItem.id] !== undefined);
                const active = item.id === question.section;
                return <button key={item.id} onClick={() => setCurrentIndex(assessmentQuestions.findIndex((questionItem) => questionItem.section === item.id))} className={`min-w-[132px] lg:min-w-0 p-3 rounded-xl border text-left transition-all ${active ? "bg-sky-400/10 border-sky-400/40" : "bg-white/[0.02] border-white/[0.06] hover:border-white/15"}`}><span className="flex items-center gap-2 text-xs font-semibold text-white"><span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${completed ? "bg-emerald-400 text-slate-950" : active ? "bg-sky-400 text-slate-950" : "bg-white/10 text-slate-500"}`}>{completed ? "✓" : index + 1}</span>{item.label}</span><span className="block text-[10px] text-slate-500 mt-1 pl-7">{completed ? "Complete" : active ? "In progress" : item.shortLabel}</span></button>;
              })}
            </div>
            <div className="hidden lg:flex items-center gap-2 px-3 text-[11px] text-slate-500"><LockKeyhole className="w-3.5 h-3.5" /> Your answers stay on this device</div>
          </aside>

          <section className="rounded-3xl bg-[#11121C] border border-white/[0.1] shadow-2xl overflow-hidden">
            <div className="p-5 sm:p-8 border-b border-white/[0.07] space-y-4">
              <div className="flex items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.18em] text-sky-300 font-semibold">{section.label}</p><p className="text-xs text-slate-500 mt-1">Step {sectionMeta.findIndex((item) => item.id === question.section) + 1} of 7 <span className="text-white/20 mx-2">•</span> Question {questionInSection + 1} of {sectionQuestions.length}</p></div><span className="text-xs font-mono text-slate-500">{currentIndex + 1} / {assessmentQuestions.length}</span></div>
              <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden"><div className="h-full bg-sky-400 rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / assessmentQuestions.length) * 100}%` }} /></div>
            </div>
            <div className="p-5 sm:p-10 space-y-8">
              <div className="space-y-3"><h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">{question.prompt}</h2>{question.helper && <p className="text-sm text-slate-500">{question.helper}</p>}{question.type === "multi" && <p className="text-xs text-sky-300/80">Select all that apply.</p>}</div>
              <div className="grid gap-3">{question.options.map((option, index) => { const answer = answers[question.id]; const selected = Array.isArray(answer) ? answer.includes(option.id) : answer === option.id; return <button key={option.id} onClick={() => choose(option.id)} className={`group w-full p-4 sm:p-5 rounded-2xl border text-left flex items-center gap-4 transition-all duration-200 ${selected ? "bg-sky-400/10 border-sky-400/60 shadow-lg shadow-sky-500/10" : "bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.045] hover:border-white/20"}`}><span className={`w-8 h-8 shrink-0 rounded-xl border flex items-center justify-center text-xs font-semibold transition-colors ${selected ? "bg-sky-400 border-sky-400 text-slate-950" : "border-white/15 text-slate-500 group-hover:border-sky-400/50"}`}>{selected ? <Check className="w-4 h-4" /> : String.fromCharCode(65 + index)}</span><span className={`text-sm sm:text-base ${selected ? "text-white font-medium" : "text-slate-300"}`}>{option.label}</span></button>; })}</div>
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-white/[0.07]"><Button variant="ghost" size="sm" onClick={() => currentIndex > 0 && setCurrentIndex((index) => index - 1)} disabled={currentIndex === 0} className="justify-center sm:justify-start text-slate-400"><ArrowLeft className="w-4 h-4 mr-1.5" />Back</Button><div className="flex items-center justify-between sm:justify-end gap-3"><span className="text-[11px] text-slate-500">{canContinue ? "Answer selected" : "Choose an option to continue"}</span><Button variant="gradient" size="md" onClick={goNext} disabled={!canContinue}>{currentIndex === assessmentQuestions.length - 1 ? "See my career matches" : "Continue"}<ArrowRight className="w-4 h-4 ml-1.5" /></Button></div></div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
