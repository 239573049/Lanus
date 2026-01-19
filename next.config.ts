import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "routin.ai",
      },
    ],
  },
};

export default nextConfig;
