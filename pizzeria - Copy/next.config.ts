import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "wallpaperaccess.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "4kwallpapers.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
