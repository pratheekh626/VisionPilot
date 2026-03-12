"use client";

import Link from "next/link";
import { MoonStar, SunMedium } from "lucide-react";
import { useEffect, useState } from "react";

import type { NavItem } from "@/data/vision-pilot";
import { socialLinks } from "@/data/vision-pilot";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui";

type HeaderProps = {
  navItems?: NavItem[];
  showAuthButtons?: boolean;
  showProfile?: boolean;
  className?: string;
};

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const savedTheme = window.localStorage.getItem("vision-pilot-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = savedTheme ? savedTheme === "dark" : prefersDark;
    root.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("vision-pilot-theme", nextDark ? "dark" : "light");
    setIsDark(nextDark);
  }

  return (
    <button
      aria-label="Toggle theme"
      className={cn(buttonStyles({ size: "sm", variant: "secondary" }), "w-11 px-0")}
      onClick={toggleTheme}
      type="button"
    >
      {isDark ? <SunMedium className="size-4" /> : <MoonStar className="size-4" />}
    </button>
  );
}

export function Header({
  navItems = [],
  showAuthButtons = false,
  showProfile = false,
  className,
}: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-slate-950/78 px-5 py-3 shadow-[0_20px_60px_rgba(2,8,20,0.45)] backdrop-blur-2xl",
        className,
      )}
    >
      <Link className="flex items-center gap-3" href="/">
        <div className="relative grid size-11 place-items-center rounded-full border border-cyan-300/35 bg-cyan-300/12 text-cyan-200">
          <span className="font-bold tracking-[0.22em]">VP</span>
        </div>
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl leading-none text-white">
            Vision Pilot
          </p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-100/55">
            Signal over guesswork
          </p>
        </div>
      </Link>

      {navItems.length ? (
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              className="text-sm text-white/62 transition hover:text-cyan-100"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : (
        <div className="hidden lg:block" />
      )}

      <div className="flex items-center gap-2">
        <ThemeToggle />
        {showAuthButtons ? (
          <>
            <Link className={buttonStyles({ size: "sm", variant: "ghost" })} href="/sign-up">
              Create Account
            </Link>
            <Link className={buttonStyles({ size: "sm", variant: "secondary" })} href="/sign-in">
              Sign In
            </Link>
            <Link className={buttonStyles({ size: "sm" })} href="/demo">
              Platform Demo
            </Link>
          </>
        ) : null}
        {showProfile ? (
          <div className="flex items-center gap-2">
            <div className="hidden rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs uppercase tracking-[0.28em] text-cyan-100/70 md:block">
              Pilot mode
            </div>
            <Link
              className="grid size-11 place-items-center rounded-full border border-cyan-300/35 bg-cyan-300/15 text-sm font-semibold text-cyan-100"
              href="/profile"
            >
              AP
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-16 flex w-full max-w-7xl flex-col gap-6 rounded-[32px] border border-white/10 bg-slate-950/74 px-6 py-8 shadow-[0_20px_80px_rgba(2,8,20,0.38)] backdrop-blur-2xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-3xl text-white">Vision Pilot</p>
          <p className="max-w-2xl text-sm text-white/55">
            Practical AI career discovery for students and early professionals who want an
            immersive path built from signal, challenge, and momentum.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((item) => (
            <Link
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60 transition hover:border-cyan-300/30 hover:text-cyan-100"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_320px]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="font-semibold text-white">Feedback</p>
          <p className="mt-2 text-sm text-white/55">
            Product ideas, mentor requests, partnership notes, and media suggestions live here.
          </p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-white/55">
          Scroll, explore, select a domain, trigger the immersive stage, and move into roadmap.
        </div>
      </div>
    </footer>
  );
}
