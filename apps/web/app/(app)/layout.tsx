"use client";

import { DashboardSidebar } from "@/components/dashboard/Sidebar";
import { DashboardTopbar } from "@/components/dashboard/Topbar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot } from "lucide-react";
import { useState } from "react";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname === "/assessment") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#090A10] text-slate-100 flex overflow-x-hidden">
      {/* Sidebar */}
      <DashboardSidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />
      {mobileMenuOpen && <button type="button" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] lg:hidden" />}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 transition-all duration-300 min-w-0">
        <DashboardTopbar onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>

      {/* Floating AI Career Copilot Launcher */}
      <div className="fixed bottom-6 right-6 z-40">
        <Link href="/ai-assistant">
          <button
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-medium text-xs shadow-lg shadow-sky-500/15 hover:scale-105 active:scale-95 transition-all border border-white/15 cursor-pointer"
            aria-label="Open AI Career Assistant"
          >
            <Bot className="w-4 h-4 text-white" />
            <span>Ask Career Copilot</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </button>
        </Link>
      </div>
    </div>
  );
}
