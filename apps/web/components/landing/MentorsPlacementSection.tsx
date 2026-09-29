import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Briefcase, Award, CheckCircle2, ArrowRight } from "lucide-react";

export function MentorsPlacementSection() {
  const mentors = [
    {
      name: "Arjun Sharma",
      role: "Senior ML Engineer",
      company: "Google DeepMind",
      exp: "8 yrs exp",
      rating: "4.9",
      sessions: "140+",
      tags: ["PyTorch", "MLOps", "Model Serving"],
      avatar: "👨‍💻",
    },
    {
      name: "Priya Nair",
      role: "Data Science Lead",
      company: "Flipkart",
      exp: "6 yrs exp",
      rating: "4.8",
      sessions: "98+",
      tags: ["Recommender Systems", "SQL", "A/B Testing"],
      avatar: "👩‍💼",
    },
    {
      name: "Rahul Verma",
      role: "AI Research Engineer",
      company: "Microsoft Research",
      exp: "5 yrs exp",
      rating: "4.7",
      sessions: "65+",
      tags: ["Transformers", "LLM Reasoning", "NLP"],
      avatar: "👨‍🔬",
    },
  ];

  const placementMetrics = [
    { label: "Coding Skills", score: 88, color: "bg-indigo-500" },
    { label: "Resume & ATS Optimization", score: 91, color: "bg-emerald-500" },
    { label: "Project Portfolio", score: 84, color: "bg-cyan-500" },
    { label: "Quantitative Aptitude", score: 79, color: "bg-amber-500" },
    { label: "Mock Interview Simulation", score: 76, color: "bg-purple-500" },
    { label: "Communication & Soft Skills", score: 74, color: "bg-rose-500" },
  ];

  return (
    <section className="py-24 relative border-t border-white/8 bg-[#0b0b16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Mentor Marketplace Section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                1-on-1 Mentorship
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Learn directly from engineers at top tech firms
              </h2>
              <p className="text-slate-400 text-base">
                Get your code, architecture, and career roadmap reviewed by practitioners who hire
                at global software organizations.
              </p>
            </div>
            <Link href="/dashboard">
              <Button variant="secondary" className="border-white/10 shrink-0">
                Browse All Mentors <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mentors.map((m) => (
              <div
                key={m.name}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-primary-500/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl">
                      {m.avatar}
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/20">
                      <Star className="w-3.5 h-3.5 fill-amber-300" /> {m.rating} ({m.sessions})
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white">{m.name}</h3>
                    <p className="text-xs text-primary-300 font-medium">{m.role}</p>
                    <p className="text-xs text-slate-400">{m.company} • {m.exp}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5">
                  <Link href="/dashboard">
                    <Button variant="outline" size="sm" className="w-full justify-center">
                      Request 1:1 Session
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Readiness Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-primary-950/40 via-[#131326] to-[#0f0f1a] border border-primary-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
                Recruitment Benchmark
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Placement Readiness Score
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                VisionPilot continuously aggregates your performance across code tests, mock interviews,
                and ATS resume audits into a single composite readiness score that recruiters evaluate.
              </p>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400">Composite Readiness</span>
                  <div className="text-3xl font-black text-white">82 / 100</div>
                </div>
                <div className="text-right">
                  <Badge variant="success" size="sm">
                    Placement Ready
                  </Badge>
                  <p className="text-[11px] text-slate-400 mt-1">Tier 1 Placement Index</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {placementMetrics.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">{item.label}</span>
                    <span className="text-white font-bold">{item.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
