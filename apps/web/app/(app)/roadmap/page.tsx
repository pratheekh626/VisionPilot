"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Route, Check, Clock, BookOpen, Lock, ArrowRight, Sparkles } from "lucide-react";

export default function RoadmapPage() {
  const milestones = [
    {
      phase: "01",
      title: "FOUNDATION: MATHEMATICS & STATISTICS",
      status: "completed",
      time: "40 hrs",
      skills: ["Linear Algebra", "Matrix Calculus", "Bayesian Probability"],
      resources: ["MIT 18.06 Linear Algebra", "Khan Academy Multivariable Calc"],
      desc: "Foundational mathematical tools required for optimization algorithms and loss functions.",
    },
    {
      phase: "02",
      title: "PROGRAMMING CORE: PYTHON ADVANCED",
      status: "completed",
      time: "60 hrs",
      skills: ["Python 3.12", "AsyncIO", "NumPy & Pandas", "OOP Architecture"],
      resources: ["Fluent Python", "Advanced NumPy Vectorization"],
      desc: "Write production-ready, vectorized code and optimize memory access patterns.",
    },
    {
      phase: "03",
      title: "DATA STRUCTURES & ALGORITHMS",
      status: "completed",
      time: "80 hrs",
      skills: ["Graphs", "Dynamic Programming", "Trees", "Sorting Algorithms"],
      resources: ["LeetCode 75 Curated Set", "NeetCode 150"],
      desc: "Algorithmic thinking and time/space complexity optimization for technical rounds.",
    },
    {
      phase: "04",
      title: "MACHINE LEARNING FOUNDATIONS",
      status: "completed",
      time: "80 hrs",
      skills: ["Supervised ML", "Scikit-Learn", "Ensemble Methods", "Feature Engineering"],
      resources: ["Andrew Ng Machine Learning", "Hands-On ML with Scikit-Learn"],
      desc: "Master linear models, random forests, gradient boosting, and evaluation metrics.",
    },
    {
      phase: "05",
      title: "DEEP LEARNING & NEURAL ARCHITECTURES",
      status: "current",
      time: "100 hrs",
      skills: ["PyTorch Core", "Backpropagation", "CNNs", "Transformers"],
      resources: ["DeepLearning.AI PyTorch Specialization", "Hugging Face Course"],
      desc: "Currently active. Implement convolutional networks and multi-head self-attention mechanisms.",
    },
    {
      phase: "06",
      title: "MLOPS & CONTAINERIZED DEPLOYMENT",
      status: "locked",
      time: "60 hrs",
      skills: ["Docker", "FastAPI", "MLflow", "GitHub Actions CI/CD"],
      resources: ["Full Stack Deep Learning", "FastAPI Production Guide"],
      desc: "Package and deploy trained models behind high-throughput async microservices.",
    },
    {
      phase: "07",
      title: "REAL-WORLD CAPSTONE PROJECT",
      status: "locked",
      time: "80 hrs",
      skills: ["End-to-End System", "Cloud Hosting", "Documentation", "Latency Optimization"],
      resources: ["Hugging Face Spaces", "GCP Vertex AI"],
      desc: "Build and deploy an enterprise-grade AI system with public demo and documentation.",
    },
    {
      phase: "08",
      title: "INTERNSHIP & PLACEMENT SPRINT",
      status: "locked",
      time: "40 hrs",
      skills: ["Mock Interviews", "System Design", "ATS Resume", "Salary Negotiation"],
      resources: ["VisionPilot Mock Simulator", "Tech Interview Handbook"],
      desc: "Final placement polish across coding rounds, system design, and behavioral interviews.",
    },
  ];

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
            Career Progression System
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Learning Roadmap: AI / ML Engineer
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            8 chronological phases engineered to eliminate your skill gap and guarantee placement.
          </p>
        </div>

        <div className="text-right self-start sm:self-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
            Overall Progress
          </span>
          <span className="text-xl font-bold text-sky-400">8 / 12 Milestones (68%)</span>
        </div>
      </div>

      {/* Roadmap Progression Timeline */}
      <div className="space-y-4">
        {milestones.map((m) => (
          <div
            key={m.phase}
            className={`p-6 sm:p-7 rounded-2xl border transition-all ${
              m.status === "current"
                ? "bg-[#141525] border-sky-500/40 shadow-xl shadow-sky-500/5"
                : m.status === "completed"
                ? "bg-[#11121C] border-white/[0.06]"
                : "bg-[#0E0F17] border-white/[0.03] opacity-60"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                {m.status === "completed" ? (
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                ) : m.status === "current" ? (
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                    ●
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-white/[0.04] text-slate-600 flex items-center justify-center">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                    PHASE {m.phase}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {m.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-400 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" /> {m.time}
                </span>
                {m.status === "completed" && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Completed ✓
                  </span>
                )}
                {m.status === "current" && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    Active Phase (72%)
                  </span>
                )}
                {m.status === "locked" && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/[0.04] text-slate-500">
                    Locked
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              {m.desc}
            </p>

            {/* Skills acquired */}
            <div className="flex flex-wrap items-center gap-1.5 pt-3">
              <span className="text-[11px] text-slate-500 font-medium mr-1">Skills:</span>
              {m.skills.map((s) => (
                <span key={s} className="text-[11px] px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.05] text-slate-300">
                  {s}
                </span>
              ))}
            </div>

            {/* Action if current */}
            {m.status === "current" && (
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-sky-400 font-medium">Continue Phase 5 Lessons</span>
                <Link href="/courses">
                  <Button variant="primary" size="sm" className="text-xs">
                    Open Recommended Course
                  </Button>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
