import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@helo/shared-ui', '@helo/auth-sdk', '@helo/platform-events', '@helo/config'],
  async rewrites() {
    return [
      // Module Federation: Proxy remote app assets
      {
        source: '/remotes/clarity/:path*',
        destination: 'http://localhost:3001/:path*',
      },
      {
        source: '/remotes/broadcast/:path*',
        destination: 'http://localhost:3002/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

export default nextConfig;
