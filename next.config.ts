import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // hide the "N" dev-mode badge in the corner
  devIndicators: false,

  // The site is English-only and served from the root. Old /en/... links
  // (from the original openspaceclinic.com URL scheme) redirect to the same page without the prefix.
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
