import type { NextConfig } from 'next';

// `npm run build:static` makes plain files for cPanel hosting. There, scripts/build-static.mjs does the job of the
// rewrites and redirects below, because they need a Next.js server.
const isStatic = process.env.STATIC_EXPORT === '1';

const nextConfig: NextConfig = {
  ...(isStatic && { output: 'export' as const }),
  trailingSlash: true,
  turbopack: { root: __dirname },
  // inlineCss: the styles travel inside each page, so phones on slow networks can draw it without waiting for a second file.
  experimental: { globalNotFound: true, inlineCss: true },
  // Every page lives under src/app/[lang]. English addresses have no prefix, so they are mapped to /en/ here.
  async rewrites() {
    if (isStatic) return [];
    return [
      { source: '/', destination: '/en/' },
      { source: '/:page(about|services|how-it-works|for-families|our-standards|partnerships|contact|testimonials|blog)/:rest*', destination: '/en/:page/:rest*' },
    ];
  },
  // Addresses from the previous WordPress site, so old links and search results keep working.
  async redirects() {
    if (isStatic) return [];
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
      // The .net address moved to .com, which is served from cPanel. Everything on it goes to the same page there.
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: '(www\\.)?ethiopianfamilysearch\\.net' }],
        destination: 'https://ethiopianfamilysearch.com/:path*',
        permanent: true,
      },
      ...old.map(([source, destination]) => ({ source: `${source}/`, destination, permanent: true })),
      { source: '/en/:rest*', destination: '/:rest*', permanent: true },
    ];
  },
};

export default nextConfig;
