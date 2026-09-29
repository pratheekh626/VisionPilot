"use client";

import { MetricCard } from "@/components/ui/card";
import { BarChart3, TrendingUp, Clock, Target, Award } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Telemetry & Progress
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Career Progress Analytics
        </h1>
        <p className="text-sm text-slate-400">
          Historical growth trajectories, study velocity, and skill acquisition benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard
          title="Weekly Study Hours"
          value="18.4 hrs"
          color="indigo"
          icon={<Clock className="w-5 h-5" />}
          trend={{ value: 14, label: "vs last week" }}
        />
        <MetricCard
          title="Total Milestones"
          value="3 of 8"
          color="cyan"
          icon={<Target className="w-5 h-5" />}
        />
        <MetricCard
          title="Skill Velocity"
          value="+4.2%"
          subtitle="Monthly gap closure"
          color="green"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <MetricCard
          title="Badges Earned"
          value="4 Badges"
          color="amber"
          icon={<Award className="w-5 h-5" />}
        />
      </div>

      <div className="p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">Skill Acquisition Trajectory</h3>
        <p className="text-xs text-slate-400">
          Model shows steady convergence toward the 90%+ Tier 1 placement threshold.
        </p>
        <div className="h-48 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-xs text-slate-500">
          📈 Interactive Recharts Progression Timeline (Phase 1 Mock)
        </div>
      </div>
    </div>
  );
}
