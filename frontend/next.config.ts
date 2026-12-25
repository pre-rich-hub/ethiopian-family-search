import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: { root: __dirname },
  experimental: { globalNotFound: true },
  // Every page lives under src/app/[lang]. English addresses have no prefix, so they are mapped to /en/ here.
  async rewrites() {
    return [
      { source: '/', destination: '/en/' },
      { source: '/:page(about|services|how-it-works|for-families|our-standards|partnerships|contact|testimonials|blog)/:rest*', destination: '/en/:page/:rest*' },
    ];
  },
  // Addresses from the previous WordPress site, so old links and search results keep working.
  async redirects() {
    const old: [string, string][] = [
      ['/who-we-are', '/about/who-we-are/'],
      ['/what-we-do', '/services/'],
      ['/what-we-offer', '/services/'],
      ['/family-meeting-trip', '/services/reunion-support/'],
      ['/gallery', '/'],
      ['/contact-us', '/contact/'],
      ['/terms-and-conditions', '/our-standards/privacy-and-confidentiality/'],
      ['/privacy-policy', '/our-standards/privacy-and-confidentiality/'],
    ];
    return [
      ...old.map(([source, destination]) => ({ source: `${source}/`, destination, permanent: true })),
      { source: '/en/:rest*', destination: '/:rest*', permanent: true },
    ];
  },
};

export default nextConfig;
