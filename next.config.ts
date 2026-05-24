import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Explicitly set the project root to fix duplicate lockfile detection
  turbopack: {
    root: process.cwd(),
  },
  allowedDevOrigins: ['*.dev.coze.site'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;