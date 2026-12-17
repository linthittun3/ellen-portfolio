import {
  ArrowUpRight,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { ContactForm } from '@/components/sections/ContactForm';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROFILE, SECTION_COPY } from '@/data/profile';

const cardClasses =
  'group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300';
const interactiveCardClasses =
  'focus-ring hover:-translate-y-0.5 hover:border-accent hover:shadow-soft';
const iconWrapClasses =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong';
const labelClasses =
  'block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted';
const valueClasses =
  'mt-1 block text-[14.5px] font-medium leading-snug text-foreground';

export function Contact() {
  const copy = SECTION_COPY.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y relative overflow-hidden"
    >
      {/* Soft backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(70%_90%_at_50%_100%,rgb(var(--accent)/0.13),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
          titleId="contact-title"
        />

        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 xl:gap-14">
          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <Reveal>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`${cardClasses} ${interactiveCardClasses}`}
              >
                <span className={iconWrapClasses}>
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={labelClasses}>Email</span>
                  <span className={`${valueClasses} break-all`}>
                    {PROFILE.email}
                  </span>
                </span>
                <ArrowUpRight
                  className="ml-auto h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.06}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardClasses} ${interactiveCardClasses}`}
              >
                <span className={iconWrapClasses}>
                  <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={labelClasses}>LinkedIn</span>
                  <span className={valueClasses}>Connect on LinkedIn</span>
                </span>
                <ArrowUpRight
                  className="ml-auto h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.12}>
              <div className={cardClasses}>
                <span className={iconWrapClasses}>
                  <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={labelClasses}>Location</span>
                  <span className={valueClasses}>{PROFILE.country}</span>
                  <span className="mt-0.5 block text-[12px] text-muted">
                    {PROFILE.location}
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-2">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/70 p-6">
                <span
                  aria-hidden="true"
                  className="block font-serif text-[3rem] leading-[0.6] text-accent"
                >
                  &ldquo;
                </span>
                <p className="mt-4 font-serif text-[1.35rem] font-medium italic leading-snug text-foreground">
                  Great things begin with a conversation.
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Share what you have in mind — I&rsquo;d love to hear about it.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1} y={26}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
