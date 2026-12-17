import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'surface';
type Size = 'md' | 'sm' | 'icon';

const BASE =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60';

const SIZES: Record<Size, string> = {
  md: 'px-6 py-3 text-[13.5px]',
  sm: 'px-4 py-2 text-[12.5px]',
  icon: 'h-10 w-10 text-sm',
};

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-foreground text-background shadow-soft hover:-translate-y-0.5 hover:bg-accent-strong hover:text-white active:translate-y-0 dark:hover:bg-accent dark:hover:text-[#1b1917]',
  outline:
    'border border-border bg-transparent text-foreground hover:-translate-y-0.5 hover:border-accent hover:bg-card active:translate-y-0',
  surface:
    'border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-accent active:translate-y-0',
};

export function buttonClasses(
  variant: Variant = 'primary',
  size: Size = 'md',
  className?: string,
): string {
  return cn(BASE, SIZES[size], VARIANTS[variant], className);
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

/** Styled anchor for hash links, downloads and external URLs. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  );
}
