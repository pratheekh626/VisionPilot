"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Bot, Check, PlusCircle, ArrowRight, Sparkles } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  reasons?: string[];
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "assistant",
      text: "Hello Pratheek. I am your VisionPilot Career Copilot. I'm connected to your active AI/ML Engineer roadmap, skill-gap telemetry, and verified assessment results. How can I guide your preparation today?",
    },
    {
      id: "2",
      sender: "user",
      text: "Should I learn PyTorch or TensorFlow for my current milestone?",
    },
    {
      id: "3",
      sender: "assistant",
      text: "Based on your current roadmap stage (Phase 5: Deep Learning) and target goal of AI/ML Engineer, PyTorch is strongly recommended.",
      reasons: [
        "Industry hiring demand for PyTorch is 3.1x higher in contemporary ML/GenAI roles ↑",
        "Your existing Python OOP foundation (95%) makes PyTorch's idiomatic API faster to master ✓",
        "Direct alignment with Phase 5 Deep Learning milestone requirements ✓",
      ],
      action: {
        label: "Add PyTorch Specialization to Active Roadmap",
        onClick: () => alert("PyTorch added to your learning roadmap!"),
      },
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: `In the context of your 92% AI/ML Engineer target, closing the MLOps & Docker gap (currently 50% deficit) will provide the highest immediate boost to your placement readiness score.`,
        reasons: [
          "Recruiters filter heavily for deployed GitHub portfolios with containerization",
          "MLOps is your largest remaining bottleneck compared to your strong Python foundation",
        ],
        action: {
          label: "View Phase 6: MLOps & Docker Curriculum",
          onClick: () => (window.location.href = "/roadmap"),
        },
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 500);
  };

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      
      {/* Header */}
      <div>
        <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          AI Career Guidance
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
          VisionPilot AI Career Copilot
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Personalized advice grounded in your real-time academic records, roadmap progress, and assessment data.
        </p>
      </div>

      {/* Two-Column Layout: Left Conversation / Right Live Career Context */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Chat Conversation */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl bg-[#11121C] border border-white/[0.08] shadow-xl flex flex-col h-[580px]">
          
          {/* Scrollable Message History */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xl p-4 rounded-xl text-xs sm:text-sm space-y-3 ${
                    m.sender === "user"
                      ? "bg-sky-600 text-white"
                      : "bg-[#161725] border border-white/[0.06] text-slate-200"
                  }`}
                >
                  <div className="font-semibold text-[11px] text-slate-400">
                    {m.sender === "user" ? "You" : "VisionPilot Copilot"}
                  </div>

                  <p className="leading-relaxed">{m.text}</p>

                  {m.reasons && (
                    <div className="p-3 rounded-lg bg-black/20 space-y-1.5 pt-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                        Grounding Evidence:
                      </span>
                      {m.reasons.map((r, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {m.action && (
                    <div className="pt-1">
                      <Button
                        variant="gradient"
                        size="sm"
                        onClick={m.action.onClick}
                        className="text-xs gap-1.5"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        {m.action.label}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Prompt Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 pt-4 border-t border-white/[0.06]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your roadmap, skill bottlenecks, or interview strategies..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
            <Button type="submit" variant="primary" size="md" className="gap-1.5 px-4 text-xs">
              <span>Send</span> <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>

        {/* Right: Live Career Context Panel (Section 20) */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-[#11121C] border border-white/[0.08] shadow-xl space-y-5">
          <div className="pb-3 border-b border-white/[0.06]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Live Student Career Context
            </h3>
            <span className="text-[11px] text-slate-500">Injects into Copilot reasoning engine</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-1">
              <span className="text-slate-400 text-[11px] block">Career Target</span>
              <p className="font-bold text-white text-sm">AI / ML Engineer</p>
              <span className="text-sky-400 text-[11px]">92% Fit Confidence</span>
            </div>

            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-1">
              <span className="text-slate-400 text-[11px] block">Current Skill Gap</span>
              <p className="font-bold text-amber-400 text-sm">32% Deficit</p>
              <span className="text-slate-500 text-[11px]">Top bottleneck: MLOps / Docker (50%)</span>
            </div>

            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-1">
              <span className="text-slate-400 text-[11px] block">Active Roadmap</span>
              <p className="font-bold text-white text-sm">8 / 12 Milestones</p>
              <span className="text-sky-400 text-[11px]">Phase 5: Deep Learning (72%)</span>
            </div>

            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-1">
              <span className="text-slate-400 text-[11px] block">Recent Assessment</span>
              <p className="font-bold text-white text-sm">Strong Analytical Aptitude</p>
              <span className="text-emerald-400 text-[11px]">88th percentile Logic & Reasoning</span>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Every Copilot response is synthesized with your personal vector context and current industry hiring criteria.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
