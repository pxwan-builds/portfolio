"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_STAGES } from "@/data/portfolio";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-timeline-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-4">
          <span>05 /</span>
          <span>Development Journey</span>
        </div>
        <SplitText
          as="h2"
          text="How my work has evolved."
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-zinc-50 mb-16"
        />

        <div className="relative pl-6 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-[7px] md:left-[15px] top-2 bottom-2 w-px bg-white/10"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[7px] md:left-[15px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-sky-300 via-indigo-400 to-emerald-400"
          />

          <div className="space-y-8">
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={stage.index}
                data-timeline-card
                className="relative group"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] md:-left-[38px] top-6 h-3 w-3 rounded-full border-2 border-sky-300 bg-[#050507] group-hover:scale-125 group-hover:bg-sky-300 transition-all duration-300"
                />

                <div className="rounded-3xl glass-panel p-6 md:p-8 hover:border-white/20 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300">
                      {stage.index} · {stage.phase}
                    </span>
                    <span className="px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border border-white/10 bg-white/[0.03] text-zinc-300">
                      {stage.context}
                    </span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold text-zinc-50 mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-5 max-w-3xl">
                    {stage.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {stage.focus.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
