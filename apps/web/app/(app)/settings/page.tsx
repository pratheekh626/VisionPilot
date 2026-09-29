"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Bell, Shield, Key, Sparkles } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Account Settings</h1>
        <p className="text-sm text-slate-400">Manage security, notifications, and AI model preferences.</p>
      </div>

      <div className="space-y-6">
        {/* Notifications */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary-400" />
            <h2 className="text-base font-bold text-white">Notification Preferences</h2>
          </div>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 cursor-pointer">
              <span className="text-slate-300">Email alerts for newly matched high-fit internships</span>
              <input type="checkbox" defaultChecked className="accent-primary-600 rounded" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 cursor-pointer">
              <span className="text-slate-300">Roadmap milestone reminders & weekly streaks</span>
              <input type="checkbox" defaultChecked className="accent-primary-600 rounded" />
            </label>
          </div>
        </div>

        {/* AI Preferences */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-400" />
            <h2 className="text-base font-bold text-white">AI Inference Configuration</h2>
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Active Inference Engine</span>
                <span className="text-slate-400">Gemini 1.5 Pro + Local SLM (Phi-3) Fallback</span>
              </div>
              <Badge variant="cyan" size="sm">
                Default
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
