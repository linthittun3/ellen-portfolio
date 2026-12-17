'use client';

import { useLightbox } from '@/components/providers/LightboxProvider';
import { ExperienceCard } from '@/components/ui/ExperienceCard';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { EXPERIENCE } from '@/data/experience';
import { SECTION_COPY } from '@/data/profile';
import type { ImageAsset, LightboxItem } from '@/types/content';

export function Experience() {
  const copy = SECTION_COPY.experience;
  const { openLightbox } = useLightbox();

  const handleViewCredential = (image: ImageAsset, label: string) => {
    const item: LightboxItem = {
      src: image.src,
      alt: image.alt,
      title: label,
      subtitle: 'Associated credential',
    };
    openLightbox([item], 0);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-y relative border-y border-border bg-surface/50"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
          titleId="experience-title"
        />

        <div className="relative">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-[23px] top-8 w-px bg-border md:left-[27px]"
          />

          <Stagger className="relative space-y-6 md:space-y-8">
            {EXPERIENCE.map((org) => (
              <StaggerItem key={org.id}>
                <div className="relative pl-16 md:pl-20">
                  <span className="absolute left-0 top-6 flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-1 shadow-soft md:h-14 md:w-14">
                    <SmartImage
                      src={org.logo.src}
                      alt={org.logo.alt}
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <ExperienceCard
                    org={org}
                    onViewCredential={handleViewCredential}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
