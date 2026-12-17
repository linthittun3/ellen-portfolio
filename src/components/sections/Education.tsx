import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { EDUCATION } from '@/data/education';
import { SECTION_COPY } from '@/data/profile';

export function Education() {
  const copy = SECTION_COPY.education;
  const education = EDUCATION;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-y relative"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          titleId="education-title"
        />

        <Reveal y={26}>
          <article className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="grid md:grid-cols-[230px_1fr] lg:grid-cols-[280px_1fr]">
              {/* University logo panel */}
              <div className="relative flex flex-col items-center justify-center gap-5 border-b border-border bg-surface/80 px-6 py-10 text-center md:border-b-0 md:border-r">
                <div
                  aria-hidden="true"
                  className="bg-dot-grid absolute inset-0 opacity-40"
                />
                <div className="relative flex h-24 w-full max-w-[200px] items-center justify-center">
                  <SmartImage
                    src={education.logo.src}
                    alt={education.logo.alt}
                    width={280}
                    height={140}
                    sizes="(min-width: 768px) 220px, 200px"
                    className="h-auto max-h-[96px] w-auto max-w-full object-contain invert dark:invert-0"
                  />
                </div>
                <p className="relative max-w-[210px] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-muted">
                  {education.college}
                </p>
              </div>

              {/* Details */}
              <div className="p-7 sm:p-9 lg:p-11">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="eyebrow eyebrow-line">Bachelor&rsquo;s Degree</p>
                    <h3 className="mt-4 max-w-xl font-serif text-[1.8rem] font-medium leading-[1.15] tracking-[-0.01em] text-foreground sm:text-[2.15rem]">
                      {education.degree}
                    </h3>
                    <p className="mt-3 text-[15px] font-medium text-accent-strong">
                      Major in {education.major}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-border bg-surface/70 px-5 py-4 sm:flex-col sm:gap-1 sm:px-6 sm:text-center">
                    <p className="font-serif text-[2.4rem] font-medium leading-none text-foreground sm:text-[2.85rem]">
                      {education.gpa}
                    </p>
                    <div className="sm:mt-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                        CGPA
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        out of {education.gpaScale}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6 text-[13px] text-muted sm:text-[13.5px]">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays
                      className="h-4 w-4 text-accent-strong"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-foreground/85">
                      {education.period}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 text-accent-strong"
                      aria-hidden="true"
                    />
                    {education.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap
                      className="h-4 w-4 text-accent-strong"
                      aria-hidden="true"
                    />
                    {education.institution}
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  <li className="tag">International Business</li>
                  <li className="tag">Rangsit University International College</li>
                  <li className="tag">Expected graduation · 2027</li>
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
