/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  // GitHub Pages serves project sites from /<repository-name>.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },
};

export default nextConfig;
