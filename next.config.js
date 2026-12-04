/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  images: {
    // Every width x format x quality combo is a billed Vercel transformation.
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256],
    // Lock quality so /_next/image?q=N can't be used to cache-bust and burn quota.
    qualities: [75],
    // /public files ship with max-age=0, so without this variants expire after 60s.
    minimumCacheTTL: 2678400, // 31 days
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  async redirects() {
    return [
      { source: '/blog/tcpdump-traffic-analysis', destination: '/labs/sec401/tcpdump-traffic-analysis', permanent: true },
      { source: '/blog/wireshark-packet-analysis', destination: '/labs/sec401/wireshark-packet-analysis', permanent: true },
      { source: '/blog/vpc-flow-logs', destination: '/labs/sec401/vpc-flow-logs', permanent: true },
      { source: '/blog/password-auditing', destination: '/labs/sec401/password-auditing', permanent: true },
      // llm-audit has its own site now. Old links, bookmarks, and search results land there.
      { source: '/llm-audit', destination: 'https://llm-audit.luislozoya.com', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          // Content-Security-Policy is set per-request in src/middleware.ts so the
          // nonce can rotate. Keep static-only headers here.
        ],
      },
    ]
  },
}

module.exports = nextConfig


