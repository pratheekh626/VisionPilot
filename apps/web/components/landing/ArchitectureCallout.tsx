import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Layers, ArrowRight, Server, Database, Brain, Sparkles, Terminal } from "lucide-react";

export function ArchitectureCallout() {
  return (
    <section className="py-24 relative bg-[#090912] border-t border-white/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Layers className="w-3.5 h-3.5" /> Production-Grade SaaS Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Engineered with modern distributed microservices.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              No monolithic spaghetti code. VisionPilot splits core business workflows (Spring Boot 3
              + PostgreSQL) from high-throughput AI orchestration (FastAPI + Pinecone + Gemini LLMs).
            </p>

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-primary-400" />
                <span><strong>Spring Boot:</strong> User profiles, roadmaps, sessions & secure RBAC</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span><strong>FastAPI:</strong> Feature extraction, SHAP computation, & RAG vector search</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span><strong>Pinecone & Redis:</strong> Sub-second career vector search and session caching</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link href="/architecture">
                <Button variant="gradient" size="lg" className="gap-2">
                  <span>Explore Interactive Architecture System</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Interactive Topology Diagram Preview Card */}
          <div className="lg:col-span-6">
            <div className="p-6 rounded-3xl bg-[#121226] border border-white/10 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-primary-400" />
                  <span className="text-xs font-mono text-slate-300">system-topology.svg</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400">STATUS: HEALTHY</span>
              </div>

              {/* Graphical representation */}
              <div className="space-y-3 py-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">Client Layer</span>
                  <span className="text-primary-300">Next.js 14 App Router + Tailwind</span>
                </div>

                <div className="text-center text-slate-500">↓ REST / WebSocket</div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-green-950/20 border border-green-500/30 text-center">
                    <Server className="w-4 h-4 mx-auto mb-1 text-green-400" />
                    <span className="font-bold text-white block">Spring Boot 3</span>
                    <span className="text-[10px] text-slate-400">Postgres • MongoDB • Redis</span>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-center">
                    <Brain className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                    <span className="font-bold text-white block">FastAPI AI</span>
                    <span className="text-[10px] text-slate-400">ML • RAG • Gemini • Pinecone</span>
                  </div>
                </div>

                <div className="text-center text-slate-500">↓ Embeddings & Similarity</div>

                <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/30 flex items-center justify-between">
                  <span className="text-slate-300">Vector Knowledge Base</span>
                  <span className="text-cyan-300">Pinecone 1536-dim Indexes</span>
                </div>
              </div>

              <div className="pt-2 text-center">
                <Link
                  href="/architecture"
                  className="text-xs text-primary-400 hover:text-primary-300 underline font-medium"
                >
                  Click here to inspect data flows and schemas →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
