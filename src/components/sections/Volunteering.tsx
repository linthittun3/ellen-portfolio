import { Award, CalendarDays } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { SECTION_COPY } from '@/data/profile';
import { VOLUNTEERING } from '@/data/volunteering';
import { cn, padIndex } from '@/lib/utils';
import type { VolunteeringCategory } from '@/types/content';

const CATEGORY_STYLES: Record<VolunteeringCategory, string> = {
  'Social Services':
    'border-accent/25 bg-accent-soft text-accent-strong',
  Education:
    'border-[#C6D0B8] bg-[#E3E8DA] text-[#44583A] dark:border-[#46543D] dark:bg-[#2E3628] dark:text-[#C7D5BA]',
  'Science and Technology':
    'border-[#CFCADD] bg-[#E4E1EC] text-[#4A4560] dark:border-[#454055] dark:bg-[#2D2A36] dark:text-[#CFC8E0]',
};

export function Volunteering() {
  const copy = SECTION_COPY.volunteering;

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-title"
      className="section-y relative"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
          titleId="volunteering-title"
        />

        <Stagger className="grid gap-6 md:grid-cols-2">
          {VOLUNTEERING.map((item, index) => (
            <StaggerItem
              key={item.id}
              className={cn(item.featured && 'md:col-span-2')}
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-soft sm:p-7 md:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-5 select-none font-serif text-[3.6rem] font-medium leading-none text-foreground/[0.05]"
                >
                  {padIndex(index)}
                </span>

                {/* Organisation + meta */}
                <div className="relative flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-1 shadow-[0_1px_2px_rgb(41_39_34_/_0.04)]">
                    <SmartImage
                      src={item.logo.src}
                      alt={item.logo.alt}
                      width={48}
                      height={48}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pr-10">
                      <h3 className="text-[15px] font-semibold text-foreground">
                        {item.organization}
                      </h3>
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full border px-2.5 py-[3px] text-[10px] font-semibold uppercase tracking-[0.12em]',
                          CATEGORY_STYLES[item.category],
                        )}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                      <CalendarDays
                        className="h-3.5 w-3.5 text-accent-strong"
                        aria-hidden="true"
                      />
                      {item.period}
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="mt-5">
                  <h4
                    className={cn(
                      'font-serif font-medium leading-[1.18] tracking-[-0.005em] text-foreground',
                      item.featured
                        ? 'text-[1.8rem] sm:text-[2.05rem]'
                        : 'text-[1.5rem]',
                    )}
                  >
                    {item.role}
                  </h4>
                  {item.roleContext && (
                    <p className="mt-1.5 font-serif text-[1.15rem] italic leading-snug text-muted">
                      {item.roleContext}
                    </p>
                  )}
                  <p className="mt-3.5 max-w-2xl text-[14.5px] leading-[1.8] text-muted">
                    {item.description}
                  </p>
                </div>

                {/* Associated credentials */}
                <div className="mt-auto pt-6">
                  <div className="border-t border-border/80 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                      Associated
                    </p>
                    <ul
                      className={cn(
                        'mt-3 space-y-2',
                        item.featured &&
                          'sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2 sm:space-y-0',
                      )}
                    >
                      {item.associated.map((credential) => (
                        <li
                          key={credential}
                          className="flex items-start gap-2 text-[12.5px] leading-snug text-foreground/85"
                        >
                          <Award
                            className="mt-[1px] h-3.5 w-3.5 shrink-0 text-accent-strong"
                            aria-hidden="true"
                          />
                          <span>{credential}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
