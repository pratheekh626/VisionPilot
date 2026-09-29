import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Compass,
  Flame,
  Route,
  Users,
  FileText,
  Bot,
  Trophy,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function FeaturesPage() {
  const featureList = [
    {
      icon: Compass,
      title: "Career Prediction & Explainability",
      desc: "ML ensemble (Random Forest + XGBoost + Logistic Regression) evaluating 100+ normalized student dimensions with SHAP score breakdowns.",
      tag: "Core AI",
    },
    {
      icon: Flame,
      title: "Granular Skill-Gap Analysis",
      desc: "Instant matrix comparison against real-time industry job data, calculating specific skill deficits and proficiency tiers.",
      tag: "Market Intelligence",
    },
    {
      icon: Route,
      title: "Milestone-Based Learning Roadmaps",
      desc: "Dynamic roadmap sequencing courses, GitHub repos, and deployment challenges that update as you complete milestones.",
      tag: "Personalized",
    },
    {
      icon: Users,
      title: "1-on-1 Mentor Marketplace",
      desc: "Vector-matched mentorship with Senior ML Engineers and Engineering Leads from Google, Flipkart, Microsoft, and Amazon.",
      tag: "Mentorship",
    },
    {
      icon: FileText,
      title: "ATS Resume Optimization",
      desc: "Natural language parsing, keyword density scoring, and missing project identification tailored to your target career.",
      tag: "Career Tools",
    },
    {
      icon: Bot,
      title: "AI Career Assistant Copilot",
      desc: "Conversational career counselor backed by your personal roadmap context, SLM/LLM reasoning, and industry trends.",
      tag: "Copilot",
    },
    {
      icon: Trophy,
      title: "AI Mock Interviews",
      desc: "Realistic role-specific simulated interviews with instant rubric evaluation, DSA test scoring, and actionable feedback.",
      tag: "Interview Prep",
    },
    {
      icon: Award,
      title: "Placement Readiness Scoring",
      desc: "Continuous composite score across coding, aptitude, communication, and resume to guarantee placement success.",
      tag: "Placement",
    },
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Platform Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Complete Career Intelligence Suite
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Every tool an engineering student needs to transition from uncertainty to a high-impact
            tech career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureList.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-primary-500/30 hover:bg-white/[0.05] transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-primary-500/15 border border-primary-500/25 flex items-center justify-center text-primary-400">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="primary" size="sm">
                    {f.tag}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{f.title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{f.desc}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <Link href="/dashboard" className="text-xs text-primary-400 hover:text-primary-300 font-semibold flex items-center gap-1">
                  Launch in Dashboard <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
