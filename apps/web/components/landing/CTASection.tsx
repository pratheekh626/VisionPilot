import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#090A10] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
        
        <div className="space-y-4">
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
            Start Your Trajectory
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Ready to discover your true career trajectory?
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
            Join engineering students systematically closing skill gaps, verifying code milestones, and locking in high-impact placements.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link href="/assessment" className="w-full sm:w-auto">
            <Button variant="gradient" size="xl" className="w-full sm:w-auto">
              Discover My Career Path <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="secondary" size="xl" className="w-full sm:w-auto">
              Launch Interactive Demo
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            No credit card required
          </span>
          <span>•</span>
            <span>5–8 minute diagnostic</span>
          <span>•</span>
          <span>100% Free for students</span>
        </div>

      </div>
    </section>
  );
}
