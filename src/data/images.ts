import type { ImageAsset } from '@/types/content';
import { withBasePath } from '@/lib/site';

/**
 * Centralised image map — the single place to update asset paths.
 *
 * To swap a placeholder for a real file:
 *   1. Drop the file into `public/images/<folder>/`
 *   2. Update the path below (and remove `placeholder: true`)
 *   3. Update the `alt` text if needed
 *
 * Files marked `placeholder: true` are tasteful stand-ins (typographic covers,
 * monogram marks or clearly-labelled certificate placeholders), never faked
 * photographs or certificates.
 */

const asset = (src: string, alt: string, placeholder = false): ImageAsset => ({
  src: withBasePath(src),
  alt,
  placeholder,
});

interface ImageMap {
  profile: ImageAsset;
  about: ImageAsset;
  universityLogo: ImageAsset;
  fallback: ImageAsset;
  experience: {
    sayaFoundation: ImageAsset;
    rupasEnglish: ImageAsset;
    uniprep: ImageAsset;
    ricMusicClub: ImageAsset;
    takeYourTime: ImageAsset;
    riseEducation: ImageAsset;
  };
  volunteering: {
    unilearn: ImageAsset;
    betterForYouths: ImageAsset;
    practicalEnglishClub: ImageAsset;
    techsauce: ImageAsset;
    ttgAsia: ImageAsset;
  };
  projects: {
    glowbites: ImageAsset;
    motomedic: ImageAsset;
    aiHackathon: ImageAsset;
    songbirdsParadise: ImageAsset;
    treva: ImageAsset;
    utopiaNewspaper: ImageAsset;
  };
  certificates: {
    ielts: ImageAsset;
    foundationCourse: ImageAsset;
    englishLevel4: ImageAsset;
    siemensSimulation: ImageAsset;
    japanStudyTour: ImageAsset;
    takeYourTimeAppreciation: ImageAsset;
    ricMusicClubAchievement: ImageAsset;
  };
}

export const IMAGES: ImageMap = {
  profile: asset(
    '/images/profile/profile.jpg',
    'Professional portrait of Htet Myat Lwin (Ellen) Eaindray wearing glasses and a navy blazer',
  ),
  about: asset(
    '/images/profile/about.jpg',
    'Portrait of Ellen Eaindray, International Business student at Rangsit University',
  ),
  universityLogo: asset(
    '/images/university/rangsit-university.png',
    'Rangsit University International College logo',
  ),
  fallback: asset('/images/placeholder.svg', 'Image coming soon', true),

  experience: {
    sayaFoundation: asset(
      '/images/experience/saya-foundation.svg',
      'Saya Foundation monogram logo',
      true,
    ),
    rupasEnglish: asset(
      "/images/experience/rupas-english.svg",
      "Rupa's English monogram logo",
      true,
    ),
    uniprep: asset(
      '/images/experience/uniprep.svg',
      'UniPrep Academy monogram logo',
      true,
    ),
    ricMusicClub: asset(
      '/images/experience/ric-music-club.svg',
      'RIC Music Club monogram logo',
      true,
    ),
    takeYourTime: asset(
      '/images/experience/take-your-time.svg',
      'Take Your Time monogram logo',
      true,
    ),
    riseEducation: asset(
      '/images/experience/rise-education.svg',
      'Rise Education Centre monogram logo',
      true,
    ),
  },

  volunteering: {
    unilearn: asset(
      '/images/volunteering/unilearn.svg',
      'UniLearn monogram logo',
      true,
    ),
    betterForYouths: asset(
      '/images/volunteering/better-for-youths.svg',
      'Better for Youths monogram logo',
      true,
    ),
    practicalEnglishClub: asset(
      '/images/volunteering/practical-english-club.svg',
      'Practical English Club monogram logo',
      true,
    ),
    techsauce: asset(
      '/images/volunteering/techsauce.svg',
      'Techsauce monogram logo',
      true,
    ),
    ttgAsia: asset(
      '/images/volunteering/ttg-asia.svg',
      'TTG Asia Media monogram logo',
      true,
    ),
  },

  projects: {
    glowbites: asset(
      '/images/projects/glowbites.svg',
      'GlowBites project cover — data-driven marketing strategy for a healthy meal subscription service',
      true,
    ),
    motomedic: asset(
      '/images/projects/motomedic.svg',
      'MotoMedic RSU project cover — academic business plan for a motorcycle repair service',
      true,
    ),
    aiHackathon: asset(
      '/images/projects/ai-hackathon.svg',
      'AI-Powered Traffic Management Assistant project cover — RSU AI Hackathon 2026',
      true,
    ),
    songbirdsParadise: asset(
      '/images/projects/songbirds-paradise.svg',
      "The Songbirds' Paradise project cover — RIC Music Club choir concert 2025",
      true,
    ),
    treva: asset(
      '/images/projects/treva.svg',
      'TREVA Premium Haircare brand strategy project cover',
      true,
    ),
    utopiaNewspaper: asset(
      '/images/projects/utopia-newspaper.svg',
      'Utopia Digital Newspaper (111 Press) project cover',
      true,
    ),
  },

  certificates: {
    ielts: asset(
      '/images/certificates/ielts-placeholder.svg',
      'IELTS Academic certificate preview placeholder — British Council',
      true,
    ),
    foundationCourse: asset(
      '/images/certificates/foundation-course.jpg',
      'International Foundation Course completion certificate issued to Htet Myat Lwin Eaindray by British University College',
    ),
    englishLevel4: asset(
      '/images/certificates/english-level-4.jpg',
      'Certificate in General English and English for Academic Purposes Level 4 issued to Htet Myat Lwin Eaindray by TEG International College',
    ),
    siemensSimulation: asset(
      '/images/certificates/siemens-simulation.png',
      'Siemens Mobility Project Manager Job Simulation certificate of completion issued to Htet Myat Lwin Eaindray by Forage',
    ),
    japanStudyTour: asset(
      '/images/certificates/japan-study-tour-placeholder.svg',
      'World Class Entreprises Academy Japan Study Tour certificate preview placeholder',
      true,
    ),
    takeYourTimeAppreciation: asset(
      '/images/certificates/take-your-time-appreciation.jpg',
      'Certificate of Appreciation issued to Htet Myat Lwin Eaindray by Take Your Time Youth Organization',
    ),
    ricMusicClubAchievement: asset(
      '/images/certificates/ric-music-club-achievement.jpg',
      'Certificate of Outstanding Achievement in Executive Committee issued to Htet Myat Lwin Eaindray as Vice President of the RIC Music Club',
    ),
  },
};
