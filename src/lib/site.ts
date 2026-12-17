/**
 * Site-wide constants. Set NEXT_PUBLIC_SITE_URL in your Vercel project
 * (e.g. https://your-domain.vercel.app) so canonical + Open Graph URLs resolve.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ellen-eaindray.vercel.app'
).replace(/\/$/, '');

export const SITE_NAME = 'Htet Myat Lwin (Ellen) Eaindray';

export const SITE_TITLE = 'Htet Myat Lwin (Ellen) Eaindray — Portfolio';

export const SITE_DESCRIPTION =
  'Portfolio of Htet Myat Lwin (Ellen) Eaindray — International Business student at Rangsit University, Project & Programme Coordinator, and events, partnerships & business development enthusiast based in Pathum Thani, Thailand.';
