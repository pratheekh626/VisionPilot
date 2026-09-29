"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BrainCircuit,
  Eye,
  CheckCircle2,
  TrendingUp,
  SlidersHorizontal,
  Bot,
  Layers,
  Sparkles,
} from "lucide-react";

export function AIEngineSection() {
  const [activeFactor, setActiveFactor] = useState("technical");

  const factorDetails = {
    technical: {
      name: "Technical Skills (91%)",
      metric: "91%",
      shapValue: "+0.34 SHAP",
      desc: "Verified through coding tests and GitHub repos. High proficiency in Python (90%), NumPy/Pandas, and fundamental calculus.",
      submetrics: [
        { label: "Python Core", val: "95%" },
        { label: "Data Structures", val: "88%" },
        { label: "Linear Algebra", val: "85%" },
      ],
    },
    interest: {
      name: "Career Interest (94%)",
      metric: "94%",
      shapValue: "+0.28 SHAP",
      desc: "Strong explicit affinity toward Autonomous Systems, LLM Orchestration, and Deep Learning research in the intake survey.",
      submetrics: [
        { label: "Research Bias", val: "92%" },
        { label: "AI Product Focus", val: "96%" },
        { label: "Long-term Goals", val: "94%" },
      ],
    },
    personality: {
      name: "Personality Fit (88%)",
      metric: "88%",
      shapValue: "+0.19 SHAP",
      desc: "High Openness to Experience (92nd percentile) and Conscientiousness (85th percentile), mirroring successful ML researchers.",
      submetrics: [
        { label: "Analytical Rigor", val: "90%" },
        { label: "Adaptability", val: "86%" },
        { label: "Perseverance", val: "88%" },
      ],
    },
    academic: {
      name: "Academic Profile (79%)",
      metric: "79%",
      shapValue: "+0.11 SHAP",
      desc: "Consistent 8.6 CGPA in Computer Science with distinction in Probability Theory and Database Management.",
      submetrics: [
        { label: "Core CS CGPA", val: "8.6 / 10" },
        { label: "Math Electives", val: "9.0 / 10" },
        { label: "Course Rigor", val: "Tier 1" },
      ],
    },
    projects: {
      name: "Project Experience (86%)",
      metric: "86%",
      shapValue: "+0.22 SHAP",
      desc: "Built a Computer Vision defect detector with PyTorch and deployed an API on Docker with full documentation.",
      submetrics: [
        { label: "Model Deployment", val: "Proven" },
        { label: "Code Quality", val: "84%" },
        { label: "GitHub Activity", val: "High" },
      ],
    },
    demand: {
      name: "Industry Demand (93%)",
      metric: "93%",
      shapValue: "+0.25 SHAP",
      desc: "Real-time RAG extraction from 50,000+ job postings shows 40% YoY hiring increase for ML Engineers across top tier tech.",
      submetrics: [
        { label: "YoY Growth", val: "+40%" },
        { label: "Avg Starting Base", val: "₹16.5 LPA" },
        { label: "Hiring Urgency", val: "High" },
      ],
    },
  };

  const factors = [
    { id: "technical", label: "Technical Skills", score: 91, color: "bg-indigo-500" },
    { id: "interest", label: "Career Interest", score: 94, color: "bg-cyan-500" },
    { id: "personality", label: "Personality Fit", score: 88, color: "bg-emerald-500" },
    { id: "academic", label: "Academic Profile", score: 79, color: "bg-amber-500" },
    { id: "projects", label: "Project Experience", score: 86, color: "bg-purple-500" },
    { id: "demand", label: "Industry Demand", score: 93, color: "bg-rose-500" },
  ];

  const current = factorDetails[activeFactor as keyof typeof factorDetails];

  return (
    <section className="py-24 relative bg-[#0e0e1c] border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs font-semibold">
            <Eye className="w-3.5 h-3.5" /> Explainable AI (XAI) Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            We never give &quot;black box&quot; recommendations.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Every career prediction decomposes into quantifiable SHAP feature contributions so
            students understand precisely <em>why</em> an outcome was recommended.
          </p>
        </div>

        {/* XAI Interactive Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Factor Breakdown Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-xs text-slate-400">Target Match Prediction</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  AI / ML Engineer <span className="text-primary-400 text-lg font-black">92% Match</span>
                </h3>
              </div>
              <Badge variant="success" size="sm">
                99.2% Confidence
              </Badge>
            </div>

            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Click any factor to inspect SHAP weight breakdown:
            </p>

            {/* Factors Bar List */}
            <div className="space-y-3">
              {factors.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFactor(f.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    activeFactor === f.id
                      ? "bg-white/10 border-primary-500/50 shadow-md shadow-primary-500/10"
                      : "bg-white/[0.02] border-white/5 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5 text-xs">
                    <span className={`font-semibold ${activeFactor === f.id ? "text-white" : "text-slate-300"}`}>
                      {f.label}
                    </span>
                    <span className="font-bold text-slate-200">{f.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${f.color} rounded-full transition-all duration-500`}
                      style={{ width: `${f.score}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Inspector Card */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/15 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-primary-400">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">{current.name}</h4>
                  <span className="text-xs text-slate-400">Factor Contribution Detail</span>
                </div>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {current.shapValue}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
              {current.desc}
            </p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Granular Signals
              </p>
              <div className="grid grid-cols-3 gap-3">
                {current.submetrics.map((sub) => (
                  <div key={sub.label} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-xs text-slate-400 block truncate">{sub.label}</span>
                    <span className="text-sm font-bold text-white mt-1 block">{sub.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Natural Language XAI Summary */}
            <div className="p-4 rounded-xl bg-primary-950/40 border border-primary-500/20 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-300">
                <Bot className="w-4 h-4 text-accent-400" />
                <span>SLM Summary Explanation</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                &quot;The candidate exhibits top-quartile technical affinity and mathematical
                orientation. Priority recommendation is to close the MLOps deployment gap while
                leveraging Python depth.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
