"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle2, AlertTriangle, Upload, RefreshCw, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

export default function ResumePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const missingKeywords = ["MLflow", "TensorRT", "Kubernetes", "PyTorch Lightning", "Kafka"];
  const strongKeywords = ["Python", "FastAPI", "Docker", "Scikit-Learn", "Computer Vision"];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
            Resume Intelligence
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            ATS Resume Analysis
          </h1>
          <p className="text-sm text-slate-400">
            Automated screening against top tech company applicant tracking systems.
          </p>
        </div>
        <input ref={fileInputRef} type="file" accept="application/pdf" className="hidden" onChange={(event) => setUploadedFile(event.target.files?.[0]?.name ?? null)} />
        <Button variant="gradient" size="md" className="gap-2" onClick={() => fileInputRef.current?.click()}>
          <Upload className="w-4 h-4" /> Upload New Resume (PDF)
        </Button>
      </div>

      {uploadedFile && <p className="text-xs text-emerald-400">Selected {uploadedFile}. Resume analysis will start when the API is connected.</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ATS Score Card */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-[#111122] border border-white/10 shadow-2xl space-y-6 text-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Overall ATS Compatibility
          </span>
          <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-accent-400">
              91
            </div>
            <span className="text-xs text-slate-400 block absolute bottom-6">out of 100</span>
          </div>

          <Badge variant="success" size="lg">
            High ATS Pass Probability (Top 8%)
          </Badge>

          <p className="text-xs text-slate-300 leading-relaxed pt-2">
            Your resume passes standard recruiter keyword filters for <strong>AI/ML Engineer</strong> and <strong>Data Scientist</strong> roles with high precision.
          </p>
        </div>

        {/* Breakdown Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white">Recommended Improvements</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-bold text-white block">Add MLOps Serving Metrics</span>
                  <p className="text-slate-300">
                    Include concrete latency or throughput metrics for your deployed Computer Vision model.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-bold text-white block">Strong Action Verbs Detected</span>
                  <p className="text-slate-300">
                    Excellent usage of words like &quot;Engineered&quot;, &quot;Synthesized&quot;, and &quot;Deployed&quot;.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Missing Keywords */}
          <div className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Missing High-Value Keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {missingKeywords.map((k) => (
                <span
                  key={k}
                  className="px-3 py-1 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium"
                >
                  + {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
