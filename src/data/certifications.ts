import { IMAGES } from '@/data/images';
import type { Certification } from '@/types/content';

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'ielts-academic',
    title: 'IELTS Academic',
    shortTitle: 'IELTS Academic',
    issuer: 'British Council',
    issuerMark: 'BC',
    category: 'Language Proficiency',
    issued: 'March 2024',
    expires: 'February 2026',
    expired: true,
    credentialId: '23BU502791TH001A',
    image: IMAGES.certificates.ielts,
  },
  {
    id: 'international-foundation-course',
    title: 'International Foundation Course',
    shortTitle: 'International Foundation Course',
    issuer: 'British United College',
    issuerMark: 'BUC',
    category: 'Foundation Programme',
    issued: 'November 2023',
    skills: ['Academic English', 'Academic Research'],
    description:
      'This qualification was completed under British University College (BUC), which was subsequently renamed British United College in 2024.',
    associatedDocument: 'Official Completion Certificate',
    image: IMAGES.certificates.foundationCourse,
  },
  {
    id: 'general-english-eap-level-4',
    title:
      'Certificate in General English and English for Academic Purposes Level 4',
    shortTitle: 'General English & EAP Level 4',
    issuer: 'TEG International College',
    issuerMark: 'TEG',
    category: 'Language Programme',
    issued: 'March 2023',
    expires: 'August 2023',
    expired: true,
    description:
      'Successfully completed General English and English for Academic Purposes (EAP) Level 4, demonstrating proficiency in academic reading, writing, listening, and speaking.',
    image: IMAGES.certificates.englishLevel4,
  },
  {
    id: 'siemens-project-manager-simulation',
    title: 'Siemens Mobility – Project Manager Job Simulation',
    shortTitle: 'Project Manager Job Simulation',
    issuer: 'Forage',
    issuerMark: 'FG',
    category: 'Job Simulation',
    issued: 'May 2026',
    credentialId: 'Xf6hi6KDatLdJzt5a',
    skills: ['Analytical Skills', 'Project Management'],
    description:
      'Completed the Siemens Mobility Project Manager Job Simulation through Forage, focusing on KPI development and project dashboard management for the Metrovile project.',
    image: IMAGES.certificates.siemensSimulation,
  },
];
