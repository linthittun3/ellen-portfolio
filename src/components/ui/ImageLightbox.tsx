'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Modal } from '@/components/ui/Modal';
import { SmartImage } from '@/components/ui/SmartImage';
import type { LightboxItem } from '@/types/content';

export interface LightboxState {
  items: LightboxItem[];
  index: number;
}

interface ImageLightboxProps {
  state: LightboxState | null;
  onClose: () => void;
  /** Move by +1 (next) or -1 (previous); wraps around. */
  onStep: (direction: number) => void;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
}

/**
 * Presentational certificate / credential lightbox.
 * Focus trapping, Escape handling, scroll lock and focus restore come from
 * the shared <Modal>; arrow-key navigation is wired up by the provider.
 */
export function ImageLightbox({
  state,
  onClose,
  onStep,
  onKeyDown,
}: ImageLightboxProps) {
  const current = state ? state.items[state.index] : null;
  const hasMany = Boolean(state && state.items.length > 1);

  return (
    <Modal
      open={state !== null}
      onClose={onClose}
      labelledBy="lightbox-title"
      onKeyDown={onKeyDown}
      closeLabel="Close certificate preview"
      className="max-w-5xl"
    >
      {current && state && (
        <div className="flex max-h-[90svh] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:max-h-[92svh]">
          <div className="flex min-h-0 flex-1 items-center justify-center bg-surface p-3 sm:p-7">
            <div className="relative h-[44svh] w-full sm:h-[58svh] sm:max-h-[640px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <SmartImage
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 sm:px-7">
            <div className="min-w-0">
              <p
                id="lightbox-title"
                className="truncate font-serif text-lg leading-snug text-foreground sm:text-xl"
              >
                {current.title ?? 'Certificate preview'}
              </p>
              {current.subtitle && (
                <p className="mt-1 truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                  {current.subtitle}
                </p>
              )}
            </div>

            {hasMany && (
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous certificate"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:bg-surface"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-11 text-center text-xs tabular-nums text-muted">
                  {state.index + 1} / {state.items.length}
                </span>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next certificate"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:bg-surface"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
