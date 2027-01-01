import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectsIndex() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 studio-grid">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90 mb-3">
            02 / Project Archive
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-zinc-50 mb-4">
            Selected Projects &amp; Experiments
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl">
            Full-stack products, real-world business showcases, PHP/MySQL systems, Linux utilities, and experimental 3D web prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => {
            const statusClass =
              project.status === "Experimental / In Development"
                ? "bg-amber-400/10 border-amber-400/30 text-amber-300"
                : project.status === "Business Project"
                ? "bg-amber-300/10 border-amber-300/30 text-amber-200"
                : project.status === "Flagship"
                ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-300"
                : "bg-white/[0.04] border-white/10 text-zinc-300";

            return (
              <article
                key={project.slug}
                className="group rounded-3xl glass-panel p-7 md:p-9 flex flex-col justify-between hover:border-sky-300/35 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
                      {project.id} / {project.category}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border ${statusClass}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl font-bold text-zinc-50 mb-2">
                    {project.title}
                  </h2>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-400 mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6">
                    {project.overview}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.implementation.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-300 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-50 text-zinc-950 font-medium text-xs md:text-sm hover:bg-sky-200 transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 text-zinc-200 hover:border-sky-300/40 text-xs md:text-sm transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-zinc-100 text-xs md:text-sm transition-colors ml-auto"
                    >
                      <GithubIcon size={13} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
