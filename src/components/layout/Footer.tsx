import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="container-page py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              className="focus-ring inline-flex items-center gap-2.5 rounded-full"
              aria-label="Ellen Eaindray — back to top"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card font-serif text-[21px] italic leading-none text-foreground">
                E
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[22px] font-medium leading-none text-foreground">
                  Ellen Eaindray
                </span>
                <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-muted">
                  {PROFILE.fullName}
                </span>
              </span>
            </a>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              International Business student, project &amp; programme
              coordinator, and events, partnerships &amp; business development
              enthusiast — based in Pathum Thani, Thailand.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent-strong"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent-strong"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="md:pt-1">
            <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-accent-strong">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="focus-ring inline-block rounded-sm text-[13px] text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">Designed &amp; built with care.</span>
            <a
              href="#home"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-[11.5px] font-medium text-foreground transition-colors hover:border-accent"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
