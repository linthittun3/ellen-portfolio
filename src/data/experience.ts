import { IMAGES } from '@/data/images';
import type { ExperienceOrg } from '@/types/content';

export const EXPERIENCE: ExperienceOrg[] = [
  {
    id: 'saya-foundation',
    organization: 'Saya Foundation',
    logo: IMAGES.experience.sayaFoundation,
    positions: [
      {
        title: 'Finance and Program Assistant',
        employmentType: 'Part-time',
        period: 'October 2026 – November 2026',
        duration: '2 months',
        location: 'Chiang Mai, Thailand · Remote',
      },
      {
        title: 'Program and Academic Support',
        employmentType: 'Internship',
        period: 'July 2026 – October 2026',
        duration: '4 months',
        location: 'Hybrid',
      },
    ],
  },
  {
    id: 'rupas-english',
    organization: "Rupa's English",
    logo: IMAGES.experience.rupasEnglish,
    positions: [
      {
        title: 'Academic English Instructor',
        employmentType: 'Full-time',
        period: 'November 2024 – September 2026',
        location: 'Hybrid',
        highlights: [
          'Teach IELTS (4 skills) and General English (4 skills) to diverse learners effectively.',
          'Provide personalized writing feedback with estimated band scores.',
          'Design lesson plans and mock tests based on student goals.',
        ],
      },
    ],
  },
  {
    id: 'uniprep-academy',
    organization: 'UniPrep Academy',
    logo: IMAGES.experience.uniprep,
    positions: [
      {
        title: 'Jr. Partnerships & Events Officer',
        employmentType: 'Internship',
        period: 'June 2026 – August 2026',
        location: 'Hybrid',
        description:
          'Supported the planning and coordination of educational webinars, events, and partnership initiatives at UniPrep Academy. Managed speaker outreach, partnership communications, event logistics, and stakeholder engagement while preparing official event materials and communications.',
      },
    ],
  },
  {
    id: 'ric-music-club',
    organization: 'Rangsit University International College',
    logo: IMAGES.experience.ricMusicClub,
    positions: [
      {
        title: 'Music Club Vice President',
        employmentType: 'Full-time',
        period: 'November 2024 – April 2026',
        location: 'Pathum Thani, Thailand · On-site',
        description:
          "Second-in-command of a 60+ member student organization. Co-led strategy, events, and daily operations; ensured smooth execution, budget discipline, and strong member experience. Acted as President's delegate and cross-functional coordinator across music, finance, logistics, and PR.",
        credential: {
          label:
            'Certificate of Outstanding Achievement in Executive Committee',
          image: IMAGES.certificates.ricMusicClubAchievement,
        },
      },
    ],
  },
  {
    id: 'take-your-time',
    organization: 'Take Your Time',
    logo: IMAGES.experience.takeYourTime,
    positions: [
      {
        title: 'Moderator & Administrative Officer',
        employmentType: 'Part-time',
        period: 'October 2024 – January 2025',
        location: 'Remote',
        description:
          'Supported an education community by hosting webinars with guest speakers, answering study-abroad enquiries, and researching university programs, deadlines, and scholarships to provide accurate, timely guidance.',
        credential: {
          label: 'Certificate of Appreciation',
          image: IMAGES.certificates.takeYourTimeAppreciation,
        },
      },
    ],
  },
  {
    id: 'rise-education',
    organization: 'Rise Education Centre',
    logo: IMAGES.experience.riseEducation,
    positions: [
      {
        title: 'Business Studies Instructor',
        employmentType: 'Full-time',
        period: 'December 2022 – December 2023',
        location: 'Yangon, Myanmar · On-site',
        highlights: [
          'Tutored IGCSE and Pre-IGCSE students in Business, Maths, and Physics.',
          'Delivered academic support through quizzes, materials, and one-on-one guidance.',
          'Graded student work and provided feedback for exam preparation.',
        ],
      },
    ],
  },
];
