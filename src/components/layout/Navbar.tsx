'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail, MapPin, Menu, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { NAV_ITEMS, PROFILE, SECTION_IDS } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

const MOBILE_SOCIALS = [
  {
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
  },
];

export function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Subtle background / border change once the page starts scrolling.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Lock scroll while the mobile menu is open + close on Escape / desktop width.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  // Close the overlay first, then glide to the chosen section.
  const handleMobileNavigate = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', `#${id}`);
    }, 80);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
          scrolled || menuOpen
            ? 'border-b border-border/80 bg-background/85 shadow-[0_1px_0_rgb(var(--border)/0.35)] backdrop-blur-md supports-[backdrop-filter]:bg-background/75'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[72px]">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(event) => {
              if (menuOpen) handleMobileNavigate(event, 'home');
            }}
            className="focus-ring group inline-flex items-center gap-2.5 rounded-full"
            aria-label="Ellen Eaindray — back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card font-serif text-[19px] italic leading-none text-foreground transition-colors duration-300 group-hover:border-accent group-hover:text-accent-strong">
              E
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[19px] font-medium leading-none tracking-[-0.005em] text-foreground sm:text-[20px]">
                Ellen Eaindray
              </span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.26em] text-muted sm:block">
                Portfolio
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-x-5 xl:gap-x-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative inline-flex py-1 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-300',
                        isActive
                          ? 'text-foreground'
                          : 'text-muted hover:text-foreground',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-indicator"
                          className="absolute inset-x-0 -bottom-1 h-px bg-accent-strong"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors duration-300 hover:border-accent lg:hidden"
            >
              {menuOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-background lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="container-page relative flex min-h-full flex-col pb-8 pt-24">
              <nav aria-label="Mobile" className="flex-1">
                <ul className="border-y border-border/70">
                  {NAV_ITEMS.map((item, index) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        className="border-b border-border/60 last:border-b-0"
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.03 + index * 0.035,
                          duration: 0.34,
                          ease: 'easeOut',
                        }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(event) =>
                            handleMobileNavigate(event, item.id)
                          }
                          aria-current={isActive ? 'location' : undefined}
                          className="focus-ring group flex items-center justify-between rounded-sm py-3"
                        >
                          <span className="flex items-baseline gap-4">
                            <span
                              className={cn(
                                'w-6 text-[11px] font-semibold tabular-nums tracking-[0.16em]',
                                isActive ? 'text-accent-strong' : 'text-accent',
                              )}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={cn(
                                'font-serif text-[1.8rem] leading-none tracking-[-0.01em] transition-colors duration-200 sm:text-[2rem]',
                                isActive
                                  ? 'italic text-accent-strong'
                                  : 'text-foreground group-hover:text-accent-strong',
                              )}
                            >
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className={cn(
                              'h-4 w-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                              isActive ? 'text-accent-strong' : 'text-muted',
                            )}
                            aria-hidden="true"
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                className="mt-8 space-y-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
              >
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    {PROFILE.email}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  {MOBILE_SOCIALS.map(({ label, href, icon: Icon, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent-strong"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
