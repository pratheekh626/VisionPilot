"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Bell, Bot, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardTopbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-[#090A10]/90 backdrop-blur-md border-b border-white/[0.06] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <button type="button" onClick={onMenuClick} className="mr-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden" aria-label="Open navigation menu">
        <Menu className="h-4 w-4" />
      </button>
      {/* Search / Command trigger */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search roadmaps, skills, mentors, or jobs..."
            className="w-full pl-9 pr-12 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500 px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right Tools */}
      <div className="flex items-center gap-3">
        {/* Ask AI Copilot button */}
        <Link href="/ai-assistant">
          <Button
            variant="secondary"
            size="sm"
            className="border-white/[0.08] text-slate-300 text-xs gap-1.5 hidden sm:inline-flex"
          >
            <Bot className="w-3.5 h-3.5 text-sky-400" />
            <span>Ask Copilot</span>
          </Button>
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 absolute top-1.5 right-1.5" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 p-4 rounded-2xl bg-[#141428] border border-white/15 shadow-2xl space-y-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-bold text-white">Notifications</span>
                <span className="text-[10px] text-primary-400 cursor-pointer">Mark all as read</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <p className="font-semibold text-slate-200">New Mentor Available</p>
                  <p className="text-slate-400 text-[11px]">
                    Arjun Sharma (Google DeepMind) opened 3 new 1:1 mentorship slots.
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <p className="font-semibold text-slate-200">Roadmap Milestone Update</p>
                  <p className="text-slate-400 text-[11px]">
                    Deep Learning quiz completed. Match score increased to 92%!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Pill */}
        <Link href="/profile" className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center font-bold text-white text-xs">
            P
          </div>
          <div className="hidden md:block text-left text-xs">
            <span className="font-semibold text-white block">Student</span>
            <span className="text-[10px] text-emerald-400 font-medium">Diagnostic complete</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
