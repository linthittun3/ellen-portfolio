'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { IMAGES } from '@/data/images';

/**
 * Thin wrapper around `next/image` that:
 *  - automatically marks SVG sources as `unoptimized` (local placeholder art)
 *  - swaps in the generic placeholder if a file is ever missing or broken
 */
export function SmartImage(props: ImageProps) {
  const { src, alt, unoptimized, onError, ...rest } = props;
  const [failed, setFailed] = useState(false);

  const resolvedSrc = failed ? IMAGES.fallback.src : src;
  const isSvg =
    typeof resolvedSrc === 'string' && resolvedSrc.toLowerCase().endsWith('.svg');
  const shouldSkipOptimization = Boolean(unoptimized) || isSvg || failed;

  const imageProps = {
    ...rest,
    src: resolvedSrc,
    alt: failed ? 'Image coming soon' : alt,
    unoptimized: shouldSkipOptimization,
    onError: (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      if (!failed) setFailed(true);
      onError?.(event);
    },
  } as ImageProps;

  return <Image {...imageProps} />;
}
