"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Howl } from "howler";
import {
  ArrowRight,
  CircleUserRound,
  Mic,
  Pause,
  Play,
  Target,
  Upload,
  Volume2,
  VolumeX,
  WandSparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  buildChoosePathResult,
  buildConfusedResult,
  buildRadarData,
  domains,
  entryPaths,
  getDomain,
  roadmapPreview,
  type EntryPathId,
} from "@/data/vision-pilot";
import { cn } from "@/lib/utils";
import { Badge, Card, Input, Textarea, buttonStyles } from "@/components/ui";
import { SkillRadarChart } from "@/components/skill-radar-chart";

const familiarityOptions = [
  { id: "beginner", label: "New here" },
  { id: "familiar", label: "Some experience" },
  { id: "experienced", label: "Already skilled" },
];

const stagePresets: Record<
  string,
  { video: string; audio?: string; overlay: string; accent: string; scene: string }
> = {
  coding: {
    video: "/media/coding-future-loop.mp4",
    overlay: "from-slate-950 via-cyan-950/45 to-slate-950",
    accent: "text-cyan-200",
    scene: "Future stack",
  },
  music: {
    video: "/media/music-stage-loop.mp4",
    audio: "/media/music-ambient.mp3",
    overlay: "from-slate-950 via-fuchsia-950/40 to-slate-950",
    accent: "text-fuchsia-200",
    scene: "Live performance",
  },
  art: {
    video: "/media/music-stage-loop.mp4",
    overlay: "from-slate-950 via-violet-950/35 to-slate-950",
    accent: "text-violet-200",
    scene: "Creative studio",
  },
  editing: {
    video: "/media/coding-future-loop.mp4",
    overlay: "from-slate-950 via-amber-950/30 to-slate-950",
    accent: "text-amber-200",
    scene: "Cinematic timeline",
  },
  photography: {
    video: "/media/music-stage-loop.mp4",
    overlay: "from-slate-950 via-emerald-950/30 to-slate-950",
    accent: "text-emerald-200",
    scene: "Lens and light",
  },
  writing: {
    video: "/media/coding-future-loop.mp4",
    overlay: "from-slate-950 via-orange-950/25 to-slate-950",
    accent: "text-orange-200",
    scene: "Story desk",
  },
  "language-learning": {
    video: "/media/music-stage-loop.mp4",
    overlay: "from-slate-950 via-sky-950/25 to-slate-950",
    accent: "text-sky-200",
    scene: "Global voices",
  },
};

function AudioControls({
  audioUrl,
  shouldAutoplay,
}: {
  audioUrl?: string;
  shouldAutoplay?: boolean;
}) {
  const soundRef = useRef<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    soundRef.current?.stop();
    soundRef.current?.unload();
    soundRef.current = null;
    setIsPlaying(false);

    if (!audioUrl) {
      return;
    }

    const sound = new Howl({
      src: [audioUrl],
      html5: true,
      volume,
      loop: true,
    });

    soundRef.current = sound;

    if (shouldAutoplay) {
      sound.play();
      setIsPlaying(true);
    }

    return () => {
      sound.stop();
      sound.unload();
      soundRef.current = null;
    };
  }, [audioUrl, shouldAutoplay, volume]);

  function togglePlayback() {
    if (!soundRef.current) {
      return;
    }

    if (isPlaying) {
      soundRef.current.pause();
      setIsPlaying(false);
      return;
    }

    soundRef.current.play();
    setIsPlaying(true);
  }

  function toggleMute() {
    if (!soundRef.current) {
      setMuted((current) => !current);
      return;
    }

    soundRef.current.mute(!muted);
    setMuted((current) => !current);
  }

  function updateVolume(nextVolume: number) {
    setVolume(nextVolume);
    soundRef.current?.volume(nextVolume);
  }

  return (
    <div className="rounded-[26px] border border-white/10 bg-black/36 p-4 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Sound controls</p>
          <p className="mt-2 text-sm text-white/72">
            {audioUrl ? "Audio active for this domain" : "No domain audio on this selection"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className={cn(buttonStyles({ size: "sm", variant: "secondary" }), "rounded-full")}
            disabled={!audioUrl}
            onClick={togglePlayback}
            type="button"
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button
            className={cn(buttonStyles({ size: "sm", variant: "secondary" }), "rounded-full")}
            onClick={toggleMute}
            type="button"
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
        </div>
      </div>
      <input
        aria-label="Volume"
        className="mt-4 w-full accent-cyan-300"
        max={1}
        min={0}
        onChange={(event) => updateVolume(Number(event.target.value))}
        step={0.05}
        type="range"
        value={volume}
      />
    </div>
  );
}

