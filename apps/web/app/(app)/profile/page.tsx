"use client";

import { mockUser } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Mail, GraduationCap, Building2, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center font-bold text-2xl text-white">
            P
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{mockUser.name}</h1>
              <Badge variant="success" size="sm">
                Verified Student
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{mockUser.email}</p>
            <p className="text-xs text-primary-300 mt-1">AI / ML Engineering Track • Class of 2026</p>
          </div>
        </div>

        <Button variant="secondary" size="sm" className="border-white/10 self-start sm:self-auto" onClick={() => setEditing((value) => !value)}>
          {editing ? "Done Editing" : "Edit Profile"}
        </Button>
      </div>

      {editing && <p className="text-xs text-sky-300">Profile editing is enabled. Connect the profile API to persist changes.</p>}

      {/* Academic Profile Details */}
      <div className="p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-6">
        <h2 className="text-base font-bold text-white">Academic Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-slate-400">Institution:</span>
            <p className="font-semibold text-white">National Institute of Technology</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-slate-400">Degree & Branch:</span>
            <p className="font-semibold text-white">B.Tech Computer Science & Engineering</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-slate-400">Current CGPA:</span>
            <p className="font-semibold text-emerald-400 text-sm">8.64 / 10.0</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-slate-400">Profile Completion:</span>
            <p className="font-semibold text-primary-300 text-sm">87% Complete</p>
          </div>
        </div>
      </div>
    </div>
  );
}
