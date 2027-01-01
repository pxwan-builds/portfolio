import Link from "next/link";
import { ArrowUpRight, Bot, GraduationCap, Layers, MapPin } from "lucide-react";
import { EXPERIMENTS, PRINCIPLES, PROFILE } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 studio-grid">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
            01 / About
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-zinc-50 leading-[1.04]">
            {PROFILE.manifesto}
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
            {PROFILE.positioning}
          </p>
        </div>

        <div className="rounded-3xl glass-panel p-7 md:p-10 space-y-6">
          <p className="text-lg text-zinc-200 leading-relaxed">{PROFILE.intro}</p>
          <p className="text-base text-zinc-400 leading-relaxed">
            {PROFILE.introExtended}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <GraduationCap size={18} className="text-sky-300" />
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] text-zinc-300">
                    {edu.status}
                  </span>
                </div>
                <h2 className="font-display text-lg font-semibold text-zinc-100">
                  {edu.degree}
                </h2>
                <p className="font-mono text-xs text-zinc-400 mt-1">
                  {edu.institution} · {edu.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-zinc-50 flex items-center gap-2.5">
            <Layers size={20} className="text-sky-300" />
            <span>How I Approach Building</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl glass-panel p-6 space-y-2"
              >
                <span className="font-mono text-xs text-sky-300">
                  {item.index}
                </span>
                <h3 className="font-display text-lg font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-zinc-50 flex items-center gap-2.5">
            <Bot size={20} className="text-emerald-300" />
            <span>Current Areas of Exploration</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPERIMENTS.map((exp) => (
              <div
                key={exp.index}
                className="rounded-2xl glass-panel p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-sky-300">
                    {exp.index} / {exp.tag}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {exp.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-zinc-100">
                  {exp.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl glass-panel p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <MapPin size={17} className="text-sky-300" />
            <span>{PROFILE.location}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-50 text-zinc-950 font-medium text-sm hover:bg-sky-200 transition-colors"
            >
              <span>View Projects</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-zinc-200 hover:border-sky-300/40 text-sm transition-colors"
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
