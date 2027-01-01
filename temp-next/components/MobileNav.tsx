"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const LINKS = [
  { href: "/#work", label: "Work", index: "01" },
  { href: "/#about", label: "About", index: "02" },
  { href: "/#experiments", label: "Experiments", index: "03" },
  { href: "/projects", label: "Archive", index: "04" },
  { href: "/contact", label: "Contact", index: "05" },
];

export default function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const previousActive = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => {
      document.querySelector<HTMLButtonElement>("[data-mobile-nav-close]")?.focus();
    }, 50);
    return () => {
      window.clearTimeout(t);
      previousActive?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            role="presentation"
          />

          <motion.div
            id="mobile-nav-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 h-full w-[84%] max-w-[340px] bg-[#07080a] border-l border-white/10 flex flex-col justify-between p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff4d2e] mt-0.5">
                    Spatial Index
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  data-mobile-nav-close
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full border border-white/15 text-zinc-300 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-8 space-y-2">
                {LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.06] text-zinc-300 hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#ff4d2e]">
                        {item.index}
                      </span>
                      <span className="font-display text-lg">{item.label}</span>
                    </span>
                    <ArrowUpRight size={16} className="text-zinc-500" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="block font-mono text-xs text-[#ff4d2e] hover:underline"
              >
                {PROFILE.email}
              </a>
              <p className="font-mono text-[11px] text-zinc-500">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
