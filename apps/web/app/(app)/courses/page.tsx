"use client";

import { mockCourses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Star, Clock, Sparkles } from "lucide-react";
import { useState } from "react";

export default function CoursesPage() {
  const [enrolledCourse, setEnrolledCourse] = useState<string | null>(null);
  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Curated Catalog
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Skill-Bridging Course Recommendations
        </h1>
        <p className="text-sm text-slate-400">
          Ranked by highest skill-gap reduction for AI/ML Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockCourses.map((c) => (
          <div
            key={c.id}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{c.thumbnail}</span>
                <Badge variant="cyan" size="sm">
                  {c.relevance}% Match
                </Badge>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{c.title}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {c.provider} • {c.instructor}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-amber-300 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-300" /> {c.rating}
                </span>
                <span>•</span>
                <span>{c.duration}</span>
                <span>•</span>
                <span>{c.level}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 flex items-center justify-between">
              <span className="text-xs font-bold text-white">{c.price}</span>
              <Button variant="primary" size="sm" className="text-xs" onClick={() => setEnrolledCourse(c.id)}>
                {enrolledCourse === c.id ? "Added to Roadmap" : "Enroll Course"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
