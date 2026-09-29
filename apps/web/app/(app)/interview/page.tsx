"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, Video, Sparkles, Play, CheckCircle2, ChevronRight } from "lucide-react";

export default function InterviewPage() {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [isSimulationStarted, setIsSimulationStarted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [answerMode, setAnswerMode] = useState<"voice" | "text" | null>(null);

  const questions = [
    "Explain the bias-variance tradeoff and how regularized regression helps avoid overfitting.",
    "Walk me through the internal architecture of a Transformer self-attention block.",
    "How would you deploy a PyTorch model to handle 10,000 requests/sec with low latency?",
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
            Simulated Assessment
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            AI Mock Interview Simulator
          </h1>
          <p className="text-sm text-slate-400">
            Real-time technical and behavioral simulation with rubric-based automated evaluation.
          </p>
        </div>
        <Button variant="gradient" size="md" className="gap-2" onClick={() => setIsSimulationStarted(true)}>
          <Play className="w-4 h-4" /> Start New Simulation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Simulator Studio */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/8">
            <Badge variant="primary" size="sm">
              Question {activeQuestion + 1} of 3
            </Badge>
            <span className="text-xs text-slate-400 font-mono">Role: AI / ML Engineer</span>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 space-y-2">
            <span className="text-xs text-primary-300 font-bold uppercase tracking-wider block">
              Interview Question:
            </span>
            <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
              &quot;{questions[activeQuestion]}&quot;
            </p>
          </div>

          <div className="h-44 rounded-2xl bg-black/40 border border-white/10 flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center animate-pulse">
              <Mic className="w-6 h-6" />
            </div>
            <p className="text-xs text-slate-400">
              {isRecording ? "Recording your response..." : answerMode === "text" ? "Text answer mode enabled" : isSimulationStarted ? "Choose how to answer this question" : "Start a simulation to begin"}
            </p>
            <div className="flex items-center gap-3">
              <Button variant={isRecording ? "danger" : "secondary"} size="sm" onClick={() => { setIsSimulationStarted(true); setIsRecording((recording) => !recording); setAnswerMode("voice"); }}>
                {isRecording ? "Stop Recording" : "Record Voice"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => { setIsSimulationStarted(true); setIsRecording(false); setAnswerMode("text"); }}>
                Type Text Answer
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="ghost"
              size="sm"
              disabled={activeQuestion === 0}
              onClick={() => setActiveQuestion((prev) => Math.max(prev - 1, 0))}
            >
              Previous Question
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveQuestion((prev) => Math.min(prev + 1, questions.length - 1))}
            >
              Next Question <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Previous Score Report Card */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-6">
          <h3 className="text-base font-bold text-white">Latest Mock Evaluation</h3>
          <div className="text-center py-4 border-b border-white/8">
            <div className="text-4xl font-black text-emerald-400">76%</div>
            <span className="text-xs text-slate-400">Interview Readiness Score</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Technical Depth:</span>
              <span className="text-white font-bold">82%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Clarity & Articulation:</span>
              <span className="text-white font-bold">71%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Edge-case Consideration:</span>
              <span className="text-white font-bold">75%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
