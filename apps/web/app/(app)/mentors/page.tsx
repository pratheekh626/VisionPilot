"use client";

import { mockMentors } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Users, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function MentorsPage() {
  const [bookedMentor, setBookedMentor] = useState<string | null>(null);
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Expert Advisory
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            1-on-1 Mentor Marketplace
          </h1>
          <p className="text-sm text-slate-400">
            Book 1:1 sessions with verified engineering leaders to review roadmaps, resumes, and code architectures.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockMentors.map((m) => (
          <div
            key={m.id}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center font-bold text-lg text-white">
                  {m.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/20">
                  <Star className="w-3.5 h-3.5 fill-amber-300" /> {m.rating} ({m.sessions})
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{m.name}</h3>
                <p className="text-xs text-primary-300 font-semibold">{m.title}</p>
                <p className="text-xs text-slate-400">{m.company} • {m.experience} yrs exp</p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                {m.bio}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {m.expertise.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400">
                {m.hourlyRate === 0 ? "Free 1:1 Session" : `₹${m.hourlyRate}/hr`}
              </span>
              <Button variant="primary" size="sm" className="text-xs" onClick={() => setBookedMentor(m.id)}>
                {bookedMentor === m.id ? "Request Sent" : "Book Session"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
