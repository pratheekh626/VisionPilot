import Link from "next/link";
import { notFound } from "next/navigation";

import { Header, Footer } from "@/components/chrome";
import { SkillRadarChart } from "@/components/skill-radar-chart";
import { Badge, Card, Input, buttonStyles } from "@/components/ui";
import {
  adminModules,
  buildRadarData,
  communityChannels,
  hiringSteps,
  pricingPlans,
  reportHighlights,
  roadmapPreview,
} from "@/data/vision-pilot";

const pageCopy = {
  demo: {
    badge: "Platform Demo",
    title: "Vision Pilot demo storyboard",
    description:
      "Use this route to walk judges, investors, or teammates through the core journey from landing to roadmap and hiring.",
  },
  pricing: {
    badge: "Premium",
    title: "Plans for every stage",
    description:
      "Basic, Pro, and Elite tiers keep the business model clear while expanding into mentor and hiring features.",
  },
  reports: {
    badge: "Reports and Analytics",
    title: "Skill report, market insights, and progress clarity",
    description:
      "Radar charts, report cards, and analytics modules explain what the platform measured and why it matters.",
  },
  roadmap: {
    badge: "Adaptive Roadmap",
    title: "Current position, skill gaps, projects, and milestone tests",
    description:
      "The roadmap turns assessment output into practical sequencing, tracking, and retest-based adaptation.",
  },
  community: {
    badge: "Vision Hub",
    title: "Channels, badges, mentors, and project collaboration",
    description:
      "Community features keep users engaged after the first report by giving them momentum, identity, and support.",
  },
  hiring: {
    badge: "Vision Hiring",
    title: "Hiring pathways unlock after proven skill milestones",
    description:
      "Advanced tests, resume proof, and readiness tracking bridge the gap between learning and opportunity.",
  },
  profile: {
    badge: "Profile",
    title: "Portfolio, preferences, subscriptions, and milestones",
    description:
      "A single profile pulls together uploads, domain history, roadmap progress, and premium access.",
  },
  admin: {
    badge: "Admin Panel",
    title: "Moderation, templates, analytics, and platform governance",
    description:
      "Admins need visibility across safety, subscriptions, assessments, mentors, and content moderation.",
  },
  "sign-in": {
    badge: "Sign In",
    title: "Welcome back",
    description:
      "Email and Google auth entry points connect to Supabase Auth and session management.",
  },
  "sign-up": {
    badge: "Sign Up",
    title: "Create your Vision Pilot account",
    description:
      "A fast auth experience keeps the landing page conversion path clean and focused.",
  },
} as const;

type PageSlug = keyof typeof pageCopy;

