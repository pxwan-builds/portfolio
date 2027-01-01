"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";
import SplitText from "./SplitText";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full bg-sky-400/[0.07] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="rounded-[2rem] glass-panel p-8 sm:p-12 md:p-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-5">
            <span>06 /</span>
            <span>Initiate Collaboration</span>
          </div>

          <SplitText
            as="h2"
            text="Let's build something remarkable together."
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.03] text-zinc-50 max-w-3xl mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-zinc-400 text-base md:text-lg max-w-2xl mb-10 mx-auto md:mx-0"
          >
            Open to full-stack engineering roles, MERN stack collaborations, and automation-focused web projects. Reach out directly or send a message via the contact page.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10">
            <MagneticButton>
              <Link
                href="/contact"
                data-cursor="MESSAGE"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-zinc-50 text-zinc-950 font-semibold text-sm hover:bg-sky-200 transition-colors"
              >
                <span>Open Contact Form</span>
                <ArrowUpRight size={16} />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/15 bg-white/[0.03] text-zinc-100 hover:border-sky-300/40 text-sm font-mono transition-colors"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-emerald-300" />
                    <span className="text-emerald-300">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-sky-300" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </MagneticButton>
          </div>

          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="p-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-sky-300 hover:border-sky-300/40 transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>

            <div className="font-mono text-xs text-zinc-500">
              {PROFILE.address} · {PROFILE.phone}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
