'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  ImageLightbox,
  type LightboxState,
} from '@/components/ui/ImageLightbox';
import type { LightboxItem } from '@/types/content';

interface LightboxContextValue {
  openLightbox: (items: LightboxItem[], index?: number) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const context = useContext(LightboxContext);
  if (!context) {
    throw new Error('useLightbox must be used inside <LightboxProvider>');
  }
  return context;
}

/** App-wide certificate lightbox with keyboard navigation and focus trapping. */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((items: LightboxItem[], index = 0) => {
    if (items.length === 0) return;
    setState({
      items,
      index: Math.min(Math.max(index, 0), items.length - 1),
    });
  }, []);

  const closeLightbox = useCallback(() => setState(null), []);

  const step = useCallback((direction: number) => {
    setState((previous) => {
      if (!previous || previous.items.length < 2) return previous;
      const total = previous.items.length;
      return {
        ...previous,
        index: (previous.index + direction + total) % total,
      };
    });
  }, []);

  const value = useMemo(
    () => ({ openLightbox, closeLightbox }),
    [openLightbox, closeLightbox],
  );

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
    },
    [step],
  );

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <ImageLightbox
        state={state}
        onClose={closeLightbox}
        onStep={step}
        onKeyDown={handleKeyDown}
      />
    </LightboxContext.Provider>
  );
}
