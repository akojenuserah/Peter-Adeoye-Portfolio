import type { Project } from "@/lib/types";
import { ProjectCard } from "@/components/sections/ProjectCard";

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <section id="work" className="py-11">
      <div className="mx-auto mb-8 flex w-[min(1180px,calc(100%-2rem))] flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
            Projects
          </p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
            Renewable energy systems and infrastructure delivering measurable impact.
          </h2>
        </div>
        <a href="#contact" className="text-[0.92rem] text-muted no-underline transition-colors hover:text-foreground">
          Let&rsquo;s collaborate
        </a>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project._id} project={project} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}
