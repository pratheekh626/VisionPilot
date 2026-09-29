"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, MapPin, Briefcase } from "lucide-react";
import { useState } from "react";

export default function JobsPage() {
  const [appliedJob, setAppliedJob] = useState<string | null>(null);
  const jobs = [
    {
      title: "Associate AI / ML Engineer",
      company: "Google",
      location: "Bengaluru",
      ctc: "₹18 – ₹28 LPA",
      type: "Full-Time",
      match: 92,
    },
    {
      title: "Junior Data Scientist",
      company: "Microsoft",
      location: "Hyderabad",
      ctc: "₹16 – ₹24 LPA",
      type: "Full-Time",
      match: 87,
    },
    {
      title: "Cloud Machine Learning Specialist",
      company: "Amazon AWS",
      location: "Bengaluru",
      ctc: "₹15 – ₹22 LPA",
      type: "Full-Time",
      match: 83,
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Campus & Off-Campus Hiring
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Full-Time Job Board
        </h1>
        <p className="text-sm text-slate-400">
          Roles aligned with your target career profile and graduation year.
        </p>
      </div>

      <div className="space-y-4">
        {jobs.map((j) => (
          <div
            key={j.title}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-white">{j.title}</h3>
                <Badge variant="cyan" size="sm">
                  {j.match}% Fit
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-slate-300 font-semibold">
                  <Building2 className="w-3.5 h-3.5" /> {j.company}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {j.location}
                </span>
                <span className="text-emerald-400 font-bold">{j.ctc}</span>
              </div>
            </div>

            <Button variant="primary" size="md" className="shrink-0 text-xs" onClick={() => setAppliedJob(j.title)}>
              {appliedJob === j.title ? "Application Started" : "Quick Apply with 91 ATS Resume"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
