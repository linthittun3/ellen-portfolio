import type { NavItem, SectionId, SocialLink, Stat } from '@/types/content';
import { withBasePath } from '@/lib/site';

export const PROFILE = {
  /** Full name exactly as supplied. */
  fullName: 'Htet Myat Lwin (Ellen) Eaindray',
  /** Editorial two-line split used in the hero. */
  nameLines: {
    first: 'Htet Myat Lwin',
    second: '(Ellen) Eaindray',
  },
  /** Compact wordmark used in the navbar and footer. */
  shortName: 'Ellen Eaindray',
  initials: 'E',
  headline: [
    'International Business Student',
    'Project & Programme Coordinator',
    'Events, Partnerships & Business Development',
  ],
  location: 'Pathum Thani, Thailand',
  country: 'Thailand',
  university: 'Rangsit University',
  heroDescription:
    'An International Business student passionate about bringing people, ideas, and opportunities together through collaboration, leadership, and meaningful projects.',
  about: {
    lead: "I'm an International Business student at Rangsit University with a passion for bringing people, ideas, and opportunities together.",
    body: [
      "Over the years, I've taken on leadership, event management, education, and project coordination roles — from serving as Vice President of the RIC Music Club and leading a 60+ member team to organizing events, webinars, and community initiatives.",
      'Known for: calm coordination under pressure, detail-first planning, and turning feedback/data into practical improvements.',
    ],
    interests: [
      'Event Management',
      'Community Engagement',
      'Project Coordination',
      'Partnerships',
      'Marketing and Operations',
    ],
  },

  /**
   * Contact details — placeholders until Ellen supplies the final ones.
   * Update them here and every button, link and the contact form follow.
   */
  // TODO: replace with Ellen's real email address
  email: 'hello@example.com',
  // TODO: replace with Ellen's LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/',
  locationLabel: 'Thailand',
  cvUrl: withBasePath('/Htet_Myat_Lwin_Eaindray_CV.pdf'),
  cvFileName: 'Htet_Myat_Lwin_Eaindray_CV.pdf',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: 'linkedin', external: true },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: 'mail' },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'awards', label: 'Awards' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SECTION_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id);

/** Facts derived strictly from the supplied experience, education & activities. */
export const STATS: Stat[] = [
  { value: '3.96', label: 'CGPA at Rangsit University' },
  { value: '60+', label: 'Members in the team I helped lead' },
  { value: '12', label: 'Professional & volunteer roles' },
  { value: '16,000+', label: 'Participants at Techsauce 2026' },
];

export interface SectionCopy {
  index: string;
  kicker: string;
  title: string;
  description?: string;
}

export const SECTION_COPY: Record<
  Exclude<SectionId, 'home'>,
  SectionCopy
> = {
  about: {
    index: '01',
    kicker: 'Introduction',
    title: 'About Me',
  },
  experience: {
    index: '02',
    kicker: 'Career Journey',
    title: 'Experience',
    description:
      'Roles across education, events, partnerships and programme coordination — in classrooms, international organisations and student-led teams.',
  },
  education: {
    index: '03',
    kicker: 'Academic Background',
    title: 'Education',
  },
  projects: {
    index: '04',
    kicker: 'Portfolio',
    title: 'Selected Projects',
    description:
      'Academic, entrepreneurial and event projects that turn research and strategy into practical outcomes.',
  },
  volunteering: {
    index: '05',
    kicker: 'Community & Service',
    title: 'Volunteering & Leadership',
    description:
      'Community work and volunteer roles where coordination, communication and care for people matter most.',
  },
  awards: {
    index: '06',
    kicker: 'Recognition',
    title: 'Honors & Achievements',
  },
  certifications: {
    index: '07',
    kicker: 'Credentials',
    title: 'Licenses & Certifications',
    description:
      'Qualifications and simulations that support my work in education, business and project management.',
  },
  contact: {
    index: '08',
    kicker: 'Get in Touch',
    title: "Let's Connect",
    description:
      "Have an opportunity, collaboration, or project in mind? I'd love to hear from you.",
  },
};
