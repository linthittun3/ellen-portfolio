import { IMAGES } from '@/data/images';
import type { VolunteeringItem } from '@/types/content';

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    id: 'unilearn',
    organization: 'UniLearn',
    role: 'Project Event Coordinator',
    period: 'April 2026 – August 2026',
    category: 'Social Services',
    description:
      'As a Project Coordinator at UniLearn, coordinated webinars, workshops, and student-focused education projects from planning to completion. Supported cross-department communication, tracked timelines, and helped ensure smooth project delivery.',
    associated: [
      'The Whole Organization First Runner Up Award (Best Volunteer)',
      'The Certificate of Appreciation – Project Coordinator',
    ],
    logo: IMAGES.volunteering.unilearn,
    featured: true,
  },
  {
    id: 'better-for-youths',
    organization: 'Better for Youths',
    role: 'Human Resources Officer',
    period: 'January 2021 – April 2021',
    category: 'Social Services',
    description: 'Managed employee records, recruitment, and onboarding.',
    associated: ['Certificate of Appreciation – Human Resource Officer'],
    logo: IMAGES.volunteering.betterForYouths,
  },
  {
    id: 'practical-english-club',
    organization: 'Practical English Club',
    role: 'Content Specialist',
    period: 'December 2021 – May 2022',
    category: 'Education',
    description:
      'Planned and created English-learning content for social media.',
    associated: ['Certificate of Outstanding Contribution – Content Specialist'],
    logo: IMAGES.volunteering.practicalEnglishClub,
  },
  {
    id: 'techsauce',
    organization: 'Techsauce',
    role: 'Speaker Liaison',
    period: 'August 2026',
    category: 'Science and Technology',
    description:
      "Served as a Speaker Liaison for 20+ high-profile VIP international speakers at Techsauce's two-day event, attended by over 16,000 participants.",
    associated: ['Certificate of Appreciation'],
    logo: IMAGES.volunteering.techsauce,
  },
  {
    id: 'ttg-asia-media',
    organization: 'TTG Asia Media',
    role: 'Project Operations Team Member',
    roleContext: 'IT&CMA Asia & CTW Asia-Pacific 2026',
    period: 'September 2026 – Present',
    category: 'Social Services',
    description:
      'Supported on-site operations for an international business travel and MICE event. Collaborated with the project operations team to coordinate assigned tasks and support event operations.',
    associated: ['Certificate of Appreciation'],
    logo: IMAGES.volunteering.ttgAsia,
  },
];
