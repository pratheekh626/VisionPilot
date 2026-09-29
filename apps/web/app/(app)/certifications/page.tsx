"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, CheckCircle2, ExternalLink, Calendar } from "lucide-react";
import { useState } from "react";

export default function CertificationsPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const certs = [
    {
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      date: "Issued Aug 2025",
      id: "CERT-DL-84920",
      status: "Verified",
    },
    {
      name: "AWS Certified Machine Learning – Specialty",
      issuer: "Amazon Web Services",
      date: "In Progress (Est. Nov 2026)",
      id: "TARGET",
      status: "In Progress",
    },
    {
      name: "TensorFlow Developer Certificate",
      issuer: "Google Developers",
      date: "Issued Jan 2025",
      id: "CERT-TF-39104",
      status: "Verified",
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-400">
            Credentials
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Certifications & Industry Credentials
          </h1>
          <p className="text-sm text-slate-400">
            Third-party verified certifications feeding your profile match score.
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => setShowAddForm((visible) => !visible)}>
          Add New Certificate
        </Button>
      </div>

      {showAddForm && (
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-primary-500/30 space-y-3">
          <p className="text-sm font-semibold text-white">Certificate upload is ready for your next credential.</p>
          <p className="text-xs text-slate-400">Connect verification when the credential service is enabled.</p>
          <Button variant="secondary" size="sm" onClick={() => setShowAddForm(false)}>Close</Button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certs.map((c) => (
          <div
            key={c.name}
            className="p-6 rounded-3xl bg-[#111122] border border-white/10 shadow-xl flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 text-primary-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <Badge variant={c.status === "Verified" ? "success" : "warning"} size="sm">
                  {c.status}
                </Badge>
              </div>
              <h3 className="text-base font-bold text-white">{c.name}</h3>
              <p className="text-xs text-slate-400">{c.issuer}</p>
              <div className="text-[11px] text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {c.date}
              </div>
            </div>
            <div className="pt-3 border-t border-white/5 font-mono text-[10px] text-slate-500">
              ID: {c.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