export function DiscoveryFlow() {
  const [path, setPath] = useState<EntryPathId>("choose");
  const [familiarity, setFamiliarity] = useState("beginner");
  const [selectedDomainId, setSelectedDomainId] = useState("coding");
  const [selectedSubdomain, setSelectedSubdomain] = useState("Web Dev");
  const [exploreDomains, setExploreDomains] = useState<string[]>(["coding", "music", "writing"]);

  const selectedDomain = getDomain(selectedDomainId);
  const stage = stagePresets[selectedDomainId] ?? stagePresets.coding;
  const chooseResult = buildChoosePathResult(selectedDomainId, familiarity);
  const confusedResult = buildConfusedResult();
  const exploreRadar = buildRadarData(exploreDomains);

  useEffect(() => {
    setSelectedSubdomain(selectedDomain.subdomains[0]);
  }, [selectedDomain]);

  function toggleExploreDomain(domainId: string) {
    setExploreDomains((current) => {
      if (current.includes(domainId)) {
        return current.filter((item) => item !== domainId);
      }

      if (current.length >= 5) {
        return current;
      }

      return [...current, domainId];
    });
  }

  return (
    <div className="grid gap-8">
      <Card className="relative overflow-hidden rounded-[40px] border-white/10 p-0">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0, scale: 1.02 }}
            key={selectedDomainId}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <video
              autoPlay
              className="absolute inset-0 h-full w-full object-cover"
              loop
              muted
              playsInline
              src={stage.video}
            />
            <div className={cn("absolute inset-0 bg-gradient-to-br", stage.overlay)} />
            <div className="hero-grid absolute inset-0 opacity-15" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 p-6 md:p-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <Badge>Stage 1 • After Login</Badge>
              <h1 className="mt-4 max-w-4xl font-[family-name:var(--font-display)] text-5xl leading-[0.92] text-white md:text-6xl">
                Start career discovery through live domain worlds, quick challenges, and AI signal
                mapping.
              </h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Choose Your Path", "Explore Interests", "Help Me Discover"].map((item) => (
                  <span
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-white/62"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[520px]">
              {entryPaths.map((item) => (
                <button
                  className={cn(
                    "rounded-[26px] border p-4 text-left backdrop-blur-xl transition",
                    path === item.id
                      ? "border-cyan-300/40 bg-cyan-300/12 text-white"
                      : "border-white/10 bg-black/30 text-white/72 hover:border-white/20",
                  )}
                  key={item.id}
                  onClick={() => setPath(item.id)}
                  type="button"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] opacity-60">{item.badge}</p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl">{item.title}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
            <div className="grid gap-4">
              <div className="rounded-[30px] border border-white/10 bg-black/32 p-5 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-white/45">
                      Familiarity
                    </p>
                    <p className="mt-2 text-lg text-white">How good are you at this domain?</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {familiarityOptions.map((option) => (
                      <button
                        className={buttonStyles({
                          size: "sm",
                          variant: familiarity === option.id ? "default" : "secondary",
                        })}
                        key={option.id}
                        onClick={() => setFamiliarity(option.id)}
                        type="button"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {domains.map((domain) => (
                  <button
                    className={cn(
                      "rounded-[30px] border p-5 text-left backdrop-blur-xl transition",
                      selectedDomainId === domain.id
                        ? "border-cyan-300/40 bg-black/40 text-white"
                        : "border-white/10 bg-black/24 text-white/78 hover:border-white/20",
                    )}
                    key={domain.id}
                    onClick={() => setSelectedDomainId(domain.id)}
                    type="button"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-3xl text-white">
                          {domain.name}
                        </p>
                        <p className="mt-2 text-sm text-white/58">{domain.shortDescription}</p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/8 px-2 py-1 text-[11px] uppercase tracking-[0.24em] text-white/62">
                        {domain.mascot}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/65">
                        Demand {domain.demand}%
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/65">
                        Difficulty {domain.difficulty}/5
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[32px] border border-white/10 bg-black/34 p-5 backdrop-blur-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge className="border-white/10 bg-white/6 text-white/75">
                      Immersive domain mode
                    </Badge>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
                      {selectedDomain.name}
                    </p>
                    <p className={cn("mt-2 text-sm uppercase tracking-[0.26em]", stage.accent)}>
                      {stage.scene}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/65">{selectedDomain.quote}</p>
                  </div>
                  <div className="grid size-16 place-items-center rounded-[24px] border border-white/10 bg-white/8 text-white">
                    {selectedDomain.mascot.slice(0, 1)}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[26px] border border-white/10 bg-white/6 p-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Subdomains</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedDomain.subdomains.map((subdomain) => (
                        <button
                          className={buttonStyles({
                            size: "sm",
                            variant: selectedSubdomain === subdomain ? "default" : "secondary",
                          })}
                          key={subdomain}
                          onClick={() => setSelectedSubdomain(subdomain)}
                          type="button"
                        >
                          {subdomain}
                        </button>
                      ))}
                    </div>
                  </div>

                  <AudioControls
                    audioUrl={stage.audio}
                    shouldAutoplay={selectedDomainId === "music"}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { label: "Avatar guide", value: "Active" },
                  { label: "Background video", value: "Live" },
                  { label: "Voice line", value: "Ready" },
                ].map((item) => (
                  <div className="rounded-[26px] border border-white/10 bg-black/32 p-4 backdrop-blur-xl" key={item.label}>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {path === "choose" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <Card className="rounded-[36px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge>Micro Skill Challenge</Badge>
                <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
                  Quick domain assessment
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs uppercase tracking-[0.24em] text-white/62">
                {selectedSubdomain}
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                "Predict output",
                "Debug a broken step",
                "Logic or scenario puzzle",
              ].map((item) => (
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4" key={item}>
                  <p className="text-sm text-white/78">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4">
              {(familiarity === "experienced"
                ? selectedDomain.advancedQuestions
                : selectedDomain.beginnerQuestions
              ).map((question, index) => (
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4" key={question}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">
                    Question 0{index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/72">{question}</p>
                  {index === 0 ? (
                    <input
                      className="mt-4 w-full accent-cyan-300"
                      defaultValue={7}
                      max={10}
                      min={1}
                      type="range"
                    />
                  ) : index === 1 ? (
                    <Textarea className="mt-4" defaultValue="I enjoy creating and solving under pressure." />
                  ) : (
                    <Input className="mt-4" defaultValue="My answer..." />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-white">
                  <Mic className="size-4 text-cyan-300" />
                  <p className="text-sm font-semibold">Voice answer</p>
                </div>
                <p className="mt-2 text-sm text-white/58">Record and clean noisy answers with Whisper + FFmpeg.</p>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-white">
                  <Upload className="size-4 text-fuchsia-300" />
                  <p className="text-sm font-semibold">Upload proof</p>
                </div>
                <p className="mt-2 text-sm text-white/58">Resume, image, portfolio, project link, or past work sample.</p>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-white">
                  <Target className="size-4 text-emerald-300" />
                  <p className="text-sm font-semibold">Scoring model</p>
                </div>
                <p className="mt-2 text-sm text-white/58">Accuracy, speed, confidence, creativity, consistency.</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-[36px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge>AI Analysis Output</Badge>
                <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
                  Measured fit, not guessed fit.
                </p>
              </div>
              <WandSparkles className="size-5 text-cyan-300" />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { label: "Skill level", value: chooseResult.skillLevel },
                { label: "Learning style", value: chooseResult.learningStyle },
                { label: "Compatibility", value: `${chooseResult.compatibility.toFixed(0)}%` },
                { label: "Top strength", value: chooseResult.strength },
              ].map((item) => (
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4" key={item.label}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">{item.label}</p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-3xl text-white">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Career pathways</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {chooseResult.careers.map((career) => (
                  <Badge key={career}>{career}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {roadmapPreview.map((item) => (
                <div className="rounded-[24px] border border-white/10 bg-black/24 p-4" key={item.phase}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">{item.phase}</p>
                  <p className="mt-2 text-sm leading-7 text-white/62">{item.detail}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : null}

      {path === "explore" ? (
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-[36px] p-6">
            <Badge>Explore Interests</Badge>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
              Build your own domain battle.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {domains.map((domain) => (
                <button
                  className={cn(
                    "rounded-[28px] border p-5 text-left transition",
                    exploreDomains.includes(domain.id)
                      ? "border-cyan-300/35 bg-cyan-300/10"
                      : "border-white/10 bg-white/5 hover:border-white/20",
                  )}
                  key={domain.id}
                  onClick={() => toggleExploreDomain(domain.id)}
                  type="button"
                >
                  <p className="font-[family-name:var(--font-display)] text-3xl text-white">{domain.name}</p>
                  <p className="mt-2 text-sm text-white/58">{domain.shortDescription}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-3">
              {exploreDomains.map((domainId) => {
                const domain = getDomain(domainId);
                return (
                  <div className="flex items-center justify-between rounded-[24px] border border-white/10 bg-white/5 px-4 py-4" key={domain.id}>
                    <span className="text-white">{domain.name}</span>
                    <span className="text-xs uppercase tracking-[0.24em] text-white/45">
                      {domain.subdomains[0]} challenge
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="rounded-[36px] p-6">
            <Badge>Talent Radar</Badge>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
              Compare speed, engagement, and signal fit.
            </p>
            <div className="mt-6">
              <SkillRadarChart data={exploreRadar} />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Career intersection</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-3xl text-white">
                  Coding + Music
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Music Tech Developer", "Game Audio Engineer", "Interactive Media Designer"].map((career) => (
                    <Badge key={career}>{career}</Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Career path simulation</p>
                <div className="mt-3 grid gap-3">
                  {["Future A • Software Engineer", "Future B • Creative Technologist", "Future C • Game Developer"].map((future) => (
                    <div className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/68" key={future}>
                      {future}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      ) : null}

      {path === "confused" ? (
        <div className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
          <Card className="rounded-[36px] p-6">
            <Badge>Help Me Discover</Badge>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
              Personality quiz + mini discovery tasks.
            </p>
            <div className="mt-6 grid gap-4">
              {[
                "What excites you most? Problem solving, designing, performing, or explaining ideas?",
                "Would you rather build, tell a story, create a vibe, or help someone understand?",
                "Do you learn best alone, visually, creatively, or socially?",
              ].map((question) => (
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4" key={question}>
                  <p className="text-sm leading-7 text-white/72">{question}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["A", "B", "C", "D"].map((option) => (
                      <span className={buttonStyles({ size: "sm", variant: "secondary" })} key={`${question}-${option}`}>
                        Option {option}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[36px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge>Skill DNA Report</Badge>
                <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
                  Brain type, strengths, recommendations.
                </p>
              </div>
              <CircleUserRound className="size-6 text-cyan-300" />
            </div>
            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Brain type</p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-3xl text-white">
                {confusedResult.brainType}
              </p>
            </div>
            <div className="mt-6 grid gap-3">
              {confusedResult.dna.map((signal) => (
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4" key={signal.label}>
                  <div className="flex items-center justify-between text-sm text-white">
                    <span>{signal.label}</span>
                    <span>{signal.value}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400"
                      style={{ width: `${signal.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Recommended domains</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {confusedResult.recommendations.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      ) : null}

      <Card className="rounded-[36px] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge>After Analysis</Badge>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-white">
              Move into roadmap, reports, community, and hiring.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { href: "/roadmap", label: "Roadmap" },
              { href: "/reports", label: "Reports" },
              { href: "/community", label: "Vision Hub" },
              { href: "/hiring", label: "Vision Hiring" },
            ].map((item) => (
              <Link className={buttonStyles({ variant: "secondary" })} href={item.href} key={item.href}>
                {item.label}
                <ArrowRight className="ml-2 size-4" />
              </Link>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
