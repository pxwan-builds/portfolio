"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Box,
  Code2,
  Database,
  FileCode2,
  Layers,
  Layout,
  ScanText,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SKILLS, SkillNode } from "@/data/portfolio";
import SplitText from "./SplitText";

const CATEGORIES: Array<"All" | SkillNode["category"]> = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Creative & AI",
];

function getSkillIcon(key: string) {
  switch (key) {
    case "react":
    case "next":
      return <Layout size={20} className="text-sky-300" />;
    case "ts":
    case "js":
      return <Code2 size={20} className="text-sky-300" />;
    case "html":
      return <FileCode2 size={20} className="text-amber-300" />;
    case "tailwind":
    case "motion":
      return <Sparkles size={20} className="text-indigo-300" />;
    case "node":
      return <Server size={20} className="text-emerald-300" />;
    case "express":
      return <Terminal size={20} className="text-zinc-200" />;
    case "php":
      return <Layers size={20} className="text-indigo-300" />;
    case "mongo":
    case "mysql":
      return <Database size={20} className="text-emerald-400" />;
    case "ai":
    case "claude":
    case "antigravity":
      return <Bot size={20} className="text-sky-300" />;
    case "ocr":
      return <ScanText size={20} className="text-cyan-300" />;
    case "cad":
      return <Box size={20} className="text-amber-300" />;
    default:
      return <Code2 size={20} className="text-zinc-300" />;
  }
}

export default function SkillsSection() {
  const [category, setCategory] = useState<"All" | SkillNode["category"]>("All");
  const [hovered, setHovered] = useState<SkillNode | null>(SKILLS[0]);

  const filtered =
    category === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === category);

  return (
    <section
      id="skills"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-indigo-500/[0.07] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-4">
              <span>02 /</span>
              <span>Skills &amp; Technologies</span>
            </div>
            <SplitText
              as="h2"
              text="Tools I build and experiment with."
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-zinc-50"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const nextList =
                      cat === "All"
                        ? SKILLS
                        : SKILLS.filter((s) => s.category === cat);
                    if (nextList.length > 0) setHovered(nextList[0]);
                  }}
                  className={`relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-zinc-950 font-semibold"
                      : "text-zinc-400 hover:text-zinc-100 border border-white/10 bg-white/[0.02]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-cat-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-zinc-50 z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Inspector Readout */}
        <div className="mb-8 rounded-2xl glass-panel px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
              {hovered ? hovered.category : "Stack"}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="font-display font-semibold text-zinc-100">
              {hovered?.name}
            </span>
            {hovered && (
              <span
                className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border ${
                  hovered.level === "Exploring"
                    ? "bg-amber-400/10 border-amber-400/30 text-amber-300"
                    : "bg-emerald-400/10 border-emerald-400/30 text-emerald-300"
                }`}
              >
                {hovered.level}
              </span>
            )}
          </div>
          <p className="text-sm text-zinc-400">{hovered?.detail}</p>
        </div>

        {/* Spatial Matrix Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, idx) => {
              const isSelected = hovered?.name === skill.name;
              return (
                <motion.button
                  layout
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setHovered(skill)}
                  onFocus={() => setHovered(skill)}
                  onClick={() => setHovered(skill)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: idx * 0.02 }}
                  whileHover={{ y: -4 }}
                  className={`group relative text-left p-5 rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isSelected
                      ? "bg-white/[0.06] border-sky-300/40 shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
                      : "bg-[#0b0c12]/80 border-white/[0.07] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:scale-110 transition-transform duration-300">
                      {getSkillIcon(skill.key)}
                    </div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        skill.level === "Exploring"
                          ? "text-amber-300/90"
                          : "text-zinc-500"
                      }`}
                    >
                      {skill.level === "Exploring" ? "Exploring" : "Active"}
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold text-zinc-100 group-hover:text-sky-200 transition-colors">
                    {skill.name}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500 mt-1">
                    {skill.category}
                  </p>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