export default async function UtilityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in pageCopy)) {
    notFound();
  }

  const meta = pageCopy[slug as PageSlug];
  const showAuthButtons = slug === "sign-in" || slug === "sign-up" || slug === "demo";
  const showProfile = !showAuthButtons;

  return (
    <main className="px-4 py-4 md:px-6">
      <Header showAuthButtons={showAuthButtons} showProfile={showProfile} />
      <section className="mx-auto mt-8 w-full max-w-7xl">
        <Badge>{meta.badge}</Badge>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-6xl">{meta.title}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          {meta.description}
        </p>

        {slug === "demo" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Pitch-friendly structure</p>
              <div className="mt-6 grid gap-3 text-sm text-muted-foreground">
                {[
                  "1. Explain the problem with boring interest tests",
                  "2. Show immersive domain selection and challenge cards",
                  "3. Show AI report with compatibility and learning style",
                  "4. Show roadmap, community, premium, and hiring expansion",
                ].map((item) => (
                  <div className="rounded-[24px] border border-border/70 bg-white/70 px-4 py-3 dark:bg-white/5" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="rounded-[36px] bg-slate-950 p-6 text-white">
              <p className="font-[family-name:var(--font-display)] text-4xl">Launch the live flow</p>
              <p className="mt-4 text-sm text-white/75">
                Judges can move from this page into the discovery dashboard and then open roadmap,
                reports, community, or hiring without losing narrative continuity.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href="/dashboard">
                  Open discovery
                </Link>
                <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href="/roadmap">
                  View roadmap
                </Link>
              </div>
            </Card>
          </div>
        ) : null}

        {slug === "pricing" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card className="rounded-[36px] p-6" key={plan.name}>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{plan.badge}</p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-5xl">{plan.name}</p>
                <p className="mt-3 text-3xl font-semibold">{plan.price}</p>
                <div className="mt-6 grid gap-3 text-sm text-muted-foreground">
                  {plan.perks.map((perk) => (
                    <div className="rounded-[20px] border border-border/70 bg-white/70 px-4 py-3 dark:bg-white/5" key={perk}>
                      {perk}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        ) : null}

        {slug === "reports" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Career radar</p>
              <SkillRadarChart data={buildRadarData(["coding", "music", "writing", "art"])} />
            </Card>
            <div className="grid gap-4">
              {reportHighlights.map((item) => (
                <Card className="rounded-[32px] p-5" key={item.label}>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{item.label}</p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-4xl">{item.value}</p>
                </Card>
              ))}
            </div>
          </div>
        ) : null}

        {slug === "roadmap" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Python track example</p>
              <div className="mt-6 grid gap-3">
                {["Learn the basics", "Loops and functions", "Arrays and problem solving", "Mini project", "Retest and unlock next stage"].map((topic, index) => (
                  <div
                    className={`rounded-[24px] border px-4 py-4 text-sm ${
                      index < 2
                        ? "border-emerald-500/20 bg-emerald-500/10 text-foreground"
                        : "border-border/70 bg-white/70 text-muted-foreground dark:bg-white/5"
                    }`}
                    key={topic}
                  >
                    {topic}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="rounded-[36px] p-6">
              <div className="grid gap-4">
                {roadmapPreview.map((item) => (
                  <div className="rounded-[28px] border border-border/70 bg-white/70 p-5 dark:bg-white/5" key={item.phase}>
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{item.phase}</p>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : null}

        {slug === "community" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Community rooms</p>
              <div className="mt-6 grid gap-3">
                {communityChannels.map((channel) => (
                  <div className="rounded-[24px] border border-border/70 bg-white/70 px-4 py-4 text-sm dark:bg-white/5" key={channel}>
                    {channel}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Community rules of motion</p>
              <div className="mt-6 grid gap-3 text-sm text-muted-foreground">
                {[
                  "Level badges stay visible next to usernames to create momentum.",
                  "Verified mentor tags help beginners know who to trust quickly.",
                  "Project share rooms and team-finding spaces convert learning into collaboration.",
                  "Realtime chat, notifications, and moderation keep the space active and safe.",
                ].map((item) => (
                  <div className="rounded-[24px] border border-dashed border-border/70 px-4 py-4" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : null}

        {slug === "hiring" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">Eligibility flow</p>
              <div className="mt-6 grid gap-3">
                {hiringSteps.map((item) => (
                  <div className="rounded-[24px] border border-border/70 bg-white/70 px-4 py-4 text-sm dark:bg-white/5" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="rounded-[36px] p-6">
              <p className="font-[family-name:var(--font-display)] text-4xl">What companies see</p>
              <div className="mt-6 grid gap-3 text-sm text-muted-foreground">
                {[
                  "Skill profile and verified test results",
                  "Portfolio proof and challenge history",
                  "Hiring readiness score and mentor notes",
                  "Resume plus domain-specific shortlist tags",
                ].map((item) => (
                  <div className="rounded-[24px] border border-dashed border-border/70 px-4 py-4" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : null}

        {slug === "profile" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              "Upload profile image, resume, and project proof",
              "See active domain tracks and completed roadmap topics",
              "Manage subscription, notifications, and mentor follow list",
            ].map((item) => (
              <Card className="rounded-[36px] p-6 text-sm text-muted-foreground" key={item}>
                {item}
              </Card>
            ))}
          </div>
        ) : null}

        {slug === "admin" ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {adminModules.map((module) => (
              <Card className="rounded-[36px] p-6 text-sm text-muted-foreground" key={module}>
                {module}
              </Card>
            ))}
          </div>
        ) : null}

        {slug === "sign-in" ? (
          <div className="mt-8 grid max-w-xl gap-6">
            <Card className="rounded-[36px] p-6">
              <div className="grid gap-4">
                <Input placeholder="Email or username" />
                <Input placeholder="Password" type="password" />
                <span className={buttonStyles({ size: "lg" })}>Confirm</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Need an account?{" "}
                <Link className="text-foreground underline" href="/sign-up">
                  Sign up
                </Link>
              </p>
            </Card>
          </div>
        ) : null}

        {slug === "sign-up" ? (
          <div className="mt-8 grid max-w-xl gap-6">
            <Card className="rounded-[36px] p-6">
              <div className="grid gap-4">
                <span className={buttonStyles({ size: "lg", variant: "secondary" })}>
                  Sign up with Google
                </span>
                <Input placeholder="Email" />
                <Input placeholder="Password" type="password" />
                <span className={buttonStyles({ size: "lg" })}>Confirm</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link className="text-foreground underline" href="/sign-in">
                  Log in
                </Link>
              </p>
            </Card>
          </div>
        ) : null}
      </section>
      <Footer />
    </main>
  );
}
