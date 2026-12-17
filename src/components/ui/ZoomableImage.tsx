'use client';

import { Maximize2 } from 'lucide-react';
import { useLightbox } from '@/components/providers/LightboxProvider';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/lib/utils';
import type { ImageAsset, LightboxItem } from '@/types/content';

interface ZoomableImageProps {
  image: ImageAsset;
  title: string;
  subtitle?: string;
  /** All zoomable images in the current set (enables prev / next). */
  gallery: LightboxItem[];
  sizes: string;
  contain?: boolean;
  priority?: boolean;
  imageClassName?: string;
  hintLabel?: string;
}

/**
 * Renders an image that opens the shared lightbox on click.
 * Placeholder art is shown as-is with a "Preview coming soon" badge and is
 * intentionally not zoomable.
 */
export function ZoomableImage({
  image,
  title,
  subtitle,
  gallery,
  sizes,
  contain = true,
  priority = false,
  imageClassName,
  hintLabel = 'View certificate',
}: ZoomableImageProps) {
  const { openLightbox } = useLightbox();

  const fitClass = contain ? 'object-contain' : 'object-cover';

  if (image.placeholder) {
    // Placeholder artwork already announces "Certificate preview coming soon",
    // so it is shown as-is and intentionally not zoomable.
    return (
      <div className="relative h-full w-full">
        <SmartImage
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(fitClass, imageClassName)}
        />
      </div>
    );
  }

  const index = Math.max(
    0,
    gallery.findIndex((item) => item.src === image.src),
  );

  return (
    <button
      type="button"
      onClick={() => openLightbox(gallery, index)}
      aria-label={`View ${title} — enlarge image`}
      className="focus-ring group/zoom relative block h-full w-full cursor-zoom-in overflow-hidden"
    >
      <SmartImage
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          fitClass,
          'transition-transform duration-700 ease-out group-hover/zoom:scale-[1.035]',
          imageClassName,
        )}
      />
      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/95 px-3 py-1.5 text-[11px] font-medium text-foreground opacity-0 shadow-soft transition-all duration-300 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100">
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        {hintLabel}
      </span>
    </button>
  );
}
