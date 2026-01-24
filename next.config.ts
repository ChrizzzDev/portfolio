import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "simpleskill.icons.workers.dev"
      }
    ],
    dangerouslyAllowSVG: true
  }
};

export default nextConfig;
