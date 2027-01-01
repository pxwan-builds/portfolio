"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, Volume2, VolumeX } from "lucide-react";
import MobileNav from "./MobileNav";
import { audioEngine } from "@/lib/audio";

const NAV_ITEMS = [
  { href: "/#work", label: "Work", match: "/projects" },
  { href: "/#about", label: "About", match: "/about" },
  { href: "/#experiments", label: "Experiments", match: "/experiments" },
  { href: "/contact", label: "Contact", match: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const handleAudioToggle = () => {
    const next = audioEngine.toggle();
    setAudioOn(next);
    if (next) audioEngine.playTick(620);
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-5 md:px-10 py-5 flex items-center justify-between pointer-events-none"
      >
        <Link
          href="/"
          onClick={() => audioEngine.playTick(480)}
          className="pointer-events-auto flex items-center gap-3 text-xs md:text-sm font-mono uppercase tracking-[0.22em] text-zinc-100 hover:text-[#ff4d2e] transition-colors"
        >
          <span className="h-2 w-2 bg-[#ff4d2e] inline-block" />
          <span>Pawan Suthar</span>
        </Link>

        <nav
          className="pointer-events-auto hidden md:flex items-center gap-7 px-6 py-2.5 monolith-surface rounded-full"
          aria-label="Spatial navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.match);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => audioEngine.playTick(540)}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "text-[#ff4d2e]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handleAudioToggle}
            aria-label={audioOn ? "Mute ambient audio" : "Enable ambient audio"}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 monolith-surface rounded-full font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
          >
            {audioOn ? (
              <Volume2 size={13} className="text-[#ff4d2e]" />
            ) : (
              <VolumeX size={13} className="text-zinc-500" />
            )}
            <span>{audioOn ? "Audio On" : "Audio Off"}</span>
          </button>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-controls="mobile-nav-panel"
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 monolith-surface rounded-full text-zinc-200 hover:text-white"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} />
          </button>
        </div>
      </motion.header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
