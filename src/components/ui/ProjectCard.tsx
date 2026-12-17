'use client';

import {
  ArrowUpRight,
  Building2,
  CalendarDays,
} from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import type { Project } from '@/types/content';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift">
      {/* Cover */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-strong"
      >
        <SmartImage
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1280px) 380px, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/[0.06]"
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-border bg-card/95 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
          {project.category}
        </span>
        <span className="absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-foreground px-3.5 py-2 text-[11.5px] font-medium text-background opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-1.5 text-[12px] text-muted">
          <CalendarDays
            className="h-3.5 w-3.5 shrink-0 text-accent-strong"
            aria-hidden="true"
          />
          {project.period}
        </p>

        <h3
          className="mt-2.5 line-clamp-3 font-serif text-[1.32rem] font-medium leading-[1.28] tracking-[-0.005em] text-foreground"
          title={project.title}
        >
          {project.title}
        </h3>

        {project.context && (
          <p className="mt-1.5 text-[12.5px] font-medium italic text-accent-strong">
            {project.context}
          </p>
        )}

        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.75] text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
          {project.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-border/80 bg-surface px-2.5 py-1 text-[11.5px] font-medium text-foreground/80"
            >
              {skill}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-border/80 pt-4">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] text-muted">
              <Building2
                className="h-3.5 w-3.5 shrink-0 text-accent-strong"
                aria-hidden="true"
              />
              <span className="truncate">{project.associated}</span>
            </span>
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="focus-ring group/btn inline-flex shrink-0 items-center gap-1 rounded-full text-[12.5px] font-semibold text-accent-strong transition-colors hover:text-foreground"
            >
              Details
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
