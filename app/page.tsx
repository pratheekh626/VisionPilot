import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Headphones,
  PlayCircle,
  ShieldCheck,
  Users,
  WandSparkles,
} from "lucide-react";

import { Header, Footer } from "@/components/chrome";
import { HeroScene } from "@/components/hero-scene";
import { Badge, Card, buttonStyles } from "@/components/ui";
import { landingNav, tickerWords } from "@/data/vision-pilot";

export default function HomePage() {
  const tickerItems = [...tickerWords, ...tickerWords];

  return (
    <main className="px-4 py-4 md:px-6">
      <Header navItems={landingNav} showAuthButtons />

      <section className="relative mx-auto mt-8 w-full max-w-7xl overflow-hidden rounded-[40px] border border-white/10">
        <video
          autoPlay
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          loop
          muted
          playsInline
          src="/media/coding-future-loop.mp4"
        />
        <div className="hero-grid absolute inset-0 opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,rgba(34,211,238,0.2),transparent_18%),radial-gradient(circle_at_86%_20%,rgba(217,70,239,0.16),transparent_18%),linear-gradient(135deg,rgba(2,6,23,0.96),rgba(2,8,20,0.74),rgba(3,7,18,0.94))]" />

        <div className="relative z-10 grid gap-8 px-6 py-10 lg:px-10 lg:py-12 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-center">
            <Badge>Stage 0 • Enter Vision Pilot</Badge>
            <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-6xl leading-[0.9] text-white md:text-7xl xl:text-[88px]">
              Don’t just ask students what they like.
              <span className="block text-cyan-300">Show what they are built for.</span>
            </h1>

            <div className="mt-6 grid max-w-2xl gap-2 text-base leading-7 text-white/70 md:text-lg">
              <p>Interactive domain worlds instead of boring tests.</p>
              <p>AI challenge scoring instead of random preference guessing.</p>
              <p>Roadmaps, mentors, community, and hiring after the signal is clear.</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link className={buttonStyles({ size: "lg" })} href="/dashboard">
                Stage 1 • Start the process
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link className={buttonStyles({ size: "lg", variant: "secondary" })} href="/demo">
                Platform Demo
                <PlayCircle className="ml-2 size-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Interactive landing", value: "Video + motion" },
                { label: "Immersive domains", value: "Music + future tech" },
                { label: "AI output", value: "Radar + roadmap" },
              ].map((item) => (
                <div
                  className="rounded-[24px] border border-white/10 bg-white/6 px-4 py-4 backdrop-blur-xl"
                  key={item.label}
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <HeroScene />
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-7xl">
        <div className="overflow-hidden rounded-full border border-cyan-300/15 bg-slate-950 py-4 text-white shadow-[0_20px_60px_rgba(2,8,20,0.4)]">
          <div className="flex min-w-max animate-ticker items-center gap-8 px-8">
            {tickerItems.map((word, index) => (
              <div className="flex items-center gap-8" key={`${word}-${index}`}>
                <span className="font-[family-name:var(--font-display)] text-2xl text-cyan-100">
                  {word}
                </span>
                <span className="grid size-8 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
                  VP
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-7xl gap-4 lg:grid-cols-[1.1fr_0.9fr]" id="about">
        <Card className="rounded-[36px] border-white/10 bg-slate-950/72 p-6">
          <Badge>About Platform</Badge>
          <p className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-5xl text-white">
            A challenge-based AI career discovery platform built to feel alive.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { icon: Compass, label: "Choose Your Path" },
              { icon: WandSparkles, label: "Explore Interests" },
              { icon: Users, label: "Help Me Discover" },
            ].map((item) => (
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5" key={item.label}>
                <item.icon className="size-5 text-cyan-300" />
                <p className="mt-3 text-lg font-semibold text-white">{item.label}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[36px] overflow-hidden border-white/10 bg-black/55 p-0">
          <div className="relative min-h-[380px]">
            <video
              autoPlay
              className="absolute inset-0 h-full w-full object-cover opacity-60"
              loop
              muted
              playsInline
              src="/media/music-stage-loop.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge className="border-white/10 bg-white/6 text-white/75">Music mode preview</Badge>
              <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">
                Real background video. Real audio controls. Real domain mood.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-7xl gap-4 lg:grid-cols-3" id="features">
        {[
          {
            icon: Headphones,
            title: "Immersive selection",
            body: "Pick music and the interface shifts into a stage-performance world with audio controls.",
          },
          {
            icon: WandSparkles,
            title: "AI career intelligence",
            body: "Interest signals, skill signals, behavior signals, and market signals combine into one report.",
          },
          {
            icon: ShieldCheck,
            title: "Beyond the test",
            body: "Roadmap, Vision Hub, Vision Hiring, premium access, and safe account-based progression.",
          },
        ].map((item) => (
          <Card className="rounded-[36px] border-white/10 bg-slate-950/72 p-6" key={item.title}>
            <item.icon className="size-5 text-cyan-300" />
            <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">{item.title}</p>
            <p className="mt-3 text-sm leading-7 text-white/60">{item.body}</p>
          </Card>
        ))}
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-7xl gap-4 lg:grid-cols-[1fr_1fr_0.9fr]" id="flow">
        {[
          {
            title: "Landing",
            body: "Logo top-left. Nav center. Auth right. Interactive background. Mascots. Preview screen. LED strip.",
          },
          {
            title: "After Login",
            body: "Logo left. Profile right. Center CTA. Domain cards. Immersive domain scene. Subdomains. AI challenges.",
          },
          {
            title: "Roadmap",
            body: "Skill level, focus area, gaps, projects, tests, mentor access, community, and hiring readiness.",
          },
        ].map((item) => (
          <Card className="rounded-[32px] border-white/10 bg-slate-950/72 p-6" key={item.title}>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-100/55">{item.title}</p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">{item.body}</p>
          </Card>
        ))}
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-7xl gap-4 lg:grid-cols-[1fr_1fr]" id="community">
        <Card className="rounded-[36px] border-white/10 bg-slate-950/72 p-6">
          <Badge>Community Reviews</Badge>
          <div className="mt-4 grid gap-4">
            {[
              "Feels like a gameified discovery platform, not a form.",
              "The immersive domain switch instantly makes the experience memorable.",
              "The roadmap feels like the next step after the test, not a separate product.",
            ].map((quote) => (
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/65" key={quote}>
                “{quote}”
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[36px] border-white/10 bg-slate-950/72 p-6" id="safety">
          <Badge>Socials + Feedback + Safety</Badge>
          <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
            Feedback loops, visible socials, and private progress by default.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              "Footer social links and feedback panel",
              "Protected reports, uploads, and roadmap data",
              "Admin moderation and premium access control",
              "Realtime-ready notifications and community safety tools",
            ].map((item) => (
              <div className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/65" key={item}>
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Footer />
    </main>
  );
}
