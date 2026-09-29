import { HelpCircle, Shuffle, AlertCircle, Target, Route, UserCheck } from "lucide-react";

export function ProblemSolution() {
  const problems = [
    {
      icon: HelpCircle,
      title: "Career Guesswork",
      desc: "Choosing domains based on campus rumors or fleeting hype, leading to mid-degree burnout.",
    },
    {
      icon: Shuffle,
      title: "Random Learning",
      desc: "Endless disconnected tutorial playlists without a systematic skill-gap progression.",
    },
    {
      icon: AlertCircle,
      title: "Placement Readiness Gap",
      desc: "High theoretical GPA with unoptimized ATS resumes and no mock interview validation.",
    },
  ];

  const solutions = [
    {
      icon: Target,
      title: "Scientific Career Discovery",
      desc: "Multi-model evaluation synthesizing coding aptitude, academic profile, and market demand.",
    },
    {
      icon: Route,
      title: "Milestone-Driven Roadmaps",
      desc: "Structured paths prioritizing courses and deployed GitHub projects by skill-gap impact.",
    },
    {
      icon: UserCheck,
      title: "Direct Mentor + Placement Nexus",
      desc: "1-on-1 industry mentorship, AI mock interviews, and verified skill badges for top employers.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#090A10]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4 mb-16 sm:mb-20">
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
            The Paradigm Shift
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Stop guessing your future.<br />
            Engineer it with data.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Traditional career counseling is generic and outdated. VisionPilot replaces static advice with continuous, explainable AI intelligence.
          </p>
        </div>

        {/* Two Visually Distinct Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Panel: How Most Students Prepare */}
          <div className="p-8 sm:p-10 rounded-2xl bg-[#0F1019] border border-white/[0.06] flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-red-400/90">
                  The Status Quo
                </span>
                <h3 className="text-xl font-bold text-white">How Most Students Prepare</h3>
              </div>

              <div className="space-y-4">
                {problems.map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1">
                    <div className="flex items-center gap-2.5">
                      <item.icon className="w-4 h-4 text-red-400 shrink-0" />
                      <h4 className="text-sm font-semibold text-slate-200">{item.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pl-6.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] text-xs text-slate-500">
              Typical outcome: Misaligned career starts and wasted semesters in trial-and-error.
            </div>
          </div>

          {/* Right Panel: The VisionPilot Approach */}
          <div className="p-8 sm:p-10 rounded-2xl bg-[#111322] border border-sky-500/20 shadow-xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  The VisionPilot Approach
                </span>
                <h3 className="text-xl font-bold text-white">Continuous Career Intelligence</h3>
              </div>

              <div className="space-y-4">
                {solutions.map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="flex items-center gap-2.5">
                      <item.icon className="w-4 h-4 text-sky-400 shrink-0" />
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-6.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] text-xs text-sky-300/80 font-medium">
              Typical outcome: Proven placement readiness, verified portfolio, and 4.2x interview conversion.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
