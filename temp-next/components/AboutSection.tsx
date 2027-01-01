"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, GraduationCap, Cpu, Sparkles } from "lucide-react";
import { PROFILE, PRINCIPLES } from "@/data/portfolio";
import SplitText from "./SplitText";

export default function AboutSection() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
            <span>01 /</span>
            <span>Identity &amp; Approach</span>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 hover:text-sky-300 transition-colors"
          >
            <span>Full Story</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-8">
            <SplitText
              as="h2"
              text={PROFILE.manifesto}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-zinc-50"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="space-y-5 text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl"
            >
              <p>{PROFILE.intro}</p>
              <p>{PROFILE.introExtended}</p>
            </motion.div>

            <div className="pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                How I Build
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRINCIPLES.map((item, idx) => {
                  const isActive = activePrinciple === idx;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      onClick={() => setActivePrinciple(idx)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? "bg-white/[0.06] border-sky-300/40 text-zinc-50 shadow-[0_0_30px_rgba(125,211,252,0.08)]"
                          : "bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                      }`}
                    >
                      <span className="block font-mono text-[11px] text-sky-300 mb-1.5">
                        {item.index}
                      </span>
                      <span className="block font-display text-sm font-semibold">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activePrinciple}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-4 p-5 rounded-2xl glass-panel text-sm md:text-base text-zinc-300 leading-relaxed"
              >
                {PRINCIPLES[activePrinciple].body}
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sky-400/10 via-indigo-500/5 to-emerald-400/10 blur-2xl"
            />
            <div className="relative rounded-3xl glass-panel p-7 md:p-8 space-y-6 overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Builder Profile
                </span>
                <span className="px-2.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  MCA · GLS University
                </span>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sky-300">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Positioning
                    </p>
                    <p className="text-sm md:text-base text-zinc-100 font-medium mt-0.5">
                      {PROFILE.positioning}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-indigo-300">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Education
                    </p>
                    <p className="text-sm md:text-base text-zinc-100 font-medium mt-0.5">
                      Master of Computer Applications (MCA)
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      GLS University · Prior: BCA, JG University
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-emerald-300">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Location
                    </p>
                    <p className="text-sm md:text-base text-zinc-100 font-medium mt-0.5">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sky-300">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Direct Contact
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm md:text-base text-sky-300 hover:text-sky-200 transition-colors mt-0.5 inline-block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
