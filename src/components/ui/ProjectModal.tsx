'use client';

import { Modal } from '@/components/ui/Modal';
import { SmartImage } from '@/components/ui/SmartImage';
import type { Project } from '@/types/content';

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  return (
    <Modal
      open={open && project !== null}
      onClose={onClose}
      labelledBy="project-modal-title"
      closeLabel="Close project details"
      className="max-w-4xl"
    >
      {project && (
        <div className="max-h-[90svh] overflow-y-auto rounded-2xl border border-border bg-card shadow-lift">
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            {/* Cover — shown uncropped like a mounted print */}
            <div className="flex items-center justify-center border-b border-border bg-surface/80 p-5 sm:p-7 md:border-b-0 md:border-r">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card shadow-soft">
                <SmartImage
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 768px) 400px, 92vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col p-6 pt-7 sm:p-8 sm:pr-16">
              <p className="eyebrow">
                <span>Project Details</span>
              </p>

              <h2
                id="project-modal-title"
                className="mt-3 font-serif text-[1.7rem] font-medium leading-[1.16] tracking-[-0.01em] text-foreground sm:text-[2rem]"
              >
                {project.title}
              </h2>
              {project.context && (
                <p className="mt-2 text-[14px] font-medium italic text-accent-strong">
                  {project.context}
                </p>
              )}

              <div className="mt-4">
                <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
                  {project.category}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] leading-[1.8] text-muted">
                {project.description}
              </p>

              <dl className="mt-6 grid gap-4 rounded-xl border border-border bg-surface/60 p-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Date
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-foreground">
                    {project.period}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Associated with
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-foreground">
                    {project.associated}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                  Skills
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-7 border-t border-border pt-4 text-[12px] leading-relaxed text-muted">
                Part of Ellen&rsquo;s academic and student-led project
                portfolio.
              </p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
