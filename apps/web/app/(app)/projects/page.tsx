"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FolderGit2, Code2, ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ProjectsPage() {
  const [startedProject, setStartedProject] = useState<string | null>(null);
  const projects = [
    {
      title: "End-to-End MLOps Pipeline on GCP",
      desc: "Containerized sentiment model serving via FastAPI, tracked with MLflow and automated via GitHub Actions CI/CD.",
      gap: "+14% MLOps Gap",
      stack: ["Docker", "FastAPI", "MLflow", "GitHub Actions"],
      difficulty: "Advanced",
      hours: "40 hrs",
    },
    {
      title: "Autonomous Drone Computer Vision",
      desc: "Edge object tracking system using PyTorch YOLOv8, OpenCV, and TensorRT runtime optimization.",
      gap: "+9% Computer Vision",
      stack: ["PyTorch", "OpenCV", "TensorRT", "Python"],
      difficulty: "Intermediate",
      hours: "30 hrs",
    },
    {
      title: "RAG Knowledge Retrieval System",
      desc: "Enterprise vector search engine built with Pinecone, LangChain, and dense-sparse hybrid semantic retrieval.",
      gap: "+11% LLM Engineering",
      stack: ["Pinecone", "LangChain", "Gemini", "FastAPI"],
      difficulty: "Intermediate",
      hours: "25 hrs",
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
          Portfolio Engineering
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          High-Impact Project Recommendations
        </h1>
        <p className="text-sm text-slate-400">
          Curated repositories that demonstrate production-grade deployment to recruiters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="primary" size="sm">
                  {p.difficulty}
                </Badge>
                <Badge variant="success" size="sm">
                  {p.gap}
                </Badge>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{p.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5 font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 flex items-center justify-between">
              <span className="text-xs text-slate-400">Est. {p.hours}</span>
              <Button variant="outline" size="sm" className="text-xs gap-1" onClick={() => setStartedProject(p.title)}>
                <Code2 className="w-3.5 h-3.5" /> {startedProject === p.title ? "Repo Added" : "Start Repo"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
