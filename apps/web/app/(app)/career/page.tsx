"use client";

import { mockCareerRecommendations } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Compass, CheckCircle2, TrendingUp, Building2, BrainCircuit, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CareerPage() {
  const [selectedCareer, setSelectedCareer] = useState(0);
  const career = mockCareerRecommendations[selectedCareer];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
            Explainable AI Inference
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Personalized Career Discovery
          </h1>
          <p className="text-sm text-slate-400">
            Based on your technical assessments, academic history, GitHub repositories, and cognitive profile.
          </p>
        </div>
        <Link href="/roadmap">
          <Button variant="gradient" size="md">
            View Career Roadmap <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </div>

      {/* Top 3 Career Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockCareerRecommendations.map((c, idx) => (
          <button
            key={c.id}
            onClick={() => setSelectedCareer(idx)}
            className={`p-6 rounded-3xl border text-left transition-all ${
              selectedCareer === idx
                ? "bg-primary-950/30 border-primary-500 shadow-xl shadow-primary-500/10"
                : "bg-[#111122] border-white/8 hover:border-white/20"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{c.icon}</span>
              <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                {c.matchScore}%
              </span>
            </div>
            <h3 className="font-bold text-white text-base">{c.title}</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">{c.description}</p>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span>{c.salaryRange}</span>
              <span className="text-emerald-400 font-semibold">{c.growthRate}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Detailed XAI Inspection for Selected Career */}
      <div className="p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-2xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/8">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{career.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-white">{career.title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{career.description}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Overall Alignment</span>
              <span className="text-2xl font-black text-primary-400">{career.matchScore}% Match</span>
            </div>
            <Badge variant="success" size="lg">
              Rank #{career.rank} Match
            </Badge>
          </div>
        </div>

        {/* 6 Dimensions Breakdown */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-accent-400" /> Multi-Dimensional Fit Analysis (XAI)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(career.xaiScores).map(([key, val]) => {
              const formattedName = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase());
              return (
                <div key={key} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-semibold">{formattedName}</span>
                    <span className="text-white font-bold">{val}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Hiring Companies */}
        <div className="pt-4 border-t border-white/8 space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Target Employers in this Domain
          </span>
          <div className="flex flex-wrap gap-3">
            {career.companies.map((comp) => (
              <span
                key={comp}
                className="px-3.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs font-semibold text-white flex items-center gap-2"
              >
                <Building2 className="w-3.5 h-3.5 text-primary-400" />
                {comp}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
