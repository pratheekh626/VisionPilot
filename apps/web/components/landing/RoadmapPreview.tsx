import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Sparkles, ArrowRight, PlayCircle, Lock } from "lucide-react";

export function RoadmapPreview() {
  const milestones = [
    {
      title: "Python & Advanced OOP",
      status: "completed",
      progress: 100,
      hours: "40 hrs",
      skills: ["Python 3", "AsyncIO", "Design Patterns"],
    },
    {
      title: "Mathematics & Statistics for ML",
      status: "completed",
      progress: 100,
      hours: "60 hrs",
      skills: ["Linear Algebra", "Calculus", "Probability"],
    },
    {
      title: "Machine Learning Fundamentals",
      status: "completed",
      progress: 100,
      hours: "80 hrs",
      skills: ["Scikit-Learn", "Regression", "Tree Models"],
    },
    {
      title: "Advanced ML & Feature Engineering",
      status: "in_progress",
      progress: 72,
      hours: "100 hrs",
      skills: ["XGBoost", "Feature Stores", "SHAP"],
    },
    {
      title: "Deep Learning & Neural Architectures",
      status: "in_progress",
      progress: 31,
      hours: "120 hrs",
      skills: ["PyTorch", "CNNs", "Transformers"],
    },
    {
      title: "MLOps, Serving & Containerization",
      status: "locked",
      progress: 0,
      hours: "60 hrs",
      skills: ["Docker", "MLflow", "FastAPI"],
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#0a0a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
              Adaptive Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              A roadmap that evolves as you learn.
            </h2>
            <p className="text-slate-400 text-base">
              No static PDFs. VisionPilot sequences courses, code repositories, and milestone challenges
              in order of maximum skill-gap reduction.
            </p>
          </div>
          <Link href="/dashboard">
            <Button variant="secondary" className="border-white/10 shrink-0">
              View Complete Roadmap <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>

        {/* Roadmap Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {milestones.map((m, idx) => (
            <div
              key={m.title}
              className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                m.status === "completed"
                  ? "bg-emerald-950/10 border-emerald-500/20"
                  : m.status === "in_progress"
                  ? "bg-primary-950/20 border-primary-500/40 shadow-lg shadow-primary-500/10"
                  : "bg-white/[0.02] border-white/5 opacity-70"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-400">
                    PHASE 0{idx + 1}
                  </span>
                  {m.status === "completed" && (
                    <Badge variant="success" size="sm" className="gap-1">
                      <CheckCircle className="w-3 h-3" /> Completed
                    </Badge>
                  )}
                  {m.status === "in_progress" && (
                    <Badge variant="primary" size="sm" className="gap-1">
                      <PlayCircle className="w-3 h-3 text-primary-400" /> In Progress ({m.progress}%)
                    </Badge>
                  )}
                  {m.status === "locked" && (
                    <Badge variant="default" size="sm" className="gap-1 text-slate-500">
                      <Lock className="w-3 h-3" /> Upcoming
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">{m.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Est. {m.hours}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      m.status === "completed"
                        ? "bg-emerald-400"
                        : m.status === "in_progress"
                        ? "bg-primary-500"
                        : "bg-transparent"
                    }`}
                    style={{ width: `${m.progress}%` }}
                  />
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {m.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-slate-300 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
