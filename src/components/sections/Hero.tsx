'use client';

import { motion, type Variants } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { EASE } from '@/components/ui/Reveal';
import { SmartImage } from '@/components/ui/SmartImage';
import { IMAGES } from '@/data/images';
import { PROFILE } from '@/data/profile';

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.085, delayChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const portrait: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.95, ease: EASE, delay: 0.18 },
  },
};

const iconLinkClasses =
  'focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 md:pb-28 md:pt-32"
    >
      {/* Minimal editorial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(115%_80%_at_78%_26%,rgb(var(--accent)/0.17),transparent_58%)]" />
        <div className="bg-dot-grid absolute right-0 top-0 h-[440px] w-[48%] opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent_72%)]" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-accent-soft/60 blur-3xl" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p variants={item} className="eyebrow eyebrow-line">
              Hello, I&rsquo;m
            </motion.p>

            <motion.h1
              variants={item}
              id="hero-title"
              className="mt-5 font-serif text-[clamp(2.6rem,8.2vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.018em] text-foreground"
            >
              <span className="block">{PROFILE.nameLines.first}</span>
              <span className="mt-1.5 block font-normal italic text-accent-strong">
                {PROFILE.nameLines.second}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 space-y-1.5 text-[11px] font-semibold uppercase leading-[1.5] tracking-[0.15em] text-foreground/90 sm:text-[11.5px] md:text-[12px]"
            >
              {PROFILE.headline.map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-[16px] leading-[1.8] text-muted md:text-[17.5px]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-muted"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 text-accent-strong"
                  aria-hidden="true"
                />
                {PROFILE.location}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-border sm:block"
              />
              <span className="inline-flex items-center gap-2">
                <GraduationCap
                  className="h-4 w-4 text-accent-strong"
                  aria-hidden="true"
                />
                {PROFILE.university}
              </span>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink href="#projects" className="group">
                Explore My Work
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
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
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
                Connect
              </span>
              <span aria-hidden="true" className="h-px w-7 bg-border" />
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className={iconLinkClasses}
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send an email"
                  className={iconLinkClasses}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="focus-ring group ml-1 inline-flex items-center gap-1 rounded-full text-[13px] font-medium text-foreground transition-colors hover:text-accent-strong"
                >
                  Get in touch
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Portrait in an elegant circular frame */}
          <motion.div
            variants={portrait}
            initial="hidden"
            animate="show"
            className="relative mx-auto w-full max-w-[290px] pb-4 pt-2 sm:max-w-[350px] lg:max-w-[410px]"
          >
            <div className="relative aspect-square">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-border/80 sm:-inset-6"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-8 hidden rounded-full border border-dashed border-border/70 sm:block lg:-inset-10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-accent/15 blur-2xl"
              />

              <div className="absolute inset-0 rounded-full border border-border bg-card p-2 shadow-lift sm:p-2.5">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-surface">
                  <SmartImage
                    src={IMAGES.profile.src}
                    alt={IMAGES.profile.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 410px, (min-width: 640px) 350px, 290px"
                    className="object-cover object-[50%_16%]"
                  />
                </div>
              </div>

              {/* University badge */}
              <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-soft sm:bottom-0 sm:left-auto sm:right-0 sm:translate-x-0 lg:-right-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                  <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="whitespace-nowrap">
                  <span className="block text-[13px] font-semibold leading-tight text-foreground">
                    {PROFILE.university}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-tight text-muted">
                    BBA · International Business
                  </span>
                </span>
              </div>

              {/* GPA badge */}
              <div className="absolute -right-1 top-5 rounded-2xl border border-border bg-card px-3.5 py-2.5 text-center shadow-soft sm:-right-3 lg:-right-6">
                <p className="font-serif text-[26px] font-medium leading-none text-foreground">
                  3.96
                </p>
                <p className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                  CGPA / 4.00
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-full text-muted transition-colors hover:text-foreground md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.8 }}
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="relative flex h-9 w-[22px] items-start justify-center rounded-full border border-border pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-accent-strong motion-safe:animate-scroll-cue" />
        </span>
      </motion.a>
    </section>
  );
}
