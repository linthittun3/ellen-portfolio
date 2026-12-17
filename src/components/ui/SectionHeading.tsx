import { cn } from '@/lib/utils';
import { Reveal } from '@/components/ui/Reveal';

interface SectionHeadingProps {
  /** Two-digit section number, e.g. "02". */
  index?: string;
  /** Short editorial kicker above the title. */
  kicker?: string;
  title: string;
  description?: string;
  /** id applied to the <h2> so the parent section can reference it. */
  titleId: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  titleId,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        centered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl',
        className,
      )}
    >
      {(index || kicker) && (
        <Reveal>
          <p className={cn('eyebrow', centered && 'justify-center')}>
            {index && (
              <span className="tabular-nums text-accent">{index}</span>
            )}
            {index && kicker && (
              <span className="h-px w-5 bg-accent/70" aria-hidden="true" />
            )}
            {kicker && <span>{kicker}</span>}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.06}>
        <h2
          id={titleId}
          className="mt-4 font-serif text-[2.35rem] font-medium leading-[1.08] tracking-[-0.01em] text-foreground sm:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              'mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-[17px]',
              centered && 'mx-auto',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
