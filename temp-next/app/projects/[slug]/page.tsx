import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { ProjectPreviewVisual } from "@/components/ProjectsSection";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const statusClass =
    project.status === "Experimental / In Development"
      ? "bg-amber-400/10 border-amber-400/30 text-amber-300"
      : project.status === "Business Project"
      ? "bg-amber-300/10 border-amber-300/30 text-amber-200"
      : project.status === "Flagship"
      ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-300"
      : "bg-white/[0.04] border-white/10 text-zinc-300";

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 studio-grid">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-sky-300 transition-colors mb-10"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>

        <article className="rounded-3xl glass-panel p-7 sm:p-10 md:p-12 space-y-10">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
                  {project.id} / {project.category}
                </span>
                <span
                  className={`px-3 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border ${statusClass}`}
                >
                  {project.status}
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-zinc-50 tracking-tight">
                {project.title}
              </h1>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                {project.subtitle}
              </p>
            </div>

            {(project.github || project.liveDemo) && (
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-zinc-200 hover:border-white/30 text-sm transition-colors"
                  >
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-50 text-zinc-950 font-semibold text-sm hover:bg-sky-200 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Visual Preview for featured projects */}
          {project.featured && (
            <div>
              <ProjectPreviewVisual project={project} />
            </div>
          )}

          {/* Overview */}
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-zinc-100">
              Project Overview
            </h2>
            <p className="text-zinc-300 leading-relaxed">{project.overview}</p>
          </section>

          {/* Problem & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300">
                Problem Being Solved
              </p>
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                My Approach
              </p>
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
                {project.approach}
              </p>
            </section>
          </div>

          {/* Implementation Details */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-zinc-100">
              Implementation Details
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.implementation.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-4 text-sm text-zinc-300 flex items-start gap-3"
                >
                  <ArrowUpRight size={16} className="text-sky-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Challenges & Learnings */}
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-zinc-100">
              Challenges &amp; Learnings
            </h2>
            <div className="space-y-3">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge}
                  className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-4 text-sm text-zinc-300 leading-relaxed"
                >
                  {challenge}
                </div>
              ))}
            </div>
          </section>

          {/* Technologies Used */}
          <section className="pt-6 border-t border-white/[0.08]">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-3">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
