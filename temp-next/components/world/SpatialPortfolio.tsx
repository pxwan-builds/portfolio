"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
} from "lucide-react";
import {
  EXPERIMENTS,
  JOURNEY_STAGES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { audioEngine } from "@/lib/audio";
import CinematicLoader from "./CinematicLoader";

const WorldCanvas = dynamic(() => import("./WorldCanvas"), {
  ssr: false,
});

export default function SpatialPortfolio() {
  const galleryProjects = PROJECTS.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const activeProject = galleryProjects[activeIndex];

  const handleSelectProject = useCallback((idx: number) => {
    setActiveIndex(idx);
    audioEngine.playTick(580);
  }, []);

  const handlePrev = () => {
    const next = (activeIndex - 1 + galleryProjects.length) % galleryProjects.length;
    handleSelectProject(next);
  };

  const handleNext = () => {
    const next = (activeIndex + 1) % galleryProjects.length;
    handleSelectProject(next);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      audioEngine.playTick(680);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative w-full bg-[#030304] text-[#f5f5f7]">
      <CinematicLoader />

      {/* Persistent 3D Digital World */}
      <WorldCanvas
        activeProjectIndex={activeIndex}
        onSelectProject={handleSelectProject}
        onHoverProject={setHoveredIndex}
      />

      {/* All DOM acts float cleanly in z-10 over the 3D world */}
      <div className="relative z-10">
        {/* ============================================================
            ACT 01 — HERO: CHROME MONUMENT
           ============================================================ */}
        <section className="min-h-[100svh] flex flex-col justify-between pt-28 pb-10 px-6 md:px-12 lg:px-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            <span>ACT 01 // DIGITAL INSTALLATION</span>
            <span>{PROFILE.location.toUpperCase()} · MCA, GLS UNIVERSITY</span>
          </div>

          <div className="my-auto max-w-4xl py-12">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-mono text-xs md:text-sm uppercase tracking-[0.26em] text-[#ff4d2e] mb-6"
            >
              {PROFILE.positioning}
            </motion.p>

            <h1 className="font-display text-[clamp(3.2rem,9.5vw,8.5rem)] font-bold tracking-[-0.04em] leading-[0.88] text-zinc-50 mb-8">
              <span className="block">PAWAN</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500">
                SUTHAR
              </span>
            </h1>

            <p className="text-base md:text-xl text-zinc-300/90 max-w-xl leading-relaxed mb-10">
              {PROFILE.headline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                onClick={() => audioEngine.playTick(540)}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-zinc-50 text-zinc-950 font-mono text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#ff4d2e] hover:text-white transition-colors"
              >
                <span>Enter 3D Gallery</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full monolith-surface text-zinc-200 hover:border-white/30 font-mono text-xs uppercase tracking-[0.18em] transition-colors"
              >
                <Download size={14} />
                <span>Resume</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            <span>Move cursor to orbit · Scroll to travel</span>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-[#ff4d2e] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown size={14} className="animate-bounce" />
            </a>
          </div>
        </section>

        {/* ============================================================
            ACT 02 — IMMERSIVE 3D PROJECT GALLERY
           ============================================================ */}
        <section
          id="work"
          className="min-h-[115vh] flex flex-col justify-between py-24 px-6 md:px-12 lg:px-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff4d2e] mb-2">
                ACT 02 // SPATIAL GALLERY
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-zinc-50">
                Selected Works
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-[#ff4d2e] transition-colors"
            >
              <span>Full Archive ({PROJECTS.length})</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile-Optimized Spatial Showcase (< md) */}
          <div className="md:hidden my-8 space-y-4">
            {galleryProjects.map((proj, idx) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="block monolith-surface p-5 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="text-[#ff4d2e]">
                    {String(idx + 1).padStart(2, "0")} {"//"} {proj.category}
                  </span>
                  <span>{proj.status}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-zinc-50">
                  {proj.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {proj.overview}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 border border-white/15 font-mono text-[10px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop Spatial Gallery HUD (controls the 3D curved screens above) */}
          <div className="hidden md:block mt-auto">
            {hoveredIndex !== null && (
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff4d2e] mb-3">
                Click 3D screen to focus: {galleryProjects[hoveredIndex]?.title}
              </p>
            )}

            <div className="monolith-surface p-6 lg:p-8 grid grid-cols-12 gap-6 items-center">
              <div className="col-span-7 space-y-3">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#ff4d2e]">
                    {activeProject.id} / {activeProject.category}
                  </span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{activeProject.status}</span>
                </div>
                <h3 className="font-display text-3xl lg:text-4xl font-bold text-zinc-50">
                  {activeProject.title}
                </h3>
                <p className="text-sm lg:text-base text-zinc-300 max-w-2xl leading-relaxed">
                  {activeProject.overview}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-white/15 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-5 flex flex-col items-end justify-between gap-5">
                {/* Screen index switcher */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="p-2.5 border border-white/15 text-zinc-300 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  {galleryProjects.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => handleSelectProject(idx)}
                      className={`h-9 w-9 font-mono text-xs border transition-colors ${
                        idx === activeIndex
                          ? "bg-[#ff4d2e] border-[#ff4d2e] text-white font-semibold"
                          : "border-white/15 text-zinc-400 hover:text-white hover:border-white/35"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="p-2.5 border border-white/15 text-zinc-300 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>

                {/* Case Study / Live Demo / GitHub actions */}
                <div className="flex flex-wrap items-center justify-end gap-3">
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                    >
                      <GithubIcon size={14} />
                      <span>Source</span>
                    </a>
                  )}
                  {activeProject.liveDemo && (
                    <a
                      href={activeProject.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 font-mono text-xs uppercase tracking-wider text-zinc-200 hover:border-white/40 transition-colors"
                    >
                      <ExternalLink size={14} />
                      <span>Demo</span>
                    </a>
                  )}
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-50 text-zinc-950 font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#ff4d2e] hover:text-white transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            ACT 03 — TYPOGRAPHIC STORYTELLING & SKILLS
           ============================================================ */}
        <section
          id="about"
          className="py-28 md:py-40 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#030304]/80 backdrop-blur-[2px]"
        >
          <div className="max-w-7xl mx-auto space-y-20">
            <div className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff4d2e]">
                  ACT 03 // TYPOGRAPHIC MANIFESTO
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
                >
                  <span>Full Bio</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              <h2 className="font-display text-[clamp(2.1rem,5.4vw,5.2rem)] font-bold tracking-[-0.03em] leading-[0.98] text-zinc-50 max-w-6xl">
                {PROFILE.manifesto}
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-white/[0.08]">
                <div className="lg:col-span-7 space-y-4 text-zinc-300 text-base md:text-lg leading-relaxed">
                  <p>{PROFILE.intro}</p>
                  <p className="text-zinc-400">{PROFILE.introExtended}</p>
                </div>
                <div className="lg:col-span-5 space-y-4 font-mono text-xs">
                  {PROFILE.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="border-b border-white/[0.08] pb-4 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-zinc-100 text-sm font-sans font-semibold">
                          {edu.degree}
                        </p>
                        <p className="text-zinc-400 mt-1">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                      <span className="text-[#ff4d2e] uppercase tracking-wider">
                        {edu.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Development Journey Strip */}
            <div className="space-y-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Evolution // Development Journey
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {JOURNEY_STAGES.map((stage) => (
                  <div
                    key={stage.index}
                    className="border-t border-white/[0.12] pt-5 space-y-3"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-[#ff4d2e]">
                        {stage.index} / {stage.phase}
                      </span>
                      <span className="text-zinc-500">{stage.context}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-zinc-100">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Categorized Technical Matrix (No progress bars, no card grids) */}
            <div className="space-y-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Technical Stack // Working Proficiency &amp; Exploration
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {(["Frontend", "Backend", "Database", "Creative & AI"] as const).map(
                  (cat) => (
                    <div key={cat} className="space-y-4 border-t border-white/[0.12] pt-5">
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-200">
                        {cat}
                      </h3>
                      <ul className="space-y-2.5">
                        {SKILLS.filter((s) => s.category === cat).map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-center justify-between text-sm text-zinc-300"
                          >
                            <span>{skill.name}</span>
                            {skill.level === "Exploring" && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#ff4d2e]">
                                Exploring
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            ACT 04 — EXPERIMENTS: DIGITAL PLAYGROUND
           ============================================================ */}
        <section
          id="experiments"
          className="py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#030304]/75"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff4d2e] mb-3">
                  ACT 04 // DIGITAL PLAYGROUND
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-50">
                  AI, CAD &amp; Spatial Experiments
                </h2>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                Active R&amp;D · Tools &amp; Explorations
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {EXPERIMENTS.map((exp) => (
                <div
                  key={exp.index}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-white/[0.02] transition-colors px-2"
                >
                  <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                    <span className="text-[#ff4d2e]">{exp.index}</span>
                    <span className="text-zinc-500">{exp.tag}</span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-bold text-zinc-100">
                      {exp.title}
                    </h3>
                    <span className="inline-block mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400 border border-white/15 px-2.5 py-0.5">
                      {exp.status}
                    </span>
                  </div>
                  <p className="lg:col-span-4 text-sm md:text-base text-zinc-300 leading-relaxed">
                    {exp.summary}
                  </p>
                  <div className="lg:col-span-2 flex flex-wrap lg:justify-end gap-1.5">
                    {exp.tools.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 border border-white/10 font-mono text-[10px] text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            ACT 05 — SIGNAL: CONTACT
           ============================================================ */}
        <section
          id="contact"
          className="py-28 md:py-40 px-6 md:px-12 lg:px-20 border-t border-white/[0.08]"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff4d2e]">
              ACT 05 // SIGNAL
            </p>
            <h2 className="font-display text-[clamp(2.4rem,6.5vw,6rem)] font-bold tracking-[-0.035em] leading-[0.94] text-zinc-50 max-w-4xl">
              Let&apos;s build something memorable.
            </h2>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/contact"
                onClick={() => audioEngine.playTick(600)}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-50 text-zinc-950 font-mono text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#ff4d2e] hover:text-white transition-colors"
              >
                <span>Open Contact Form</span>
                <ArrowUpRight size={15} />
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full monolith-surface font-mono text-xs text-zinc-200 hover:border-white/30 transition-colors"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-300">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-[#ff4d2e]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 ml-auto">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-3 monolith-surface rounded-full text-zinc-300 hover:text-white transition-colors"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 monolith-surface rounded-full text-zinc-300 hover:text-white transition-colors"
                >
                  <LinkedinIcon size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
