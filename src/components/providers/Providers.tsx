'use client';

import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { LightboxProvider } from '@/components/providers/LightboxProvider';

/**
 * Client-side providers:
 *  - next-themes (class strategy, light is the default brand experience)
 *  - MotionConfig with `reducedMotion="user"` so every Framer animation
 *    respects the OS "reduce motion" preference
 *  - Lightbox context shared by certificates, awards & experience credentials
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="ellen-portfolio-theme"
    >
      <MotionConfig reducedMotion="user">
        <LightboxProvider>{children}</LightboxProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
