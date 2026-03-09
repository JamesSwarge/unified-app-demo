import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@helo/shared-ui', '@helo/auth-sdk', '@helo/platform-events', '@helo/config'],
};

export default nextConfig;
