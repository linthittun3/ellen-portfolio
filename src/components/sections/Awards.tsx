import { Building2, CalendarDays, ScrollText } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ZoomableImage } from '@/components/ui/ZoomableImage';
import { AWARDS } from '@/data/awards';
import { SECTION_COPY } from '@/data/profile';
import type { LightboxItem } from '@/types/content';

export function Awards() {
  const copy = SECTION_COPY.awards;

  return (
    <section
      id="awards"
      aria-labelledby="awards-title"
      className="section-y relative border-y border-border bg-surface/50"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          titleId="awards-title"
        />

        <div className="space-y-8">
          {AWARDS.map((award) => {
            const gallery: LightboxItem[] = [
              {
                src: award.image.src,
                alt: award.image.alt,
                title: award.title,
                subtitle: `${award.issuer} · ${award.date}`,
              },
            ];

            return (
              <Reveal key={award.id} y={26}>
                <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <div className="grid lg:grid-cols-[1.05fr_1fr]">
                    {/* Certificate preview */}
                    <div className="flex items-center justify-center border-b border-border bg-[#EDE7DC] p-5 dark:bg-[#242220] sm:p-8 lg:border-b-0 lg:border-r">
                      <div className="relative aspect-[4/3] w-full max-w-[580px] overflow-hidden rounded-xl border border-border bg-card shadow-soft">
                        <ZoomableImage
                          image={award.image}
                          title={award.title}
                          subtitle={award.issuer}
                          gallery={gallery}
                          sizes="(min-width: 1024px) 560px, 90vw"
                          contain
                          hintLabel="View certificate"
                        />
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
                      <p className="eyebrow eyebrow-line">
                        Award &amp; Honour
                      </p>

                      <h3 className="mt-4 font-serif text-[1.8rem] font-medium leading-[1.15] tracking-[-0.01em] text-foreground sm:text-[2.15rem]">
                        {award.title}
                      </h3>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2
                            className="h-4 w-4 shrink-0 text-accent-strong"
                            aria-hidden="true"
                          />
                          {award.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays
                            className="h-4 w-4 shrink-0 text-accent-strong"
                            aria-hidden="true"
                          />
                          {award.date}
                        </span>
                      </div>

                      <p className="mt-5 text-[15px] leading-[1.85] text-muted">
                        {award.description}
                      </p>

                      <div className="mt-7 flex items-start gap-3 rounded-xl border border-border bg-surface/70 p-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                          <ScrollText
                            className="h-[17px] w-[17px]"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                            Associated credential
                          </p>
                          <p className="mt-1 text-[13.5px] font-medium leading-snug text-foreground">
                            {award.associatedCredential}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
