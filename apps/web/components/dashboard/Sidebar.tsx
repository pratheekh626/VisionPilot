"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  FileCheck,
  Flame,
  Route,
  BookOpen,
  FolderGit2,
  Users,
  Briefcase,
  Search,
  Trophy,
  FileText,
  Mic,
  Award,
  ShieldCheck,
  BarChart3,
  GraduationCap,
  Bot,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  highlight?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export function DashboardSidebar({ mobileOpen = false, onMobileClose }: { mobileOpen?: boolean; onMobileClose?: () => void }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const navigationSections: NavSection[] = [
    {
      title: "Core Career",
      items: [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "My Career", href: "/career", icon: Compass },
        { name: "Assessments", href: "/assessment", icon: FileCheck },
        { name: "Skill Gap", href: "/skill-gap", icon: Flame },
        { name: "Roadmap", href: "/roadmap", icon: Route },
      ],
    },
    {
      title: "Preparation",
      items: [
        { name: "Courses", href: "/courses", icon: BookOpen },
        { name: "Projects", href: "/projects", icon: FolderGit2 },
        { name: "Mentors", href: "/mentors", icon: Users, badge: "1:1" },
        { name: "Resume & ATS", href: "/resume", icon: FileText, badge: "91 ATS" },
        { name: "Mock Interview", href: "/interview", icon: Mic },
      ],
    },
    {
      title: "Opportunities",
      items: [
        { name: "Internships", href: "/internships", icon: Briefcase },
        { name: "Jobs", href: "/jobs", icon: Search },
        { name: "Contests", href: "/contests", icon: Trophy },
        { name: "Placement", href: "/placement", icon: GraduationCap },
      ],
    },
    {
      title: "Intelligence & Growth",
      items: [
        { name: "AI Assistant", href: "/ai-assistant", icon: Bot, highlight: true },
        { name: "Certifications", href: "/certifications", icon: Award },
        { name: "Verified Badges", href: "/badges", icon: ShieldCheck },
        { name: "Analytics", href: "/analytics", icon: BarChart3 },
        { name: "Profile", href: "/profile", icon: User },
        { name: "Settings", href: "/settings", icon: Settings },
      ],
    },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-50 bg-[#0A0B12] border-r border-white/[0.06] transition-all duration-300 flex flex-col justify-between ${
        collapsed ? "w-20" : "w-64"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      {/* Brand Header */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/[0.06]">
          <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs shrink-0 shadow-sm shadow-sky-500/20">
              VP
            </div>
            {!collapsed && (
              <div className="flex flex-col truncate">
                <span className="font-bold text-white text-sm tracking-tight truncate">
                  Vision<span className="text-sky-400">Pilot</span>
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Student Workspace
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation list */}
        <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navigationSections.map((sec) => (
            <div key={sec.title} className="space-y-1">
              {!collapsed && (
                <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {sec.title}
                </p>
              )}
              {sec.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onMobileClose}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      active
                        ? "bg-sky-500/10 text-white border border-sky-500/30 shadow-sm"
                        : item.highlight
                        ? "bg-sky-500/[0.05] text-sky-300 border border-sky-500/20 hover:bg-sky-500/10"
                        : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                    title={collapsed ? item.name : undefined}
                  >
                    <item.icon
                      className={`w-4 h-4 shrink-0 ${
                        active
                          ? "text-sky-400"
                          : item.highlight
                          ? "text-sky-400"
                          : "text-slate-400"
                      }`}
                    />
                    {!collapsed && (
                      <div className="flex-1 flex items-center justify-between truncate">
                        <span className="truncate">{item.name}</span>
                        {item.badge && (
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                              active
                                ? "bg-sky-500 text-slate-950"
                                : "bg-white/10 text-slate-300"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* User Footer Profile */}
      <div className="p-3 border-t border-white/8 bg-white/[0.02]">
        <Link
          href="/profile"
          onClick={onMobileClose}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center font-bold text-white text-xs shrink-0">
            P
          </div>
          {!collapsed && (
            <div className="flex-1 truncate">
              <p className="text-xs font-semibold text-white truncate">Student</p>
                <p className="text-[10px] text-slate-400 truncate">Diagnostic workspace</p>
            </div>
          )}
        </Link>
      </div>
    </aside>
  );
}
