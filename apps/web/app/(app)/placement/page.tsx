"use client";

import { mockPlacementReadiness } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, CheckCircle2, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function PlacementPage() {
  const recommendedActions = [
    "Complete Deep Learning milestone to boost technical score",
    "Schedule 3 mock interviews this week to improve speech pacing",
    "Deploy your PyTorch Computer Vision project to Hugging Face Spaces",
    "Practice 10 Graph and Dynamic Programming questions on LeetCode",
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Campus Recruitment Index
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Placement Readiness Diagnostic
        </h1>
        <p className="text-sm text-slate-400">
          Composite evaluation benchmarking your preparedness against Tier 1 hiring bars.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Score Card */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-2xl space-y-6 text-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Overall Readiness Rating
          </span>
          <div className="py-2">
            <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
              82%
            </span>
            <span className="block text-xs text-slate-400 mt-2">Placement Ready Status</span>
          </div>

          <Badge variant="success" size="lg">
            Eligible for Tier 1 High-CTC Drives
          </Badge>

          <p className="text-xs text-slate-300 leading-relaxed pt-2">
            Students with an 80%+ rating experience a 4.2x higher conversion rate in final on-campus technical interviews.
          </p>
        </div>

        {/* 6 Dimension Progress Bars */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Competency Dimension Breakdown
          </h3>
          <div className="space-y-3.5 pt-2">
            {mockPlacementReadiness.dimensions.map((d) => (
              <div key={d.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                    <span>{d.icon}</span> {d.name}
                  </span>
                  <span className="text-white font-bold">{d.score}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                    style={{ width: `${d.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Plan */}
      <div className="p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">Recommended Actions to Reach 90%+</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendedActions.map((act, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3 text-xs text-slate-200"
            >
              <div className="w-6 h-6 rounded-lg bg-primary-500/20 text-primary-400 flex items-center justify-center font-bold text-xs shrink-0">
                →
              </div>
              <span>{act}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
