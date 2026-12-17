import { IMAGES } from '@/data/images';
import type { Project } from '@/types/content';

export const PROJECTS: Project[] = [
  {
    id: 'glowbites',
    title:
      'GlowBites: Data-Driven Marketing Strategy for a Healthy Meal Subscription Service',
    category: 'Marketing Strategy',
    period: 'February 2026 – April 2026',
    associated: 'Rangsit University',
    description:
      'Academic marketing project involving the development of a marketing strategy for a proposed healthy meal subscription service.',
    skills: ['Marketing Strategy', 'Market Research'],
    image: IMAGES.projects.glowbites,
  },
  {
    id: 'motomedic-rsu',
    title: 'MotoMedic RSU – Academic Business Plan Project',
    category: 'Business Planning',
    period: 'March 2026 – April 2026',
    associated: 'Rangsit University',
    description:
      'Developed a comprehensive business plan for a hypothetical motorcycle repair service near Rangsit University. Conducted market research and business planning.',
    skills: ['Business Planning', 'Report Writing'],
    image: IMAGES.projects.motomedic,
  },
  {
    id: 'ai-hackathon-2026',
    title: 'AI-Powered Traffic Management Assistant',
    context: 'RSU AI Hackathon 2026',
    category: 'Hackathon',
    period: 'February 2026 – March 2026',
    associated: 'Rangsit University',
    description:
      'Collaborated in a multidisciplinary team to develop an AI-based traffic management solution during the RSU AI Hackathon 2026.',
    skills: ['Project Management', 'Strategic Planning'],
    image: IMAGES.projects.aiHackathon,
  },
  {
    id: 'songbirds-paradise',
    title: "The Songbirds' Paradise – Choir Concert 2025",
    category: 'Event Management',
    period: 'June 2025 – September 2025',
    associated: 'RIC Music Club · Rangsit University',
    description:
      "As Vice President of the RIC Music Club, contributed to the planning and delivery of The Songbirds' Paradise, a choir concert attended by the university community.",
    skills: ['Event Planning', 'Shareholder Communications'],
    image: IMAGES.projects.songbirdsParadise,
  },
  {
    id: 'treva',
    title: 'TREVA Premium Haircare Brand Strategy',
    category: 'Brand Strategy',
    period: 'June 2025 – July 2025',
    associated: 'Rangsit University',
    description:
      'Developed a branding and marketing strategy for a premium haircare brand, including competitor analysis, positioning, and customer segmentation.',
    skills: ['Brand Management', 'Brand Marketing'],
    image: IMAGES.projects.treva,
  },
  {
    id: 'utopia-newspaper',
    title: 'Utopia Digital Newspaper (111 Press)',
    category: 'Media & Presentation',
    period: 'June 2024 – July 2024',
    associated: 'Rangsit University',
    description:
      'Served as class representative and presenter for a student-produced digital newspaper project. Collaborated on content creation and research.',
    skills: ['Presentation Skills', 'Newsletter Production'],
    image: IMAGES.projects.utopiaNewspaper,
  },
];
