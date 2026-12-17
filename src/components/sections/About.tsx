import { Download, MapPin } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { IMAGES } from '@/data/images';
import { PROFILE, SECTION_COPY, STATS } from '@/data/profile';

export function About() {
  const copy = SECTION_COPY.about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-y relative"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          titleId="about-title"
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Portrait */}
          <Reveal className="lg:col-span-5" y={28}>
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border border-border bg-surface sm:-bottom-5 sm:-right-5"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface shadow-soft">
                <div className="relative aspect-[4/5]">
                  <SmartImage
                    src={IMAGES.about.src}
                    alt={IMAGES.about.alt}
                    fill
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 400px, 90vw"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-center gap-2.5 text-[12px] text-muted sm:ml-1">
                <MapPin
                  className="h-3.5 w-3.5 text-accent-strong"
                  aria-hidden="true"
                />
                <span className="font-medium uppercase tracking-[0.18em]">
                  Based in {PROFILE.location}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-serif text-[1.6rem] font-medium leading-[1.32] tracking-[-0.005em] text-foreground sm:text-[1.85rem]">
                {PROFILE.about.lead}
              </p>
            </Reveal>

            <div className="mt-6 space-y-5 text-[15.5px] leading-[1.85] text-muted">
              {PROFILE.about.body.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.05 + index * 0.05}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-8">
              <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-accent-strong">
                Areas of Interest
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {PROFILE.about.interests.map((interest) => (
                  <li key={interest} className="tag">
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Stagger className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
              {STATS.map((stat) => (
                <StaggerItem key={stat.label} className="bg-card">
                  <div className="flex h-full flex-col justify-between p-5">
                    <p className="font-serif text-[2.05rem] font-medium leading-none tracking-[-0.01em] text-foreground sm:text-[2.25rem]">
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-[12px] leading-snug text-muted">
                      {stat.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-8">
              <ButtonLink
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                variant="outline"
                className="group"
              >
                <Download
                  className="h-4 w-4 text-accent-strong transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download CV
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
