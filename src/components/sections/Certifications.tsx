'use client';

import { CertificateCard } from '@/components/ui/CertificateCard';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CERTIFICATIONS } from '@/data/certifications';
import { SECTION_COPY } from '@/data/profile';
import type { LightboxItem } from '@/types/content';

/** Only real certificate files are zoomable; placeholders stay static. */
const GALLERY: LightboxItem[] = CERTIFICATIONS.filter(
  (cert) => !cert.image.placeholder,
).map((cert) => ({
  src: cert.image.src,
  alt: cert.image.alt,
  title: cert.title,
  subtitle: `${cert.issuer} · Issued ${cert.issued}`,
}));

export function Certifications() {
  const copy = SECTION_COPY.certifications;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="section-y relative"
    >
      <div className="container-page">
        <SectionHeading
          index={copy.index}
          kicker={copy.kicker}
          title={copy.title}
          description={copy.description}
          titleId="certifications-title"
        />

        <Stagger className="grid gap-6 md:grid-cols-2 lg:gap-7">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem key={cert.id}>
              <CertificateCard certification={cert} gallery={GALLERY} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
