import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lastfm.freetls.fastly.net"
      }
    ],
    dangerouslyAllowSVG: true
  },
};

export default nextConfig;
