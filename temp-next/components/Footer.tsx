import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-white/[0.08] bg-[#030304] px-6 md:px-12 lg:px-20 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-100">
            {PROFILE.name}
          </span>
          <span className="hidden sm:inline text-zinc-700">·</span>
          <span className="font-mono text-xs text-zinc-500">
            {PROFILE.location}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
          <Link href="/#work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/#experiments" className="hover:text-white transition-colors">
            Experiments
          </Link>
          <Link href="/projects" className="hover:text-white transition-colors">
            Archive
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <a
            href={PROFILE.resumePath}
            download
            className="inline-flex items-center gap-1 text-[#ff4d2e] hover:text-white transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight size={12} />
          </a>
        </nav>

        <div className="font-mono text-[11px] text-zinc-500">
          © {new Date().getFullYear()} {PROFILE.name}
        </div>
      </div>
    </footer>
  );
}
