import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    unoptimized: false,
  },
  // No WebSocket / experimental features - pure SSG/SSR safe
};

export default nextConfig;
