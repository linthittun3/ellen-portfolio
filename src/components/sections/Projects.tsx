'use client';

import { useCallback, useState } from 'react';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROJECTS } from '@/data/projects';
import { SECTION_COPY } from '@/data/profile';
import type { Project } from '@/types/content';

export function Projects() {
  const copy = SECTION_COPY.projects;
  // Keep the selected project mounted while the dialog animates out.
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openProject = useCallback((project: Project) => {
    setActiveProject(project);
    setIsOpen(true);
  }, []);

  const closeProject = useCallback(() => setIsOpen(false), []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-y relative border-y border-border bg-surface/50"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
          titleId="projects-title"
        />

        <Stagger className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} onOpen={openProject} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <ProjectModal
        project={activeProject}
        open={isOpen}
        onClose={closeProject}
      />
    </section>
  );
}
