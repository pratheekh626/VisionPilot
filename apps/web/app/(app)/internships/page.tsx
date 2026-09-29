"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Building2, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function InternshipsPage() {
  const [appliedRole, setAppliedRole] = useState<string | null>(null);
  const internships = [
    {
      role: "Machine Learning Intern",
      company: "Swiggy",
      location: "Bengaluru (Hybrid)",
      stipend: "₹45,000 / month",
      match: 94,
      skills: ["Python", "PyTorch", "Data Analysis"],
    },
    {
      role: "Computer Vision Researcher Intern",
      company: "Qualcomm",
      location: "Hyderabad",
      stipend: "₹55,000 / month",
      match: 89,
      skills: ["OpenCV", "Deep Learning", "C++"],
    },
    {
      role: "Data Engineering Intern",
      company: "Flipkart",
      location: "Bengaluru",
      stipend: "₹40,000 / month",
      match: 86,
      skills: ["SQL", "Spark", "Python"],
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Career Opportunities
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Matched Internships
        </h1>
        <p className="text-sm text-slate-400">
          Curated opportunities filtered by your real-time skill readiness.
        </p>
      </div>

      <div className="space-y-4">
        {internships.map((i) => (
          <div
            key={i.role}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-white">{i.role}</h3>
                <Badge variant="cyan" size="sm">
                  {i.match}% Match
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> {i.company}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {i.location}
                </span>
                <span className="text-emerald-400 font-semibold">{i.stipend}</span>
              </div>
              <div className="flex gap-1.5 pt-1">
                {i.skills.map((s) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <Button variant="primary" size="md" className="shrink-0 text-xs" onClick={() => setAppliedRole(i.role)}>
              {appliedRole === i.role ? "Application Started" : "Apply via VisionPilot"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
