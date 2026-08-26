"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl border border-border p-0 ${
        featured
          ? "bg-gradient-to-br from-black/5 to-accent-purple/[0.03]"
          : "bg-white/45"
      }`}
    >
      {project.images.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 bg-black/[0.02] p-3">
          {project.images.slice(0, 2).map((image) => (
            <img
              key={image.publicId || image.url}
              src={image.url}
              alt={image.alt}
              className="h-[210px] w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      ) : null}

      <div className="px-6 pb-6 pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-block rounded-full bg-black/[0.04] px-3 py-2 text-[0.72rem] uppercase tracking-[0.12em] text-foreground">
            {project.tag}
          </span>
          <span className="text-[0.72rem] uppercase tracking-[0.08em] text-muted">
            {project.dateRange}
          </span>
        </div>

        <h3 className="mb-4 font-heading text-[1.65rem] tracking-[-0.05em] text-foreground">
          {project.title}
        </h3>
        <p className="mb-3 font-semibold text-muted">
          Associated with: {project.company}
        </p>
        <p className="mb-3 text-muted">{project.preview}</p>

        {!expanded ? (
          <div className="mt-2 grid gap-1.5 text-muted">
            {project.tools ? (
              <p>
                <strong>Tools:</strong> {project.tools}
              </p>
            ) : null}
            {project.technologies ? (
              <p>
                <strong>Technologies used:</strong> {project.technologies}
              </p>
            ) : null}
          </div>
        ) : null}

        {expanded ? (
          <div className="mt-3 border-t border-border pt-3 text-muted">
            {project.fullDescription.map((paragraph, i) => (
              <p key={i} className={i > 0 ? "mt-3" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 inline-block cursor-pointer border-none bg-transparent p-0 text-left text-[0.92rem] text-muted transition-colors hover:text-foreground"
        >
          {expanded ? "Show less" : "Learn more"}
        </button>
      </div>
    </article>
  );
}
