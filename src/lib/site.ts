/**
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment so canonical and
 * Open Graph URLs resolve to the public site.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(
  /\/$/,
  '',
);

export const withBasePath = (path: string) =>
  `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ellen-eaindray.vercel.app'
).replace(/\/$/, '');

export const SITE_NAME = 'Htet Myat Lwin (Ellen) Eaindray';

export const SITE_TITLE = 'Htet Myat Lwin (Ellen) Eaindray — Portfolio';

export const SITE_DESCRIPTION =
  'Portfolio of Htet Myat Lwin (Ellen) Eaindray — International Business student at Rangsit University, Project & Programme Coordinator, and events, partnerships & business development enthusiast based in Pathum Thani, Thailand.';
