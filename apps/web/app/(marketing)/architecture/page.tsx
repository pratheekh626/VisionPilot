"use client";

import { useState } from "react";
import { mockArchitectureNodes } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ArrowDown, Check, Layers, ExternalLink } from "lucide-react";

export default function ArchitecturePage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("fastapi");

  const selectedNode =
    mockArchitectureNodes.find((n) => n.id === selectedNodeId) ||
    mockArchitectureNodes[0];

  return (
    <div className="pt-12 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
            Technical Architecture
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            System Topology & Microservices
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            VisionPilot&apos;s Phase 1 prototype maps the planned deterministic business layer (Spring Boot 3 + PostgreSQL) alongside the planned AI and RAG layer (FastAPI + Pinecone + model services). Click any node to inspect the future data contracts and responsibilities.
          </p>
        </div>

        {/* Interactive Workspace: Left Topology Flow / Right Node Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Diagram Panel */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#11121C] border border-white/[0.08] shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] text-xs">
              <span className="text-slate-400 font-mono">TOPOLOGY PLAN: PHASE 2 TARGET</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Interactive Node Graph
              </span>
            </div>

            <div className="space-y-3">
              {/* Level 1: Users */}
              <div className="flex justify-center">
                <button
                  onClick={() => setSelectedNodeId("users")}
                  className={`w-full max-w-md p-3.5 rounded-xl border text-center transition-all ${
                    selectedNodeId === "users"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white shadow-sm"
                      : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="font-semibold text-sm">👥 Users (Student, Mentor, Recruiter, Admin)</span>
                </button>
              </div>

              <div className="flex justify-center text-slate-600">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              {/* Level 2: Next.js Frontend */}
              <div className="flex justify-center">
                <button
                  onClick={() => setSelectedNodeId("nextjs")}
                  className={`w-full max-w-md p-3.5 rounded-xl border text-center transition-all ${
                    selectedNodeId === "nextjs"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white shadow-sm"
                      : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="font-semibold text-sm">⚡ Next.js 16 Web App (Marketing & Dashboard)</span>
                </button>
              </div>

              <div className="flex justify-center text-slate-600">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              {/* Level 3: Dual Backend Core + Firebase */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  onClick={() => setSelectedNodeId("springboot")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedNodeId === "springboot"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white shadow-sm"
                      : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-mono text-emerald-400 block mb-0.5">CORE BACKEND</span>
                  <p className="text-sm font-bold text-white">Spring Boot 3</p>
                  <span className="text-[11px] text-slate-400">Postgres & Redis</span>
                </button>

                <button
                  onClick={() => setSelectedNodeId("fastapi")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedNodeId === "fastapi"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white shadow-sm"
                      : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-mono text-sky-400 block mb-0.5">AI ORCHESTRATOR</span>
                  <p className="text-sm font-bold text-white">FastAPI AI</p>
                  <span className="text-[11px] text-slate-400">ML + RAG + SLM</span>
                </button>

                <button
                  onClick={() => setSelectedNodeId("firebase")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedNodeId === "firebase"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white shadow-sm"
                      : "bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-mono text-amber-400 block mb-0.5">AUTH & TOKENS</span>
                  <p className="text-sm font-bold text-white">Firebase Auth</p>
                  <span className="text-[11px] text-slate-400">Google OAuth & JWT</span>
                </button>
              </div>

              <div className="flex justify-center text-slate-600">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              {/* Level 4: Databases and Vector Store */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => setSelectedNodeId("postgresql")}
                  className={`p-3 rounded-lg border text-center transition-all ${
                    selectedNodeId === "postgresql"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white"
                      : "bg-white/[0.02] border-white/[0.04] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-bold block">PostgreSQL</span>
                  <span className="text-[10px] text-slate-500">Relational</span>
                </button>

                <button
                  onClick={() => setSelectedNodeId("mongodb")}
                  className={`p-3 rounded-lg border text-center transition-all ${
                    selectedNodeId === "mongodb"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white"
                      : "bg-white/[0.02] border-white/[0.04] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-bold block">MongoDB</span>
                  <span className="text-[10px] text-slate-500">Documents</span>
                </button>

                <button
                  onClick={() => setSelectedNodeId("redis")}
                  className={`p-3 rounded-lg border text-center transition-all ${
                    selectedNodeId === "redis"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white"
                      : "bg-white/[0.02] border-white/[0.04] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-bold block">Redis</span>
                  <span className="text-[10px] text-slate-500">Session Cache</span>
                </button>

                <button
                  onClick={() => setSelectedNodeId("pinecone")}
                  className={`p-3 rounded-lg border text-center transition-all ${
                    selectedNodeId === "pinecone"
                      ? "bg-sky-500/[0.08] border-sky-400 text-white"
                      : "bg-white/[0.02] border-white/[0.04] text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="text-xs font-bold block">Pinecone</span>
                  <span className="text-[10px] text-slate-500">1536-dim Vectors</span>
                </button>
              </div>
            </div>

            <div className="pt-2 text-center text-xs text-slate-500">
              Click any node to view underlying technology, contracts, and responsibilities
            </div>
          </div>

          {/* Right Inspector Panel */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#11121C] border border-white/[0.08] shadow-2xl space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedNode.label}</h3>
                <span className="text-xs text-slate-400">{selectedNode.sublabel}</span>
              </div>
              <span className="text-[11px] font-mono text-sky-400 font-semibold px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                ACTIVE NODE
              </span>
            </div>

            {/* Purpose */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                Purpose
              </span>
              <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.02] p-3 rounded-lg border border-white/[0.04]">
                {selectedNode.detail.purpose}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                Tech Stack
              </span>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] font-mono text-xs text-sky-300">
                {selectedNode.detail.technology}
              </div>
            </div>

            {/* Responsibilities */}
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                Responsibilities
              </span>
              <ul className="space-y-1.5">
                {selectedNode.detail.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contracts */}
            <div className="pt-2 border-t border-white/[0.06] space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20 text-slate-300">
                <strong className="text-emerald-400 block mb-0.5 font-mono text-[10px]">INCOMING:</strong>
                {selectedNode.detail.dataIn}
              </div>
              <div className="p-2.5 rounded-lg bg-sky-500/[0.04] border border-sky-500/20 text-slate-300">
                <strong className="text-sky-400 block mb-0.5 font-mono text-[10px]">OUTGOING:</strong>
                {selectedNode.detail.dataOut}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
