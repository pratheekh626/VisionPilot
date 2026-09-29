"use client";

import { mockSkillGap } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame, ArrowRight, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";
import Link from "next/link";

export default function SkillGapPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Competency Benchmark
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Skill-Gap Analysis: {mockSkillGap.targetCareer}
          </h1>
          <p className="text-sm text-slate-400">
            Real-time differential between your verified abilities and top-tier job market expectations.
          </p>
        </div>
        <Link href="/courses">
          <Button variant="gradient" size="md">
            View Bridging Courses <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </div>

      {/* Overview Stat Callouts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#111122] border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Aggregate Skill Gap</span>
          <p className="text-3xl font-black text-amber-400">{mockSkillGap.overallGap}% Deficit</p>
          <span className="text-[11px] text-slate-500">68% Curriculum Alignment</span>
        </div>
        <div className="p-6 rounded-3xl bg-[#111122] border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Largest Bottleneck</span>
          <p className="text-2xl font-black text-rose-400">MLOps & Serving</p>
          <span className="text-[11px] text-slate-500">50% gap in Docker & MLflow</span>
        </div>
        <div className="p-6 rounded-3xl bg-[#111122] border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Highest Strength</span>
          <p className="text-2xl font-black text-emerald-400">Python & Programming</p>
          <span className="text-[11px] text-slate-500">90% Verified Proficiency</span>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-6">
        {mockSkillGap.categories.map((cat) => (
          <div
            key={cat.name}
            className="p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/8">
              <div>
                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                <span className="text-xs text-slate-400">
                  Current Level: {cat.current}% • Required Market Tier: {cat.required}%
                </span>
              </div>
              <Badge
                variant={cat.gap > 30 ? "error" : cat.gap > 10 ? "warning" : "success"}
                size="md"
              >
                {cat.gap}% Gap
              </Badge>
            </div>

            {/* Sub-skills list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{skill.name}</span>
                    <span className="text-slate-400">
                      {skill.current}% / <strong className="text-primary-300">{skill.required}%</strong>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden flex">
                    <div
                      className="h-full bg-emerald-400"
                      style={{ width: `${skill.current}%` }}
                    />
                    <div
                      className="h-full bg-rose-500/50"
                      style={{ width: `${Math.max(skill.required - skill.current, 0)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
