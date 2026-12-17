import { About } from '@/components/sections/About';
import { Awards } from '@/components/sections/Awards';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Volunteering } from '@/components/sections/Volunteering';
import { EDUCATION } from '@/data/education';
import { PROFILE } from '@/data/profile';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.fullName,
  alternateName: ['Ellen Eaindray', 'Htet Myat Lwin Eaindray'],
  jobTitle:
    'International Business Student | Project & Programme Coordinator',
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/images/profile/profile.jpg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pathum Thani',
    addressCountry: 'TH',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: EDUCATION.institution,
  },
  knowsAbout: [
    'International Business',
    'Project Coordination',
    'Event Management',
    'Partnerships',
    'Business Development',
    'Marketing Strategy',
  ],
  // Add `sameAs: [PROFILE.linkedin]` once the final LinkedIn URL is set.
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Projects />
      <Volunteering />
      <Awards />
      <Certifications />
      <Contact />
    </>
  );
}
