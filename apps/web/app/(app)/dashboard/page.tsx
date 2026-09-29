"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  mockCareerRecommendations,
  mockCourses,
  mockMentors,
  mockRecentActivity,
  mockSkillGap,
  mockUser,
} from "@/lib/mock-data";
import { readDiagnosticResult } from "@/lib/assessment/storage";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Flame,
  FolderGit2,
  Lock,
  Mic,
  Route,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

type RecommendationTab = "courses" | "projects" | "mentors" | "internships";
type JourneyStage = "Profile" | "Assessment" | "Career Match" | "Skill Gap" | "Plan";

const journeyStages: { name: JourneyStage; description: string; href: string }[] = [
  { name: "Profile", description: "Build your student profile and add your academic foundations.", href: "/profile" },
  { name: "Assessment", description: "Complete the diagnostic to personalize your career intelligence.", href: "/assessment" },
  { name: "Career Match", description: "Explore explainable career recommendations based on your strengths.", href: "/career" },
  { name: "Skill Gap", description: "See the highest-impact skills to build for your target career.", href: "/skill-gap" },
  { name: "Plan", description: "Follow your learning roadmap through to placement readiness.", href: "/roadmap" },
];

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

function subscribeToDiagnostic(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getDiagnosticSnapshot() {
  return Boolean(readDiagnosticResult());
}

function ProgressRing({ value, label }: { value: number; label: string }) {
  const reducedMotion = useReducedMotion();
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative grid h-36 w-36 shrink-0 place-items-center" aria-label={`${label}: ${value}%`}>
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
        <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="8" />
        <motion.circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="url(#career-ring-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - value / 100) }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="career-ring-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#818CF8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <motion.p
          className="text-3xl font-semibold tracking-tight text-white"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          {value}%
        </motion.p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">{label}</p>
      </div>
    </div>
  );
}

