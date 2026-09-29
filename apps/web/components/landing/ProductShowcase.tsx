"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Compass,
  Flame,
  Route,
  BookOpen,
  FolderGit2,
  Users,
  Mic,
  GraduationCap,
  Check,
  Star,
  ArrowRight,
  Sparkles,
  Lock,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export function ProductShowcase() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#090A10]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-28">

        {/* 1. CAREER DISCOVERY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              01 — Career Discovery
            </span>
            <h3 className="text-3xl font-bold tracking-tight text-white leading-snug">
              Know what actually fits you.
            </h3>
            <p className="text-base text-slate-400 leading-relaxed">
              Before choosing a career path, VisionPilot profiles your cognitive strengths, technical depth, personality orientation, and communication baseline into a normalized match index.
            </p>
            <div className="space-y-2.5 pt-2">
              {[
                "Cognitive Aptitude & Logic (88th percentile)",
                "Big Five Personality Fit (High Conscientiousness)",
                "Verified Technical Code Foundations",
                "Real-time Industry Demand Weighting",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Check className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link href="/career">
                <Button variant="outline" size="md">
                  Explore Career Matches <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Discovery Mockup Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                <div>
                  <h4 className="text-sm font-semibold text-white">Student Diagnostic Summary</h4>
                  <span className="text-xs text-slate-400">Intake Matrix: 5 Dimensions Profiled</span>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-semibold px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                  Diagnostic Verified
                </span>
              </div>

              {/* 5 Intake Scores */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: "Personality", val: "88% Fit" },
                  { label: "Aptitude", val: "79% Score" },
                  { label: "Technical", val: "91% Depth" },
                  { label: "Communication", val: "74% Score" },
                  { label: "Interests", val: "94% Match" },
                  { label: "Profile Status", val: "87% Complete" },
                ].map((s) => (
                  <div key={s.label} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-[11px] text-slate-400 block">{s.label}</span>
                    <span className="text-sm font-bold text-white mt-0.5 block">{s.val}</span>
                  </div>
                ))}
              </div>

              {/* Resulting Career Matches */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                  Resulting Career Fit Scores
                </span>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-white">AI / ML Engineer</span>
                    <span className="text-xs text-slate-400 block">Strongest alignment with Math & Python profile</span>
                  </div>
                  <span className="text-base font-bold text-sky-400">92% Match</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.04] flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-slate-300">Data Scientist</span>
                    <span className="text-xs text-slate-500 block">High statistics fit with minor SQL gap</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-400">87% Match</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. SKILL GAP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Skill Gap Mockup Card (Left on desktop) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                <div>
                  <h4 className="text-sm font-semibold text-white">Skill Gap Analysis</h4>
                  <span className="text-xs text-slate-400">Target Role: AI / ML Engineer</span>
                </div>
                <span className="text-xs font-mono text-amber-400 font-semibold px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20">
                  32% Overall Gap
                </span>
              </div>

              {/* Skill Bars with Clear Priority */}
              <div className="space-y-4">
                {[
                  { name: "MLOps & Docker Deployment", current: 20, req: 70, gap: 50, priority: "High Priority" },
                  { name: "Deep Learning (PyTorch)", current: 45, req: 85, gap: 40, priority: "High Priority" },
                  { name: "Machine Learning Foundations", current: 72, req: 90, gap: 18, priority: "Medium" },
                  { name: "Mathematics & Statistics", current: 78, req: 85, gap: 7, priority: "Low" },
                  { name: "Python Core Programming", current: 90, req: 95, gap: 5, priority: "Low" },
                ].map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{item.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400">
                          {item.current}% / <strong className="text-white">{item.req}%</strong>
                        </span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          item.priority === "High Priority" ? "bg-red-500/15 text-red-300" : "bg-white/5 text-slate-400"
                        }`}>
                          {item.priority}
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden flex">
                      <div className="bg-sky-400 h-full rounded-full" style={{ width: `${item.current}%` }} />
                      <div className="bg-amber-500/40 h-full" style={{ width: `${item.gap}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              02 — Skill Gap Analysis
            </span>
            <h3 className="text-3xl font-bold tracking-tight text-white leading-snug">
              Know exactly what to improve.
            </h3>
            <p className="text-base text-slate-400 leading-relaxed">
              No generic suggestions. VisionPilot computes the exact differential between your verified competency and what top engineering teams currently filter for in job postings.
            </p>
            <div className="pt-2">
              <Link href="/skill-gap">
                <Button variant="outline" size="md">
                  Inspect Your Skill Gap <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* 3. ROADMAP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              03 — Milestone Roadmap
            </span>
            <h3 className="text-3xl font-bold tracking-tight text-white leading-snug">
              Turn your goal into a plan.
            </h3>
            <p className="text-base text-slate-400 leading-relaxed">
              A chronological progression sequence designed to close your skill gaps one milestone at a time. Each phase delivers verifiable code, projects, and interview readiness.
            </p>
            <div className="pt-2">
              <Link href="/roadmap">
                <Button variant="outline" size="md">
                  View Full Curriculum <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Roadmap Progression Timeline Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <h4 className="text-sm font-semibold text-white">Curriculum Progression Timeline</h4>
                <span className="text-xs text-sky-400 font-mono font-medium">8 of 12 Milestones (68%)</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { name: "Foundation: Python & Math", status: "Completed", time: "40 hrs", state: "done" },
                  { name: "Core Skills: Machine Learning", status: "Completed", time: "80 hrs", state: "done" },
                  { name: "Deep Learning & PyTorch", status: "In Progress (72%)", time: "100 hrs", state: "active" },
                  { name: "MLOps & Docker Deployment", status: "Upcoming", time: "60 hrs", state: "locked" },
                  { name: "Internship & Placement Pipeline", status: "Upcoming", time: "120 hrs", state: "locked" },
                ].map((m) => (
                  <div
                    key={m.name}
                    className={`p-3.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                      m.state === "active"
                        ? "bg-sky-500/[0.06] border-sky-500/30 text-white"
                        : m.state === "done"
                        ? "bg-white/[0.02] border-white/[0.04] text-slate-300"
                        : "bg-transparent border-white/[0.03] text-slate-500 opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {m.state === "done" ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                          ✓
                        </div>
                      ) : m.state === "active" ? (
                        <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-[10px]">
                          ●
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-white/5 text-slate-600 flex items-center justify-center text-[10px]">
                          ○
                        </div>
                      )}
                      <span className="font-semibold">{m.name}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-[11px] text-slate-400">{m.time}</span>
                      <span className={`text-[11px] font-medium ${
                        m.state === "done" ? "text-emerald-400" : m.state === "active" ? "text-sky-400" : "text-slate-500"
                      }`}>
                        {m.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. LEARNING & PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Learning Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                04 — Learning Resources
              </span>
              <h4 className="text-2xl font-bold text-white">Learn what moves you forward.</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Curated courses and technical specializations ranked strictly by how much they reduce your active skill gaps.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  { title: "Deep Learning Specialization", provider: "Coursera", time: "3 mos", match: "98%" },
                  { title: "PyTorch for Deep Learning", provider: "Udemy", time: "6 wks", match: "95%" },
                  { title: "Production MLOps Engineering", provider: "DeepLearning.AI", time: "2 mos", match: "91%" },
                ].map((c) => (
                  <div key={c.title} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{c.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{c.provider} • {c.time}</p>
                    </div>
                    <span className="text-sky-400 font-bold">{c.match} Match</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/courses">
              <Button variant="secondary" size="sm" className="w-full justify-center">
                Browse Curriculum Courses
              </Button>
            </Link>
          </div>

          {/* Projects Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                05 — Real-World Projects
              </span>
              <h4 className="text-2xl font-bold text-white">Build proof, not just certificates.</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Deploy end-to-end production systems on GitHub that prove real-world engineering capability to hiring managers.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  { title: "End-to-End MLOps Pipeline", stack: "FastAPI • Docker • MLflow", value: "+14% Gap Closed" },
                  { title: "Edge Drone Computer Vision", stack: "PyTorch • OpenCV • TensorRT", value: "+9% Gap Closed" },
                  { title: "Enterprise RAG Semantic Search", stack: "Pinecone • LangChain • Gemini", value: "+11% Gap Closed" },
                ].map((p) => (
                  <div key={p.title} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{p.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{p.stack}</p>
                    </div>
                    <span className="text-emerald-400 font-bold">{p.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/projects">
              <Button variant="secondary" size="sm" className="w-full justify-center">
                Explore Project Catalog
              </Button>
            </Link>
          </div>

        </div>

        {/* 5. MENTORS & INTERVIEWS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Mentors Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                06 — 1-on-1 Mentorship
              </span>
              <h4 className="text-2xl font-bold text-white">Get guidance when it matters.</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connect directly with engineers at Google, Flipkart, Microsoft, and Amazon for architecture reviews, resume critique, and career strategy.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  { name: "Arjun Sharma", role: "Senior ML Engineer", org: "Google DeepMind", rating: "4.9 ★" },
                  { name: "Priya Nair", role: "Data Science Lead", org: "Flipkart", rating: "4.8 ★" },
                  { name: "Rahul Verma", role: "AI Research Engineer", org: "Microsoft Research", rating: "4.7 ★" },
                ].map((m) => (
                  <div key={m.name} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{m.name}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{m.role} • {m.org}</p>
                    </div>
                    <span className="text-amber-300 font-semibold">{m.rating}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/mentors">
              <Button variant="secondary" size="sm" className="w-full justify-center">
                Browse All Mentors
              </Button>
            </Link>
          </div>

          {/* Interview & Placement Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11121C] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                07 — Placement Readiness
              </span>
              <h4 className="text-2xl font-bold text-white">Know when you&apos;re ready.</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Continuous benchmark aggregation across coding, aptitude, ATS resume score, and AI mock interview simulations.
              </p>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Composite Readiness Index</span>
                  <span className="text-xl font-bold text-emerald-400">78%</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex justify-between p-2 rounded bg-white/[0.02]">
                    <span className="text-slate-400">ATS Resume:</span>
                    <span className="font-semibold text-white">92%</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-white/[0.02]">
                    <span className="text-slate-400">Technical Depth:</span>
                    <span className="font-semibold text-white">81%</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-white/[0.02]">
                    <span className="text-slate-400">Communication:</span>
                    <span className="font-semibold text-white">76%</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-white/[0.02]">
                    <span className="text-slate-400">Mock Interview:</span>
                    <span className="font-semibold text-white">84%</span>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/placement">
              <Button variant="secondary" size="sm" className="w-full justify-center">
                View Placement Diagnostic
              </Button>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
