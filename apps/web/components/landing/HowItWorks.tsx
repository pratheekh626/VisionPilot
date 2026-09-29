import {
  UserCheck,
  Brain,
  Compass,
  MapPin,
  Flame,
  Users,
  Briefcase,
  Trophy,
  ArrowRight,
} from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Profile & Intake",
      desc: "Upload resume, complete personality & aptitude assessments, and verify technical competencies.",
      icon: UserCheck,
      color: "from-blue-500 to-indigo-500",
    },
    {
      step: "02",
      title: "AI Analysis",
      desc: "Feature engineering transforms 100+ data points into normalized vectors analyzed by ML ensembles.",
      icon: Brain,
      color: "from-indigo-500 to-purple-500",
    },
    {
      step: "03",
      title: "Career Prediction",
      desc: "Multi-model predictions with SHAP explainability showing why each career matches your profile.",
      icon: Compass,
      color: "from-purple-500 to-pink-500",
    },
    {
      step: "04",
      title: "Skill Gap Calc",
      desc: "Deterministic delta calculation compares your current skills with industry market requirements.",
      icon: Flame,
      color: "from-pink-500 to-rose-500",
    },
    {
      step: "05",
      title: "Dynamic Roadmap",
      desc: "Personalized milestone sequences with curated courses, GitHub projects, and verifiable milestones.",
      icon: MapPin,
      color: "from-rose-500 to-amber-500",
    },
    {
      step: "06",
      title: "Mentor Match",
      desc: "Pinecone vector search pairs you with top industry engineers for 1-on-1 code and career reviews.",
      icon: Users,
      color: "from-amber-500 to-emerald-500",
    },
    {
      step: "07",
      title: "Internship Pipeline",
      desc: "Curated internships and hackathons aligned with your current milestone skills.",
      icon: Briefcase,
      color: "from-emerald-500 to-teal-500",
    },
    {
      step: "08",
      title: "Placement Readiness",
      desc: "AI mock interviews, ATS resume optimization, and verified badges to guarantee placement success.",
      icon: Trophy,
      color: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-400">
            End-to-End Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How VisionPilot guides your entire student journey
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Eight interconnected phases transforming raw student potential into verified industry-ready talent.
          </p>
        </div>

        {/* 8-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} p-0.5 shadow-lg flex items-center justify-center`}
                  >
                    <div className="w-full h-full bg-[#121224] rounded-[10px] flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <span className="text-2xl font-black text-white/20 group-hover:text-white/40 transition-colors">
                    {item.step}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-primary-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-white/20 pointer-events-none">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pipeline summary footer pill */}
        <div className="mt-12 p-4 rounded-2xl bg-gradient-to-r from-primary-950/40 via-surface-card to-accent-950/40 border border-white/10 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-300">
            <span className="font-semibold text-white">Full Automation:</span> Each stage updates
            real-time as you complete assessments, push GitHub commits, and finish roadmap modules.
          </p>
        </div>
      </div>
    </section>
  );
}
