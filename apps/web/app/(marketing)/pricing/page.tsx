import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Student Starter",
      price: "₹0",
      period: "forever free",
      desc: "Perfect for 1st & 2nd year students discovering their core career trajectory.",
      features: [
        "1 Comprehensive Career Assessment",
        "Top 3 Career Matches with SHAP Explainability",
        "Foundational Learning Roadmap (Phase 1-3)",
        "Curated Course Recommendations",
        "Basic ATS Resume Score",
        "Community Discord Access",
      ],
      cta: "Start Free",
      variant: "secondary" as const,
      popular: false,
    },
    {
      name: "Career Pro",
      price: "₹999",
      period: "per semester",
      desc: "For pre-final and final year students aiming for high-impact tech placements.",
      features: [
        "Unlimited AI Career Re-evaluations",
        "Deep 6-Dimension XAI Analytics",
        "Full 8-Phase Dynamic Learning Roadmap",
        "3 AI Mock Interviews with Instant Rubric Feedback",
        "Advanced ATS Resume Optimization & Missing Keywords",
        "2 Mentor Review Sessions Included",
        "Direct Internship & Hackathon Feeds",
        "Placement Readiness Diagnostic & Verified Badges",
      ],
      cta: "Upgrade to Pro",
      variant: "gradient" as const,
      popular: true,
    },
    {
      name: "Campus Enterprise",
      price: "Custom",
      period: "per institution",
      desc: "For universities, colleges, and placement cells tracking batch readiness.",
      features: [
        "Full Student Batch Analytics Dashboard",
        "Department-wise Skill-Gap Heatmaps",
        "Recruiter Portal & Direct Candidate Shortlisting",
        "Dedicated Mentor Network Integration",
        "Custom College Curriculum Roadmap Alignment",
        "Placement Cell CRM & Offer Letter Tracking",
        "Dedicated Success Manager & SLA",
      ],
      cta: "Contact Campus Sales",
      variant: "secondary" as const,
      popular: false,
    },
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Transparent Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Invest in your career with clarity.
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Start completely free. Upgrade when you need active mock interviews, personalized mentor
            reviews, and advanced ATS optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-8 border flex flex-col justify-between transition-all relative ${
                p.popular
                  ? "bg-gradient-to-b from-primary-950/30 to-[#121226] border-primary-500/50 shadow-2xl shadow-primary-500/15 scale-105"
                  : "bg-white/[0.02] border-white/8 hover:border-white/15"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge variant="primary" size="md" className="uppercase font-bold tracking-wider">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{p.desc}</p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/{p.period}</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                    What&apos;s Included:
                  </span>
                  <ul className="space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Link href="/register">
                  <Button variant={p.variant} size="lg" className="w-full justify-center">
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
