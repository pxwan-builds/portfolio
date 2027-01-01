"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor]");
      if (interactive) {
        setIsPointer(true);
        const customLabel = interactive.getAttribute("data-cursor");
        setLabel(customLabel && customLabel !== "link" ? customLabel : null);
      } else {
        setIsPointer(false);
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/[0.03] backdrop-blur-[2px] flex items-center justify-center transition-[width,height,border-color,background-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: label ? 76 : isPointer ? 44 : 28,
          height: label ? 76 : isPointer ? 44 : 28,
          borderColor: isPointer ? "rgba(125, 211, 252, 0.7)" : "rgba(255, 255, 255, 0.22)",
          backgroundColor: label ? "rgba(125, 211, 252, 0.12)" : "rgba(255, 255, 255, 0.02)",
        }}
      >
        {label && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-200">
            {label}
          </span>
        )}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300"
        style={{ x: cursorX, y: cursorY }}
      />
    </>
  );
}
