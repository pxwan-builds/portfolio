"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CinematicLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const t = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(t);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => setDone(true), 260);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-[#030304] flex flex-col justify-between p-6 md:p-12 pointer-events-auto"
          aria-label="Loading 3D environment"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            <span>PAWAN SUTHAR // ARCHIVE</span>
            <span>INITIALIZING WEBGL WORLD</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-8">
            {/* Abstract rotating geometric ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="relative h-24 w-24 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border border-white/15" />
              <div className="absolute inset-2 rounded-full border border-t-[#ff4d2e] border-r-transparent border-b-white/25 border-l-transparent" />
              <div className="h-3 w-3 rotate-45 border border-zinc-200" />
            </motion.div>

            <div className="text-center space-y-2">
              <p className="font-mono text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 tabular-nums">
                {String(progress).padStart(3, "0")}%
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                Loading Spatial Environment
              </p>
            </div>
          </div>

          <div className="w-full">
            <div className="h-px w-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#ff4d2e]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.12 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
