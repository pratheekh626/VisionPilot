"use client";

import { motion } from "framer-motion";
import { Equal, Sparkles, Volume2, Waves } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

import { Badge, Card } from "@/components/ui";

export function HeroScene() {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sceneRef.current || !screenRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(".hero-glow", {
        scale: 1.08,
        opacity: 0.8,
        duration: 3.4,
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-chip", {
        y: -10,
        duration: 2.8,
        stagger: 0.18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sceneRef);

    const handleMove = (event: MouseEvent) => {
      const bounds = screenRef.current?.getBoundingClientRect();

      if (!bounds) {
        return;
      }

      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;

      gsap.to(screenRef.current, {
        rotateY: x,
        rotateX: -y,
        duration: 0.35,
        ease: "power2.out",
        transformPerspective: 1200,
        transformOrigin: "center",
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      ctx.revert();
    };
  }, []);

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="relative"
      initial={{ opacity: 0, y: 24 }}
      ref={sceneRef}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="hero-glow absolute left-10 top-10 size-32 rounded-full bg-cyan-300/18 blur-3xl" />
      <div className="hero-glow absolute right-4 top-1/3 size-40 rounded-full bg-fuchsia-400/14 blur-3xl" />
      <div className="hero-glow absolute bottom-10 left-1/4 size-52 rounded-full bg-emerald-300/10 blur-3xl" />

      <Card className="overflow-hidden rounded-[40px] border-white/10 bg-black/35 p-5">
        <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-4">
            {[
              { name: "Nova", type: "Coding avatar", accent: "cyan" },
              { name: "Lyra", type: "Music avatar", accent: "fuchsia" },
              { name: "Mira", type: "Creative guide", accent: "emerald" },
            ].map((avatar) => (
              <div
                className="hero-chip rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl"
                key={avatar.name}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-2xl text-white">
                      {avatar.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/45">
                      {avatar.type}
                    </p>
                  </div>
                  <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-black/40 text-white">
                    {avatar.name.slice(0, 1)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div ref={screenRef}>
            <Card className="scanline overflow-hidden rounded-[36px] border-white/10 bg-slate-950/85 p-0">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-rose-400" />
                  <span className="size-2 rounded-full bg-amber-300" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                </div>
                <Badge className="border-white/10 bg-white/5 text-white/72">Live preview</Badge>
              </div>

              <div className="relative min-h-[460px] overflow-hidden">
                <video
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  src="/media/music-stage-loop.mp4"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/35 to-fuchsia-900/20" />
                <div className="absolute left-5 top-5 flex gap-2">
                  {["performance", "voice", "mood"].map((chip) => (
                    <span
                      className="rounded-full border border-white/12 bg-black/35 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/72"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-5 left-5 right-5 grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-[28px] border border-white/10 bg-black/40 p-5 backdrop-blur-xl">
                    <div className="flex items-center gap-2 text-cyan-200">
                      <Sparkles className="size-4" />
                      <p className="text-sm uppercase tracking-[0.28em]">Immersive domain stage</p>
                    </div>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">
                      From landing page to live career discovery.
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/70">
                      Music mode gets a full video backdrop, audio controls, and a guide persona.
                    </p>
                  </div>

                  <div className="grid gap-3">
                    <div className="rounded-[24px] border border-white/10 bg-black/38 p-4 backdrop-blur-xl">
                      <div className="flex items-center gap-2 text-white/82">
                        <Volume2 className="size-4" />
                        <p className="text-sm font-semibold">Audio ready</p>
                      </div>
                      <p className="mt-2 text-sm text-white/62">
                        Mute, unmute, and volume controls appear when music is selected.
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-white/10 bg-black/38 p-4 backdrop-blur-xl">
                      <div className="flex items-center gap-2 text-white/82">
                        <Equal className="size-4" />
                        <p className="text-sm font-semibold">AI challenge flow</p>
                      </div>
                      <p className="mt-2 text-sm text-white/62">
                        Domain cards, subdomains, challenge prompts, radar output, roadmap next.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute right-5 top-20 grid gap-3">
                  {[
                    { icon: Waves, text: "music mode" },
                    { icon: Sparkles, text: "roadmap ready" },
                  ].map((item) => (
                    <div
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-xs uppercase tracking-[0.24em] text-white/72"
                      key={item.text}
                    >
                      <item.icon className="size-3.5" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
