"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Check } from "lucide-react";

export function Hero() {
  const [activeCareer, setActiveCareer] = useState(0);

  const careers = [
    {
      title: "AI / ML Engineer",
      match: "92%",
      factors: [
        { label: "Python & Math", score: "91%" },
        { label: "Project Depth", score: "86%" },
        { label: "Industry Demand", score: "93%" },
      ],
      gap: "32% remaining",
    },
    {
      title: "Data Scientist",
      match: "87%",
      factors: [
        { label: "Statistics & SQL", score: "88%" },
        { label: "Data Modeling", score: "84%" },
        { label: "Industry Demand", score: "89%" },
      ],
      gap: "38% remaining",
    },
    {
      title: "Cloud DevOps Architect",
      match: "81%",
      factors: [
        { label: "Linux & Docker", score: "82%" },
        { label: "Infrastructure as Code", score: "79%" },
        { label: "Industry Demand", score: "91%" },
      ],
      gap: "44% remaining",
    },
  ];

  const current = careers[activeCareer];

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Typography, CTAs, Clean Metrics */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            {/* Small Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-semibold tracking-wider text-sky-400 uppercase">
              AI-Powered Career Intelligence
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-white leading-[1.12]">
              Your career<br />
              shouldn&apos;t be<br />
              a <span className="accent-gradient">guess.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
              VisionPilot analyzes your skills, aptitude, personality, communication, and experience to build an explainable path from where you are to where you want to go.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/assessment">
                <Button variant="gradient" size="xl" className="w-full sm:w-auto">
                  Discover My Career Path <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="xl" className="w-full sm:w-auto">
                  Explore Student Platform
                </Button>
              </Link>
            </div>

            {/* Clean Metrics (No floating badges, no clutter) */}
            <div className="pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">6</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Signals analyzed</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">18,400+</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Roadmap Milestones</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">4.2x</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Placement Rate</p>
              </div>
            </div>
          </div>

          {/* Right Column: Real-Looking VisionPilot Product Interface */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.1] bg-[#11121C] shadow-2xl overflow-hidden">
              
              {/* Product Window Header */}
              <div className="h-10 px-4 bg-[#161725] border-b border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="text-xs font-medium text-slate-400 ml-2">VisionPilot Career Intelligence</span>
                </div>
                <span className="text-[11px] text-sky-400 font-mono">Live Simulation</span>
              </div>

              {/* Product Window Body */}
              <div className="p-6 sm:p-7 space-y-6">
                
                {/* Predicted Career Paths */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <span>Predicted Career Paths</span>
                    <span>Confidence Fit</span>
                  </div>

                  <div className="space-y-2">
                    {careers.map((c, idx) => (
                      <button
                        key={c.title}
                        onClick={() => setActiveCareer(idx)}
                        className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between transition-all duration-150 ${
                          activeCareer === idx
                            ? "bg-white/[0.06] border-sky-500/40 text-white"
                            : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04] hover:border-white/[0.1]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-2 h-2 rounded-full ${activeCareer === idx ? "bg-sky-400" : "bg-slate-600"}`} />
                          <span className="text-sm font-medium">{c.title}</span>
                        </div>
                        <span className={`text-sm font-semibold ${activeCareer === idx ? "text-sky-400" : "text-slate-400"}`}>
                          {c.match}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Explainable Factors */}
                <div className="pt-4 border-t border-white/[0.08] space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                    Explainable Factors ({current.title})
                  </span>

                  <div className="grid grid-cols-3 gap-2.5">
                    {current.factors.map((f) => (
                      <div key={f.label} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
                        <span className="text-[11px] text-slate-400 block truncate">{f.label}</span>
                        <span className="text-sm font-bold text-white mt-1 block">{f.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skill Gap */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Skill Gap</span>
                    <span className="text-amber-400 font-semibold">{current.gap}</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full w-[68%]" />
                  </div>
                </div>

                {/* Product CTA */}
                <div className="pt-2">
                  <Link href="/dashboard" className="block">
                    <Button variant="primary" size="lg" className="w-full justify-between text-sm">
                      <span>Launch Career Assessment</span>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
