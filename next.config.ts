import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'brujo.net',
        pathname: '/curanderos/**',
      },
    ],
  },
};

export default nextConfig;
