"use client";

import { Download, GraduationCap, Layers } from "lucide-react";
import { JOURNEY_STAGES, PROFILE } from "@/data/portfolio";

export default function ResumePage() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = PROFILE.resumePath;
    link.download = "resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 studio-grid">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-3">
              03 / Curriculum Vitae
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50">
              Resume
            </h1>
            <p className="text-zinc-400 text-base mt-2">
              {PROFILE.name} · {PROFILE.positioning}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-zinc-50 text-zinc-950 font-semibold text-sm hover:bg-sky-200 transition-colors self-start sm:self-auto"
          >
            <Download size={16} />
            <span>Download Resume (PDF)</span>
          </button>
        </div>

        <div className="rounded-3xl glass-panel p-7 md:p-10 space-y-8">
          <div className="space-y-3 border-b border-white/[0.08] pb-6">
            <h2 className="font-display text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
              <Layers size={18} className="text-sky-300" />
              <span>Profile Summary</span>
            </h2>
            <p className="text-zinc-300 leading-relaxed">{PROFILE.intro}</p>
            <p className="text-zinc-400 leading-relaxed">{PROFILE.introExtended}</p>
          </div>

          <div className="space-y-4 border-b border-white/[0.08] pb-6">
            <h2 className="font-display text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
              <GraduationCap size={18} className="text-emerald-300" />
              <span>Education</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROFILE.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300 mb-1">
                    {edu.status}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    {edu.degree}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-1">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-zinc-100">
              Development Evolution
            </h2>
            <div className="space-y-3">
              {JOURNEY_STAGES.map((stage) => (
                <div
                  key={stage.index}
                  className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      {stage.index} · {stage.title}
                    </h3>
                    <span className="font-mono text-xs text-sky-300">
                      {stage.context}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
