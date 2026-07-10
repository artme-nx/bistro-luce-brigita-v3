import type { NextConfig } from "next";

// Static export for GitHub Pages (served at /bistro-luce-brigita-v3/)
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/bistro-luce-brigita-v3" : "",
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
