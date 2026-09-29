"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Calendar, Users, Award, ExternalLink } from "lucide-react";

export default function ContestsPage() {
  const contests = [
    {
      title: "Smart India Hackathon 2026",
      organizer: "Govt of India / AICTE",
      prize: "₹1,00,000 per problem statement",
      deadline: "Oct 15, 2026",
      tags: ["AI/ML", "Healthcare", "Smart Governance"],
    },
    {
      title: "Kaggle LLM Science Exam Challenge",
      organizer: "Kaggle & Google DeepMind",
      prize: "$50,000 USD Pool",
      deadline: "Nov 30, 2026",
      tags: ["Transformers", "PyTorch", "NLP"],
    },
    {
      title: "Flipkart GRiD 6.0 — Robotics & Vision Track",
      organizer: "Flipkart",
      prize: "Pre-Placement Interviews + ₹5,00,000",
      deadline: "Dec 10, 2026",
      tags: ["Computer Vision", "Edge AI", "Robotics"],
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Competitive Engineering
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Hackathons & Contests
        </h1>
        <p className="text-sm text-slate-400">
          Showcase skills, build portfolio-worthy projects, and secure direct interview fast-tracks.
        </p>
      </div>

      <div className="space-y-4">
        {contests.map((c) => (
          <div
            key={c.title}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
                <h3 className="text-base font-bold text-white">{c.title}</h3>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>{c.organizer}</span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold">{c.prize}</span>
                <span>•</span>
                <span className="text-slate-300 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Deadline: {c.deadline}
                </span>
              </div>
              <div className="flex gap-1.5 pt-1">
                {c.tags.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <Button variant="outline" size="md" className="shrink-0 text-xs gap-1.5 border-white/15" onClick={() => window.alert(`Opening ${c.title} in the contest portal.`)}>
              <span>View Contest</span> <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
