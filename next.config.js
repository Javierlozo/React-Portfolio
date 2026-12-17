/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  images: {
    // Vercel's optimizer is billed per transformation, and the free tier ran
    // out twice (402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED). Images are
    // sized and converted to WebP in the repo instead, and served as-is.
    unoptimized: true,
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
  async rewrites() {
    return [
      // The sailboat brokerage site is its own Vercel project (broker_app, basePath /sailing).
      // Serve it at luislozoya.com/sailing without changing the URL in the browser.
      // The bare path needs its own rule: on Vercel, /sailing/:path* with an empty path
      // proxies to /sailing/, the broker app redirects that to /sailing, and it loops.
      { source: '/sailing', destination: 'https://brokerapp-blush.vercel.app/sailing' },
      { source: '/sailing/:path+', destination: 'https://brokerapp-blush.vercel.app/sailing/:path+' },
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


