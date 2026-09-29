import Link from "next/link";
import { Sparkles, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0b0b14] border-t border-white/8 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0f0f1a] rounded-[10px] flex items-center justify-center">
                  <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400 text-sm">
                    VP
                  </span>
                </div>
              </div>
              <span className="font-bold text-lg text-white">
                Vision<span className="text-primary-400">Pilot</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              AI-powered career intelligence, personalized roadmap synthesis, mentor matching, and
              placement readiness verification for the next generation of engineers.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                All Systems Operational
              </span>
              <span className="text-xs text-slate-500">v1.0-prod</span>
            </div>
          </div>

          {/* Col 2: Platform */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/features" className="hover:text-white transition-colors">
                  Career Intelligence
                </Link>
              </li>
              <li>
                <Link href="/ai-engine" className="hover:text-white transition-colors">
                  Explainable AI (XAI)
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Interactive Dashboard
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="hover:text-white transition-colors">
                  System Architecture
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing & Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Intelligence Suite */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">AI Modules</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/skill-gap" className="hover:text-white transition-colors">
                  Skill-Gap Analysis
                </Link>
              </li>
              <li>
                <Link href="/roadmap" className="hover:text-white transition-colors">
                  Personalized Roadmap
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-white transition-colors">
                  ATS Resume Parsing
                </Link>
              </li>
              <li>
                <Link href="/interview" className="hover:text-white transition-colors">
                  AI Mock Interview
                </Link>
              </li>
              <li>
                <Link href="/mentors" className="hover:text-white transition-colors">
                  Mentor Marketplace
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Architecture & Trust */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Technical</h4>
            <ul className="space-y-2.5">
              <li>
                <span className="text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary-400" />
                  Spring Boot 3 + FastAPI
                </span>
              </li>
              <li>
                <span className="text-slate-400">Pinecone Vector RAG</span>
              </li>
              <li>
                <span className="text-slate-400">PostgreSQL + MongoDB</span>
              </li>
              <li>
                <span className="text-slate-400">Gemini & SLM Pipeline</span>
              </li>
              <li>
                <Link href="/architecture" className="text-primary-400 hover:underline">
                  View Live Architecture →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} VisionPilot Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-slate-300 transition-colors">
              Security Overview
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