function DashboardPage() {
  const hasDiagnostic = useSyncExternalStore<boolean | null>(subscribeToDiagnostic, getDiagnosticSnapshot, () => null);
  const [activeTab, setActiveTab] = useState<RecommendationTab>("courses");
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<JourneyStage>("Skill Gap");
  const [progressPanel, setProgressPanel] = useState<"xp" | "streak" | "level" | null>(null);
  const reduceMotion = useReducedMotion();
  const topCareer = mockCareerRecommendations[0];

  if (hasDiagnostic === null) {
    return <div className="mx-auto max-w-5xl animate-pulse py-8" aria-label="Loading dashboard"><div className="h-9 w-64 rounded-lg bg-white/[0.06]" /><div className="mt-8 h-56 rounded-3xl bg-white/[0.04]" /><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">{Array.from({ length: 5 }, (_, index) => <div key={index} className="h-28 rounded-2xl bg-white/[0.04]" />)}</div></div>;
  }

  if (!hasDiagnostic) {
    const lockedModules = ["Career Match", "Skill Gap", "Roadmap", "Mentors", "Placement", "Verified Badges"];
    return (
      <motion.div
        className="mx-auto max-w-5xl space-y-9 py-8 sm:py-12"
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeIn} className="max-w-3xl space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">Student workspace</span>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Welcome to VisionPilot.</h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Your career trajectory starts here. Complete the diagnostic and we&apos;ll turn your signals into a personalized career intelligence profile.
          </p>
        </motion.div>

        <motion.section variants={fadeIn} className="relative overflow-hidden rounded-3xl border border-sky-400/20 bg-[#111522] p-6 sm:p-9">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-sky-500/[0.08] blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-sky-300"><Sparkles className="h-4 w-4" /> Your matches are waiting</div>
              <div>
                <h2 className="text-2xl font-semibold text-white sm:text-3xl">Unlock your career map</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">The assessment powers your career matches, skill gaps, roadmap and readiness score. It takes about 5–8 minutes and is free.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500"><span>7 dimensions</span><span aria-hidden="true">·</span><span>Personalized recommendations</span><span aria-hidden="true">·</span><span>No account setup required</span></div>
            </div>
            <Link href="/assessment" className="shrink-0">
              <Button variant="gradient" size="lg" className="group">Start assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
            </Link>
          </div>
          <div className="relative mt-8 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-3">
            {lockedModules.map((module, index) => (
              <div key={module} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs text-slate-500">
                {index < 2 ? <CircleHelp className="h-4 w-4 text-slate-600" /> : <Lock className="h-4 w-4 text-slate-600" />}
                <span>{module}</span><span className="ml-auto text-[9px] uppercase tracking-wider">Locked</span>
              </div>
            ))}
          </div>
          <p className="relative mt-4 text-[11px] text-slate-500">No recommendation, score, streak, milestone, or achievement is created until your diagnostic is complete.</p>
        </motion.section>
      </motion.div>
    );
  }

  const metricDetails: Record<string, { title: string; text: string; href: string; action: string }> = {
    "Career Progress": { title: "Your career journey is moving forward", text: "You have completed 8 of 12 roadmap milestones, with Deep Learning in progress.", href: "/roadmap", action: "View roadmap" },
    "Career Fit": { title: "AI / ML Engineer is your strongest match", text: "Technical skills, career interests, and market demand contribute most to this recommendation.", href: "/career", action: "Explore career match" },
    "Skill Gap Deficit": { title: "MLOps is your biggest opportunity", text: "Your largest remaining gap is in deployment skills such as Docker and MLflow.", href: "/skill-gap", action: "Inspect skill gaps" },
    "Roadmap Milestones": { title: "Phase 5 is in progress", text: "Continue Deep Learning Architectures & PyTorch, then move into MLOps and deployment.", href: "/roadmap", action: "Continue roadmap" },
    "Placement Readiness": { title: "Your placement readiness is building", text: "Resume quality, interview practice, and project depth are the next areas to strengthen.", href: "/placement", action: "View placement readiness" },
  };

  const metricCards = [
    { label: "Career Progress", value: "72%", note: "+4% this month", tone: "text-white", icon: Route, fill: 72 },
    { label: "Career Fit", value: `${topCareer.matchScore}%`, note: topCareer.title, tone: "text-sky-300", icon: Target, fill: topCareer.matchScore },
    { label: "Skill Gap Deficit", value: `${mockSkillGap.overallGap}%`, note: "Remaining to close", tone: "text-amber-300", icon: Flame, fill: 100 - mockSkillGap.overallGap },
    { label: "Roadmap Milestones", value: "8 / 12", note: "Phase 5 in progress", tone: "text-white", icon: Check, fill: 67 },
    { label: "Placement Readiness", value: "78%", note: "Placement Ready", tone: "text-emerald-300", icon: Award, fill: 78 },
  ];

  const currentStage = journeyStages.find((stage) => stage.name === activeStage) ?? journeyStages[3];

  return (
    <motion.div
      className="space-y-7 pb-16 sm:space-y-9"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
    >
      <motion.header variants={fadeIn} className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-400"><span>Student command center</span><span className="text-slate-700">/</span><span className="text-slate-500">Tuesday, 29 September</span></div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Welcome back, {mockUser.name} <span aria-hidden="true">👋</span></h1>
          <p className="mt-2 text-sm text-slate-400">Your next best step is clear. Keep building toward <strong className="font-medium text-slate-200">AI / ML Engineer</strong>.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {([
            ["xp", <Zap key="icon" className="h-3.5 w-3.5 text-amber-300" />, "340 XP"],
            ["streak", <Flame key="icon" className="h-3.5 w-3.5 text-orange-300" />, "7-Day Streak"],
            ["level", <Trophy key="icon" className="h-3.5 w-3.5 text-violet-300" />, "Level 7 — Builder"],
          ] as const).map(([id, icon, label]) => (
            <button key={id} onClick={() => setProgressPanel(progressPanel === id ? null : id)} aria-expanded={progressPanel === id} className="group inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-[11px] font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
              {icon}<span>{label}</span><ChevronRight className={`h-3 w-3 text-slate-600 transition-transform ${progressPanel === id ? "rotate-90" : "group-hover:translate-x-0.5"}`} />
            </button>
          ))}
          <Link href="/roadmap"><Button variant="gradient" size="md" className="group">Resume Roadmap <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></Button></Link>
          <Link href="/ai-assistant"><Button variant="secondary" size="md" className="gap-1.5"><Sparkles className="h-4 w-4 text-sky-400" /> Ask Copilot</Button></Link>
        </div>
      </motion.header>

      <AnimatePresence initial={false}>
        {progressPanel && (
          <motion.section key={progressPanel} initial={reduceMotion ? false : { opacity: 0, height: 0, y: -6 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, height: 0, y: -6 }} className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111522]">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">{progressPanel === "xp" ? "Builder progression" : progressPanel === "streak" ? "Weekly learning streak" : "Level progression"}</p>
                <p className="mt-1 text-sm text-white">{progressPanel === "xp" ? "340 of 500 XP toward Level 8" : progressPanel === "streak" ? "You have learned every day this week. Keep your momentum going." : "Level 7 — Builder. Complete milestones to unlock the next level."}</p>
              </div>
              {progressPanel === "streak" ? (
                <div className="flex gap-2" aria-label="Weekly streak: seven days active">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={`${day}-${index}`} className="grid h-8 w-8 place-items-center rounded-full border border-orange-400/20 bg-orange-400/10 text-[10px] font-semibold text-orange-200">{index < 6 ? <Check className="h-3.5 w-3.5" /> : day}</span>)}</div>
              ) : (
                <div className="w-full max-w-xs"><div className="mb-1.5 flex justify-between text-[10px] text-slate-400"><span>{progressPanel === "xp" ? "340 / 500 XP" : "Level 7 progress"}</span><span>68%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]"><motion.div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" initial={{ width: 0 }} animate={{ width: "68%" }} transition={{ duration: reduceMotion ? 0 : 0.7 }} /></div></div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.section variants={fadeIn} className="grid gap-4 xl:grid-cols-[1.45fr_0.8fr]">
        <div className="relative overflow-hidden rounded-[1.6rem] border border-sky-400/15 bg-[#111522] p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-indigo-500/[0.07] blur-3xl" />
          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="min-w-0 space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300"><Sparkles className="h-3.5 w-3.5" /> Your career direction</div>
              <div><h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{topCareer.title}</h2><p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">A strong match across technical skills, career interests, and industry demand. See how each signal contributes to your result.</p></div>
              <Link href="/career" className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 transition hover:text-white">Explore career match <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></Link>
            </div>
            <ProgressRing value={topCareer.matchScore} label="Career match" />
          </div>
          <div className="relative mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/[0.07] pt-5 sm:grid-cols-4">
            {Object.entries(topCareer.xaiScores).slice(0, 4).map(([name, score]) => {
              const title = name.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase()).replace("Technical Skills", "Skills").replace("Career Interest", "Interests").replace("Personality Fit", "Personality").replace("Academic Profile", "Academics");
              return <div key={name}><div className="mb-1.5 flex items-center justify-between gap-2 text-[10px]"><span className="truncate text-slate-400">{title}</span><span className="font-semibold text-slate-200">{score}%</span></div><div className="h-1 overflow-hidden rounded-full bg-white/[0.07]"><motion.div className="h-full rounded-full bg-sky-400/80" initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.1 }} /></div></div>;
            })}
          </div>
        </div>

        <aside className="relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#10131e] p-5 sm:p-6">
          <div className="absolute left-0 top-7 h-12 w-px bg-gradient-to-b from-sky-400 to-transparent" />
          <div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-violet-300"><Sparkles className="h-3.5 w-3.5" /> VisionPilot insight</div><h3 className="mt-4 text-lg font-semibold leading-snug text-white">Your strongest alignment is with AI/ML Engineering.</h3><p className="mt-2 text-xs leading-relaxed text-slate-400">Your analytical profile and technical foundations create a strong starting point. Close the biggest gap next to strengthen your readiness.</p>
            <div className="mt-5 space-y-2">{["Machine Learning", "System Design", "Deep Learning"].map((skill, index) => <Link key={skill} href="/skill-gap" className="flex items-center gap-3 rounded-lg py-1.5 text-xs text-slate-300 transition hover:translate-x-1 hover:text-white"><span className={`h-1.5 w-1.5 rounded-full ${index === 0 ? "bg-amber-300" : "bg-sky-400/70"}`} />{skill}<ArrowRight className="ml-auto h-3 w-3 text-slate-600" /></Link>)}</div>
          </div>
          <Link href="/skill-gap" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-white">View skill gap <ArrowRight className="h-3.5 w-3.5" /></Link>
        </aside>
      </motion.section>

      <motion.section variants={fadeIn} aria-label="Career progress metrics" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {metricCards.map(({ label, value, note, tone, icon: Icon, fill }, index) => (
          <motion.div key={label} whileHover={reduceMotion ? undefined : { y: -3 }} className={`group relative min-h-32 overflow-hidden rounded-2xl border p-4 text-left transition-colors ${expandedMetric === label ? "border-sky-400/35 bg-[#141a29]" : "border-white/[0.07] bg-[#10131d] hover:border-white/[0.15] hover:bg-[#131722]"}`}>
            <button type="button" onClick={() => setExpandedMetric(expandedMetric === label ? null : label)} aria-expanded={expandedMetric === label} className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
            <div className="flex items-center justify-between"><span className="text-[10px] font-medium text-slate-400">{label}</span><Icon className={`h-3.5 w-3.5 ${tone}`} /></div>
            <p className={`mt-3 text-2xl font-semibold tracking-tight ${tone}`}>{value}</p>
            <p className="mt-1 truncate text-[10px] text-slate-500">{note}</p>
            <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-white/[0.05]"><motion.div className={`h-full rounded-full ${label === "Skill Gap Deficit" ? "bg-amber-300/70" : label === "Placement Readiness" ? "bg-emerald-300/70" : "bg-sky-300/70"}`} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: reduceMotion ? 0 : 0.75, delay: index * 0.07 }} /></div>
            </button>
            <AnimatePresence initial={false}>{expandedMetric === label && <motion.div initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={reduceMotion ? undefined : { opacity: 0, height: 0 }} className="overflow-hidden"><p className="mt-3 border-t border-white/[0.08] pt-3 text-[10px] leading-relaxed text-slate-300">{metricDetails[label].text}</p><Link href={metricDetails[label].href} onClick={(event) => event.stopPropagation()} className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-sky-300">{metricDetails[label].action}<ArrowRight className="h-3 w-3" /></Link></motion.div>}</AnimatePresence>
            <span className="sr-only">Click to view details</span>
          </motion.div>
        ))}
      </motion.section>

      <motion.section variants={fadeIn} className="overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#10131d]">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] px-5 py-5 sm:flex-row sm:items-end sm:px-7">
          <div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300"><Route className="h-3.5 w-3.5" /> Your learning path</div><h2 className="mt-2 text-xl font-semibold text-white">One step at a time, toward the role you want.</h2><p className="mt-1 text-xs text-slate-500">Select a stage to see what it unlocks.</p></div>
          <Link href="/roadmap" className="inline-flex items-center gap-1 self-start text-xs font-medium text-sky-300 hover:text-white sm:self-auto">View All Milestones <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_0.78fr]">
          <div className="relative flex flex-col gap-2 md:flex-row md:items-start md:gap-0">
            <div className="absolute bottom-8 left-[15px] top-8 w-px bg-white/[0.08] md:bottom-auto md:left-8 md:right-8 md:top-[17px] md:h-px md:w-auto" />
            <motion.div className="absolute left-[15px] top-8 w-px origin-top bg-sky-400/70 md:left-8 md:top-[17px] md:h-px md:w-[62%] md:origin-left" initial={{ scaleY: 0, scaleX: 0 }} animate={{ scaleY: 1, scaleX: 1 }} transition={{ duration: reduceMotion ? 0 : 0.9 }} />
            {journeyStages.map((stage, index) => {
              const stageStatus = index < 3 ? "complete" : index === 3 ? "current" : "locked";
              const selected = activeStage === stage.name;
              return <button type="button" key={stage.name} onClick={() => setActiveStage(stage.name)} aria-pressed={selected} className="group relative z-[1] flex min-h-14 items-center gap-3 rounded-xl px-1 py-2 text-left md:min-h-0 md:flex-1 md:flex-col md:items-start md:gap-3 md:px-0 md:py-0">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${stageStatus === "complete" ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-300" : stageStatus === "current" ? "border-sky-300/50 bg-sky-300/15 text-sky-200 shadow-[0_0_24px_rgba(56,189,248,.16)]" : "border-white/10 bg-[#10131d] text-slate-600"} ${selected ? "ring-2 ring-sky-300/20 ring-offset-2 ring-offset-[#10131d]" : "group-hover:border-sky-300/40"}`}>{stageStatus === "complete" ? <Check className="h-3.5 w-3.5" /> : stageStatus === "locked" ? <Lock className="h-3 w-3" /> : <span className="h-2 w-2 rounded-full bg-sky-300" />}</span>
                <span className="md:pr-2"><span className={`block text-xs font-medium ${selected ? "text-white" : stageStatus === "locked" ? "text-slate-500" : "text-slate-300"}`}>{stage.name}</span><span className="mt-1 block text-[9px] text-slate-600">{stageStatus === "complete" ? "Complete" : stageStatus === "current" ? "In progress" : "Upcoming"}</span></span>
              </button>;
            })}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activeStage} initial={reduceMotion ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -8 }} transition={{ duration: reduceMotion ? 0 : 0.18 }} className="rounded-2xl border border-sky-300/10 bg-sky-300/[0.035] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3"><div><span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-sky-300">Selected stage</span><h3 className="mt-1 text-sm font-semibold text-white">{currentStage.name}</h3></div><span className="rounded-full border border-sky-300/15 bg-sky-300/[0.06] px-2 py-1 text-[9px] font-medium text-sky-200">{activeStage === "Skill Gap" ? "Current stage" : activeStage === "Plan" ? "Next up" : "Journey"}</span></div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-400">{currentStage.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="text-[10px] text-slate-500">Current roadmap: <strong className="font-medium text-slate-300">Phase 5 · Deep Learning</strong></span><Link href={currentStage.href} className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-300 hover:text-white">Open stage <ArrowRight className="h-3 w-3" /></Link></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      <motion.section variants={fadeIn} className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[1.6rem] border border-white/[0.08] bg-[#10131d] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-amber-200"><Target className="h-3.5 w-3.5" /> Skill gap focus</div><h2 className="mt-2 text-lg font-semibold text-white">Close the highest-impact gap</h2></div><Link href="/skill-gap" className="text-[10px] font-medium text-sky-300 hover:text-white">View analysis <ArrowRight className="inline h-3 w-3" /></Link></div>
          <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4"><div className="flex flex-wrap items-baseline justify-between gap-2"><div><p className="text-sm font-medium text-white">Machine Learning</p><p className="mt-1 text-[10px] text-slate-500">Largest opportunity in {mockSkillGap.targetCareer}</p></div><span className="text-lg font-semibold text-amber-200">42% <span className="text-[10px] font-normal text-slate-500">→ 75% target</span></span></div><div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/[0.07]"><motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-400/80 to-sky-400/80" initial={{ width: 0 }} animate={{ width: "42%" }} transition={{ duration: reduceMotion ? 0 : 0.85 }} /><span className="absolute inset-y-[-2px] left-[75%] w-px bg-white/60" /></div><div className="mt-2 flex justify-between text-[9px] text-slate-600"><span>Your current level</span><span>Career requirement</span></div></div>
          <div className="mt-4 space-y-3">{[{ name: "Python", value: 90 }, { name: "Machine Learning", value: 42 }, { name: "System Design", value: 28 }, { name: "Deep Learning", value: 35 }].map((skill) => <Link href="/skill-gap" key={skill.name} className="group flex items-center gap-3 text-[10px]"><span className="w-28 shrink-0 text-slate-400 transition group-hover:text-white">{skill.name}</span><span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]"><motion.span className={`block h-full rounded-full ${skill.value < 45 ? "bg-amber-300/80" : "bg-sky-300/80"}`} initial={{ width: 0 }} animate={{ width: `${skill.value}%` }} transition={{ duration: reduceMotion ? 0 : 0.7 }} /></span><span className="w-8 text-right font-medium text-slate-300">{skill.value}%</span></Link>)}</div>
        </div>

        <div className="relative overflow-hidden rounded-[1.6rem] border border-emerald-300/10 bg-[#10151a] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-emerald-200"><Award className="h-3.5 w-3.5" /> Placement readiness</div><h2 className="mt-2 text-lg font-semibold text-white">You&apos;re building real readiness.</h2></div><span className="text-2xl font-semibold text-emerald-200">78<span className="text-sm">%</span></span></div>
          <p className="mt-1 text-[11px] text-slate-500">Keep strengthening your profile across each dimension.</p>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4">{[{ label: "Technical", value: 82 }, { label: "Projects", value: 81 }, { label: "Resume", value: 71 }, { label: "Interview", value: 55 }].map((item) => <div key={item.label}><div className="mb-1.5 flex justify-between text-[10px]"><span className="text-slate-400">{item.label}</span><span className="text-slate-200">{item.value}%</span></div><div className="h-1 overflow-hidden rounded-full bg-white/[0.07]"><motion.div className="h-full rounded-full bg-emerald-300/75" initial={{ width: 0 }} animate={{ width: `${item.value}%` }} transition={{ duration: reduceMotion ? 0 : 0.8 }} /></div></div>)}</div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4"><p className="text-[10px] text-slate-400">Next improvement: <span className="text-white">Interview preparation</span></p><Link href="/interview" className="shrink-0 text-[10px] font-semibold text-emerald-200 hover:text-white">Practice now <ArrowRight className="inline h-3 w-3" /></Link></div>
        </div>
      </motion.section>

      <motion.section variants={fadeIn} className="grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
        <div className="rounded-[1.6rem] border border-white/[0.08] bg-[#10131d] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><div className="text-[10px] font-semibold uppercase tracking-[0.17em] text-sky-300">Recommended next actions</div><h2 className="mt-2 text-lg font-semibold text-white">Your next best moves</h2></div><Sparkles className="h-4 w-4 text-sky-300" /></div>
          <div className="mt-4 space-y-2">
            {[
              { n: "01", title: "Take the 8-minute career assessment", desc: "Unlock explainable matches and your personalized path.", action: "Start", href: "/assessment", icon: Target, priority: true },
              { n: "02", title: "Add a bridging course to your roadmap", desc: "Build momentum on the highest-priority skill gap.", action: "Browse", href: "/courses", icon: BookOpen },
              { n: "03", title: "Run an ATS analysis on your resume", desc: "See your score, strengths, and missing keywords.", action: "Analyze", href: "/resume", icon: Briefcase },
              { n: "04", title: "Practice a mock interview", desc: "Build confidence with a role-specific session.", action: "Practice", href: "/interview", icon: Mic },
            ].map((item) => <Link key={item.n} href={item.href} className={`group flex items-center gap-3 rounded-xl border p-3 transition-all hover:translate-x-0.5 hover:border-sky-300/20 hover:bg-white/[0.035] ${item.priority ? "border-sky-300/15 bg-sky-300/[0.035]" : "border-white/[0.055] bg-transparent"}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${item.priority ? "bg-sky-300/10 text-sky-300" : "bg-white/[0.04] text-slate-400"}`}><item.icon className="h-3.5 w-3.5" /></span><span className="min-w-0 flex-1"><span className="flex items-center gap-2"><span className="text-[9px] font-mono text-slate-600">{item.n}</span><span className="truncate text-[11px] font-medium text-slate-200">{item.title}</span></span><span className="mt-1 block truncate text-[9px] text-slate-500">{item.desc}</span></span><span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 text-[9px] text-slate-300 transition group-hover:border-sky-300/20 group-hover:text-white">{item.action}<ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" /></span></Link>)}
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-white/[0.08] bg-[#10131d] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-center"><div><div className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">Personalized recommendations</div><h2 className="mt-2 text-lg font-semibold text-white">Recommended For You</h2></div><div role="tablist" aria-label="Recommendation type" className="flex max-w-full gap-1 overflow-x-auto rounded-lg border border-white/[0.06] bg-white/[0.02] p-1">{([{ id: "courses", label: "Courses", icon: BookOpen }, { id: "projects", label: "Projects", icon: FolderGit2 }, { id: "mentors", label: "Mentors", icon: Users }, { id: "internships", label: "Internships", icon: Briefcase }] as const).map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-medium transition ${activeTab === tab.id ? "bg-white/[0.09] text-white" : "text-slate-500 hover:text-white"}`}><tab.icon className="h-3 w-3" /><span>{tab.label}</span></button>)}</div></div>
          <AnimatePresence mode="wait" initial={false}><motion.div key={activeTab} initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -4 }} transition={{ duration: reduceMotion ? 0 : 0.16 }} className="grid gap-3 pt-4 sm:grid-cols-2">
            {activeTab === "courses" && mockCourses.slice(0, 2).map((course) => <article key={course.id} className="flex min-h-36 flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.015] p-4 transition hover:border-white/[0.13]"><div><div className="flex items-center justify-between text-[10px]"><span className="font-semibold text-sky-300">{course.relevance}% Match</span><span className="text-slate-500">{course.duration}</span></div><h3 className="mt-2 text-xs font-semibold text-white">{course.title}</h3><p className="mt-1 text-[10px] text-slate-500">{course.provider} · {course.instructor}</p></div><Link href="/courses" className="mt-3"><Button variant="secondary" size="sm" className="h-8 w-full text-[10px]">View Course</Button></Link></article>)}
            {activeTab === "projects" && [{ title: "End-to-End MLOps Pipeline", stack: "FastAPI · Docker · MLflow", gap: "+14% Gap Closed" }, { title: "Enterprise RAG Search Engine", stack: "Pinecone · LangChain · Gemini", gap: "+11% Gap Closed" }].map((project) => <article key={project.title} className="flex min-h-36 flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.015] p-4"><div><span className="text-[10px] font-semibold text-emerald-300">{project.gap}</span><h3 className="mt-2 text-xs font-semibold text-white">{project.title}</h3><p className="mt-1 text-[10px] text-slate-500">{project.stack}</p></div><Link href="/projects" className="mt-3"><Button variant="secondary" size="sm" className="h-8 w-full text-[10px]">Start Project</Button></Link></article>)}
            {activeTab === "mentors" && mockMentors.slice(0, 2).map((mentor) => <article key={mentor.id} className="flex min-h-36 flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.015] p-4"><div><div className="flex justify-between text-[10px]"><span className="font-semibold text-amber-200">{mentor.rating} ★</span><span className="text-slate-500">{mentor.company}</span></div><h3 className="mt-2 text-xs font-semibold text-white">{mentor.name}</h3><p className="mt-1 text-[10px] text-slate-500">{mentor.title}</p></div><Link href="/mentors" className="mt-3"><Button variant="secondary" size="sm" className="h-8 w-full text-[10px]">Book Session</Button></Link></article>)}
            {activeTab === "internships" && [{ role: "Machine Learning Intern", company: "Swiggy", stipend: "₹45,000 / mo", match: "94% Match" }, { role: "Computer Vision Researcher Intern", company: "Qualcomm", stipend: "₹55,000 / mo", match: "89% Match" }].map((internship) => <article key={internship.role} className="flex min-h-36 flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.015] p-4"><div><span className="text-[10px] font-semibold text-sky-300">{internship.match}</span><h3 className="mt-2 text-xs font-semibold text-white">{internship.role}</h3><p className="mt-1 text-[10px] text-slate-500">{internship.company} · {internship.stipend}</p></div><Link href="/internships" className="mt-3"><Button variant="secondary" size="sm" className="h-8 w-full text-[10px]">Apply Now</Button></Link></article>)}
          </motion.div></AnimatePresence>
        </div>
      </motion.section>

      <motion.section variants={fadeIn} className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.07] bg-[#10131d] p-5"><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400"><Clock3 className="h-3.5 w-3.5 text-sky-300" /> Upcoming Tasks</div><div className="mt-4 space-y-1">{[{ task: "Complete PyTorch ConvNet Quiz", due: "Today, 6:00 PM", done: false }, { task: "1-on-1 Session with Arjun Sharma", due: "Tomorrow, 4:00 PM", done: false }, { task: "Push Dockerfile for MLOps project", due: "Thursday", done: false }, { task: "Aptitude Section 3 Test", due: "Done ✓", done: true }].map((task) => <div key={task.task} className={`flex items-start justify-between gap-3 border-b border-white/[0.04] py-2.5 text-[10px] ${task.done ? "text-slate-600" : "text-slate-300"}`}><span className={task.done ? "line-through" : ""}>{task.task}</span><span className="shrink-0 text-[9px] text-slate-600">{task.due}</span></div>)}</div></div>

        <div className="rounded-2xl border border-white/[0.07] bg-[#10131d] p-5"><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400"><Trophy className="h-3.5 w-3.5 text-amber-300" /> Verified Achievements</div><Link href="/badges" className="text-[10px] text-sky-300 hover:text-white">All Badges</Link></div><div className="mt-4 space-y-2">{[{ emoji: "🐍", title: "Python Foundations", detail: "Verified by Diagnostic #189" }, { emoji: "🚀", title: "Project Builder", detail: "2 Repositories Deployed" }].map((item) => <div key={item.title} className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.015] p-3"><span className="text-lg">{item.emoji}</span><div><p className="text-[11px] font-medium text-white">{item.title}</p><p className="mt-1 text-[9px] text-slate-500">{item.detail}</p></div></div>)}</div></div>

        <div className="rounded-2xl border border-white/[0.07] bg-[#10131d] p-5"><div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">Recent Activity</div><div className="mt-4 space-y-3">{mockRecentActivity.slice(0, 3).map((activity) => <div key={activity.id} className="flex items-start gap-2.5"><span className="text-sm">{activity.icon}</span><div><p className="text-[10px] leading-relaxed text-slate-300">{activity.text}</p><span className="mt-1 block text-[9px] text-slate-600">{activity.time}</span></div></div>)}</div></div>
      </motion.section>

      <motion.div variants={fadeIn} className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4 text-[10px] text-slate-600"><span>VisionPilot career intelligence</span><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Demo workspace</span></motion.div>
    </motion.div>
  );
}

export default DashboardPage;