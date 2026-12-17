'use client';

import {
  Award,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ExperienceOrg, ImageAsset } from '@/types/content';

interface ExperienceCardProps {
  org: ExperienceOrg;
  onViewCredential: (image: ImageAsset, label: string) => void;
}

export function ExperienceCard({ org, onViewCredential }: ExperienceCardProps) {
  const multipleRoles = org.positions.length > 1;

  return (
    <article className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgb(41_39_34_/_0.03)] transition-all duration-500 hover:border-accent/50 hover:shadow-soft sm:p-7 md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h3 className="font-serif text-[1.45rem] font-medium leading-tight text-foreground md:text-[1.65rem]">
            {org.organization}
          </h3>
          {multipleRoles && (
            <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted">
              {Array.from(
                new Set(org.positions.map((position) => position.employmentType)),
              ).join(' · ')}
            </p>
          )}
        </div>

        {multipleRoles && (
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:inline-flex">
            <Building2 className="h-3 w-3" aria-hidden="true" />
            Multiple roles
          </span>
        )}
      </header>

      <div className={cn('mt-6', multipleRoles && 'space-y-6')}>
        {org.positions.map((position, index) => {
          const credential = position.credential;

          return (
            <div
              key={`${org.id}-${position.title}`}
              className={cn(
                index > 0 && 'border-t border-dashed border-border pt-6',
              )}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h4 className="text-[16px] font-semibold leading-snug tracking-[-0.005em] text-foreground sm:text-[17px]">
                  {position.title}
                </h4>
                <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent-soft px-2.5 py-[3px] text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
                  {position.employmentType}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-muted sm:text-[13px]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays
                    className="h-3.5 w-3.5 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-foreground/80">
                    {position.period}
                  </span>
                </span>
                {position.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3
                      className="h-3.5 w-3.5 shrink-0 text-accent-strong"
                      aria-hidden="true"
                    />
                    {position.duration}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                  {position.location}
                </span>
              </div>

              {position.description && (
                <p className="mt-4 max-w-3xl text-[14.5px] leading-[1.8] text-muted">
                  {position.description}
                </p>
              )}

              {position.highlights && (
                <ul className="mt-4 space-y-2.5">
                  {position.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-[14.5px] leading-[1.75] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {credential && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onViewCredential(credential.image, credential.label)
                    }
                    className="focus-ring group inline-flex max-w-full items-center gap-3 rounded-xl border border-border bg-surface/70 px-3.5 py-2.5 text-left transition-colors duration-300 hover:border-accent hover:bg-surface"
                  >
                    <Award
                      className="h-4 w-4 shrink-0 text-accent-strong"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                        Associated credential
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-medium leading-snug text-foreground">
                        {credential.label}
                      </span>
                    </span>
                    <span className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors group-hover:border-accent">
                      View
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}
