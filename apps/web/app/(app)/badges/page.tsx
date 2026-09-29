"use client";

import { ShieldCheck, Check, Lock, Award, ExternalLink } from "lucide-react";

export default function BadgesPage() {
  const achievements = [
    {
      title: "Python Foundations",
      status: "Verified",
      state: "verified",
      category: "Programming Core",
      issuer: "Diagnostic Assessment #189",
      date: "Aug 2025",
      id: "VP-PY-88219",
    },
    {
      title: "Data Structures & Algorithms",
      status: "Completed",
      state: "completed",
      category: "Computer Science",
      issuer: "75 Problems Milestone Verified",
      date: "Oct 2025",
      id: "VP-DSA-44102",
    },
    {
      title: "Machine Learning Foundations",
      status: "Completed",
      state: "completed",
      category: "Core AI",
      issuer: "Supervised ML Evaluation Suite",
      date: "Jan 2026",
      id: "VP-ML-33921",
    },
    {
      title: "Technical Communication",
      status: "Verified",
      state: "verified",
      category: "Soft Skills",
      issuer: "Mock Behavioral Evaluation",
      date: "Feb 2026",
      id: "VP-COMM-77194",
    },
    {
      title: "Project Builder",
      status: "Unlocked",
      state: "unlocked",
      category: "Engineering Portfolio",
      issuer: "2 Deployed Public Repositories",
      date: "Mar 2026",
      id: "VP-PRJ-55018",
    },
    {
      title: "MLOps & Cloud Deployment",
      status: "In Progress",
      state: "in_progress",
      category: "Production AI",
      issuer: "Milestone Phase 6 Track",
      date: "Expected Apr 2026",
      id: "VP-MLOPS-PENDING",
    },
  ];

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Verifiable Competency Proofs
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
          Verified Skill Badges & Achievements
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Cryptographically signable skill credentials shareable directly on LinkedIn and recruiter profiles.
        </p>
      </div>

      {/* Achievement Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div
            key={item.title}
            className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 transition-all ${
              item.state === "verified" || item.state === "completed" || item.state === "unlocked"
                ? "bg-[#11121C] border-white/[0.08] hover:border-white/[0.14]"
                : "bg-[#0E0F17] border-white/[0.04] opacity-70"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.category}
                </span>

                {item.state === "verified" && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
                {item.state === "completed" && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    Completed ✓
                  </span>
                )}
                {item.state === "unlocked" && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    Unlocked ★
                  </span>
                )}
                {item.state === "in_progress" && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    In Progress
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{item.issuer}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span>{item.date}</span>
              <span>{item.id}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
