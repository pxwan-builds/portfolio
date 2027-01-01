"use client";

import { motion } from "framer-motion";
import { Bot, Box, Cpu, Sparkles, Workflow } from "lucide-react";
import { EXPERIMENTS } from "@/data/portfolio";
import SplitText from "./SplitText";

function getExperimentIcon(index: string) {
  switch (index) {
    case "01":
      return <Bot size={20} className="text-sky-300" />;
    case "02":
      return <Sparkles size={20} className="text-indigo-300" />;
    case "03":
      return <Box size={20} className="text-amber-300" />;
    default:
      return <Workflow size={20} className="text-emerald-300" />;
  }
}

export default function AIExperimentationSection() {
  return (
    <section
      id="ai-lab"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-96 w-96 rounded-full bg-sky-400/[0.06] blur-[130px]"
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-4">
              <span>03 /</span>
              <span>AI &amp; Experimentation Lab</span>
            </div>
            <SplitText
              as="h2"
              text="Where AI workflows meet 3D &amp; practical craft."
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-zinc-50 max-w-3xl"
            />
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 self-start lg:self-auto">
            <Cpu size={14} className="text-sky-300" />
            <span>Active R&amp;D · Tools &amp; Prototypes</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIMENTS.map((exp, idx) => (
            <motion.article
              key={exp.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="group rounded-3xl glass-panel p-7 md:p-8 flex flex-col justify-between hover:border-sky-300/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                      {getExperimentIcon(exp.index)}
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                      {exp.index} / {exp.tag}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border ${
                      exp.status === "Active Workflow"
                        ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-300"
                        : exp.status === "Experimenting"
                        ? "bg-amber-400/10 border-amber-400/30 text-amber-300"
                        : "bg-sky-400/10 border-sky-400/30 text-sky-300"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-zinc-50 mb-3 group-hover:text-sky-200 transition-colors">
                  {exp.title}
                </h3>
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6">
                  {exp.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.07]">
                {exp.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
