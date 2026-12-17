import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-5 pb-20 pt-32 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_50%_30%,rgb(var(--accent)/0.16),transparent_65%)]"
      />
      <div className="mx-auto max-w-xl">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-5 font-serif text-[3.2rem] font-medium leading-[1.02] tracking-[-0.015em] text-foreground sm:text-[4.2rem]">
          This page has
          <span className="block italic text-accent-strong">wandered off.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been
          moved. Let&rsquo;s get you back to the portfolio.
        </p>
        <Link href="/" className={buttonClasses('primary', 'md', 'group mt-8')}>
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
