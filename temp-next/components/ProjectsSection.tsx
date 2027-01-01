"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  ExternalLink,
  MessageCircle,
  ScanText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import SplitText from "./SplitText";
import MagneticButton from "./MagneticButton";

export function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  if (project.slug === "autoflow") {
    return (
      <div className="relative h-full min-h-[290px] rounded-2xl border border-emerald-400/20 bg-[#070b0d] p-5 md:p-6 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl"
        />
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-300">
            <ShieldCheck size={14} />
            <span>AUTOFLOW // DOCUMENT &amp; OCR ENGINE</span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300">
            MERN + OCR
          </span>
        </div>

        <div className="my-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3">
            <p className="font-mono text-[10px] text-zinc-500 uppercase">Documents</p>
            <p className="font-display text-base md:text-lg font-bold text-emerald-300 mt-1">
              RC · PUC · Ins
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3">
            <p className="font-mono text-[10px] text-zinc-500 uppercase">Access</p>
            <p className="font-display text-base md:text-lg font-bold text-zinc-100 mt-1">
              Role-Based
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3">
            <p className="font-mono text-[10px] text-zinc-500 uppercase">Reports</p>
            <p className="font-display text-base md:text-lg font-bold text-zinc-100 mt-1">
              PDF · Excel
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ScanText size={16} className="text-emerald-300" />
            <span className="font-mono text-xs text-zinc-300">
              Tesseract OCR → Expiry Extraction → Workflow Alerts
            </span>
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>
    );
  }

  if (project.slug === "laxmi-carving") {
    return (
      <div className="relative h-full min-h-[290px] rounded-2xl border border-amber-300/20 bg-[#0d0a07] p-5 md:p-6 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl"
        />
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300">
            <Sparkles size={14} />
            <span>LAXMI CARVING // HERITAGE WOODCRAFT</span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300">
            BUSINESS BRAND
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between">
            <span className="font-display text-sm text-zinc-100">
              Handcrafted Wooden Mandir Collection
            </span>
            <span className="font-mono text-[10px] text-amber-300">Showcase</span>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between">
            <span className="font-display text-sm text-zinc-100">
              Traditional Carved Swing Series
            </span>
            <span className="font-mono text-[10px] text-amber-300">Storytelling</span>
          </div>
        </div>

        <div className="rounded-xl bg-emerald-400/10 border border-emerald-400/25 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle size={15} className="text-emerald-300" />
            <span className="font-mono text-xs text-emerald-200">
              Direct WhatsApp Product Enquiry Flow
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase text-emerald-300">Live UX</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[290px] rounded-2xl border border-sky-400/20 bg-[#070910] p-5 md:p-6 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
          <Box size={14} />
          <span>3D SPATIAL LAB // ARCHITECTURAL PREVIEW</span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300">
          EXPERIMENTAL
        </span>
      </div>

      <div className="my-5 space-y-2.5">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between">
          <span className="font-mono text-xs text-zinc-300">
            01. Floor-Plan Interpretation
          </span>
          <span className="font-mono text-[10px] text-sky-300">AI Prototype</span>
        </div>
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between">
          <span className="font-mono text-xs text-zinc-300">
            02. Interior &amp; Exterior 3D Environments
          </span>
          <span className="font-mono text-[10px] text-indigo-300">Three.js</span>
        </div>
      </div>

      <div className="font-mono text-[11px] text-zinc-400 flex items-center justify-between">
        <span>Interactive Spatial Exploration</span>
        <span className="text-amber-300">In Development</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-4">
              <span>04 /</span>
              <span>Selected Case Studies</span>
            </div>
            <SplitText
              as="h2"
              text="Products, business showcases &amp; 3D experiments."
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-zinc-50 max-w-3xl"
            />
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-sky-300 transition-colors"
          >
            <span>All {PROJECTS.length} Projects</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Featured Editorial Showcases */}
        <div className="space-y-10 mb-14">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 1;
            const statusClass =
              project.status === "Experimental / In Development"
                ? "bg-amber-400/10 border-amber-400/30 text-amber-300"
                : project.status === "Business Project"
                ? "bg-amber-300/10 border-amber-300/30 text-amber-200"
                : "bg-emerald-400/10 border-emerald-400/30 text-emerald-300";

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-3xl glass-panel p-6 sm:p-8 md:p-10 hover:border-white/20 transition-colors duration-500"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
                      <span className="text-sky-300">{project.id} /</span>
                      <span>{project.category}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${statusClass}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl md:text-4xl font-bold text-zinc-50 tracking-tight mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm font-mono uppercase tracking-[0.15em] text-zinc-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-zinc-300 text-base leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <MagneticButton strength={0.2}>
                        <Link
                          href={`/projects/${project.slug}`}
                          data-cursor="CASE"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-50 text-zinc-950 font-medium text-sm hover:bg-sky-200 transition-colors"
                        >
                          <span>Read Case Study</span>
                          <ArrowUpRight size={15} />
                        </Link>
                      </MagneticButton>

                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-zinc-200 hover:border-sky-300/40 hover:text-sky-200 text-sm transition-colors"
                        >
                          <ExternalLink size={14} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-zinc-100 text-sm transition-colors"
                        >
                          <GithubIcon size={14} />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ y: -4, rotateX: 1.5, rotateY: isEven ? 1.5 : -1.5 }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    className={`lg:col-span-6 ${isEven ? "lg:order-1" : ""}`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="OPEN"
                      className="block focus:outline-none"
                    >
                      <ProjectPreviewVisual project={project} />
                    </Link>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Systems & Utilities */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-5">
            Additional Systems &amp; Builds
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {moreProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-2xl glass-panel p-5 flex flex-col justify-between hover:border-sky-300/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-sky-300">
                      {project.id} /
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-zinc-500 group-hover:text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold text-zinc-100 mb-1.5 group-hover:text-sky-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {project.overview}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.04] font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
