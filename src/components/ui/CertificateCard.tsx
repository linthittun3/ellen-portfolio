'use client';

import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Hourglass,
  ZoomIn,
} from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { ZoomableImage } from '@/components/ui/ZoomableImage';
import { cn } from '@/lib/utils';
import type { Certification, LightboxItem } from '@/types/content';

interface CertificateCardProps {
  certification: Certification;
  /** All zoomable certificates (for prev / next navigation in the lightbox). */
  gallery: LightboxItem[];
}

export function CertificateCard({
  certification: cert,
  gallery,
}: CertificateCardProps) {
  const previewNote = cert.image.placeholder
    ? 'Certificate preview coming soon'
    : 'Click the preview to enlarge';

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-accent/50 hover:shadow-soft">
      {/* Matted certificate preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[#EDE7DC] p-3 dark:bg-[#242220] sm:p-4">
        <div className="relative h-full w-full overflow-hidden rounded-lg border border-border/70 bg-[#FBF8F2] shadow-[0_12px_32px_-20px_rgb(0_0_0_/_0.4)] dark:bg-[#1F1D1B]">
          <ZoomableImage
            image={cert.image}
            title={cert.title}
            subtitle={`${cert.issuer} · Issued ${cert.issued}`}
            gallery={gallery}
            sizes="(min-width: 768px) 560px, 92vw"
            contain
            hintLabel="View certificate"
          />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-accent-soft font-serif text-[12.5px] font-semibold tracking-wide text-accent-strong"
            >
              {cert.issuerMark}
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold leading-tight text-foreground">
                {cert.issuer}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {cert.category}
              </p>
            </div>
          </div>

          {cert.expired ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
              <Hourglass className="h-3 w-3" aria-hidden="true" />
              Expired
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Completed
            </span>
          )}
        </div>

        <h3 className="mt-5 font-serif text-[1.45rem] font-medium leading-[1.22] tracking-[-0.005em] text-foreground">
          {cert.title}
        </h3>

        {/* Meta */}
        <dl className="mt-5 overflow-hidden rounded-xl border border-border bg-surface/60">
          <div
            className={cn(
              'grid divide-x divide-border',
              cert.expires ? 'grid-cols-2' : 'grid-cols-1',
            )}
          >
            <div className="px-4 py-3">
              <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                Issued
              </dt>
              <dd className="mt-1 text-[13px] font-medium text-foreground">
                {cert.issued}
              </dd>
            </div>
            {cert.expires && (
              <div className="px-4 py-3">
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {cert.expired ? 'Expired' : 'Expires'}
                </dt>
                <dd className="mt-1 text-[13px] font-medium text-foreground">
                  {cert.expires}
                </dd>
              </div>
            )}
          </div>

          {cert.credentialId && (
            <div className="border-t border-border px-4 py-3">
              <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                Credential ID
              </dt>
              <dd className="mt-1 break-all font-mono text-[12.5px] leading-snug tracking-tight text-foreground">
                {cert.credentialId}
              </dd>
            </div>
          )}

          {cert.associatedDocument && (
            <div className="flex items-start gap-2 border-t border-border px-4 py-3 text-[12.5px] leading-snug text-foreground/85">
              <FileText
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong"
                aria-hidden="true"
              />
              <span>
                <span className="text-muted">Associated document: </span>
                {cert.associatedDocument}
              </span>
            </div>
          )}
        </dl>

        {cert.skills && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
            {cert.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border/80 bg-surface px-2.5 py-1 text-[11.5px] font-medium text-foreground/80"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}

        {cert.description && (
          <p className="mt-4 text-[14px] leading-[1.75] text-muted">
            {cert.description}
          </p>
        )}

        {/* Footer */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
              {cert.image.placeholder ? (
                <Hourglass className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
              ) : (
                <ZoomIn className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
              )}
              {previewNote}
            </span>

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('outline', 'sm', 'group')}
              >
                Show Credential
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
