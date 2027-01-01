"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_70%_42%,rgba(125,211,252,0.12),transparent_50%)]"
    />
  ),
});

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-28 pb-10 px-6 md:px-12 lg:px-20 studio-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_40%,rgba(125,211,252,0.11),transparent_52%),radial-gradient(ellipse_at_18%_78%,rgba(129,140,248,0.09),transparent_48%)]"
      />

      <HeroScene3D />

      {/* Top telemetry strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4"
      >
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span>MCA · GLS University · Building &amp; Experimenting</span>
        </div>
        <div className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 hidden sm:block">
          {PROFILE.location.toUpperCase()} · {PROFILE.coordinates}
        </div>
      </motion.div>

      {/* Main Editorial Split */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-12 md:py-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-xs md:text-sm uppercase tracking-[0.22em] text-sky-300/90 mb-5"
          >
            {PROFILE.positioning}
          </motion.p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.035em] leading-[0.94] text-zinc-50 mb-7">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                PAWAN
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-sky-200 to-indigo-300"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                SUTHAR
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-zinc-300/90 max-w-xl leading-relaxed mb-9"
          >
            {PROFILE.headline} Turning practical business challenges into clean software with full-stack code, AI-assisted workflows, and 3D web experimentation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="EXPLORE"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-zinc-50 text-zinc-950 font-medium text-sm tracking-wide hover:bg-sky-200 transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glass-panel text-zinc-100 hover:border-sky-300/40 text-sm font-medium transition-colors"
              >
                <Download size={15} className="text-sky-300" />
                <span>Resume PDF</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 text-sm transition-colors"
              >
                <span>Get in Touch</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 max-w-7xl w-full mx-auto flex items-end justify-between gap-4 pt-6 border-t border-white/[0.07]"
      >
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
          >
            <GithubIcon size={17} />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
          >
            <LinkedinIcon size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Pawan Suthar"
            className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
          >
            <Mail size={17} />
          </a>
          <span className="hidden md:inline-block ml-2 font-mono text-xs text-zinc-500">
            Move cursor to interact with 3D core
          </span>
        </div>

        <a
          href="#about"
          className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 hover:text-sky-300 transition-colors"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 group-hover:border-sky-300/50 transition-colors">
            <ArrowDown size={14} className="animate-bounce" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
