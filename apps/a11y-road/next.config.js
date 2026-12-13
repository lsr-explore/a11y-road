//@ts-check

const createMDX = require('@next/mdx');
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const isDev = process.env.NODE_ENV === 'development';

// remark-gfm omitted for now — Turbopack cannot serialize plugin functions.
// Add back when content drafting begins (run with --webpack or wait for Turbopack support).
const withMDX = createMDX();

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ''};
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://images.unsplash.com;
  font-src 'self';
  connect-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-src https://www.youtube-nocookie.com;
  frame-ancestors 'none';
  ${isDev ? '' : 'upgrade-insecure-requests;'}
`
  .replace(/\s{2,}/g, ' ')
  .trim();

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Content-Security-Policy',
    value: cspHeader,
  },
];

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  transpilePackages: ['@a11y-road/a11y-kit', '@a11y-road/a11y-ui'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      ...['/team/:path*', '/maple-valley-health/team/:path+'].map((source) => ({
        source,
        destination: '/maple-valley-health/team',
        permanent: true,
      })),
      ...[
        'user-research',
        'product-and-design',
        'development',
        'dev-tools',
        'testing',
        'monitoring-and-feedback',
      ].map((phase) => ({
        source: `/tutorial/${phase}/meet-the-team`,
        destination: `/playbook/${phase}/book-an-appointment`,
        permanent: true,
      })),
      {
        source: '/tutorial/:path*',
        destination: '/playbook/:path*',
        permanent: true,
      },
      ...['book', 'check-in'].map((route) => ({
        source: `/${route}/:path*`,
        destination: `/maple-valley-health/${route}/:path*`,
        permanent: true,
      })),
      {
        source: '/accessibility',
        destination: '/maple-valley-health/check-in/variations/media',
        permanent: true,
      },
      ...['/contact', '/maple-valley-health/contact'].map((source) => ({
        source,
        destination: '/maple-valley-health#contact',
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = withBundleAnalyzer(withMDX(nextConfig));
