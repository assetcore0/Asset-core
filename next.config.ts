import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    // Next 16 only serves the qualities listed here. 90 is used for the sharper Audience photos.
    qualities: [75, 90],
    // The source photos are at most 1600px wide, so larger sizes would only be upscaled copies.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600],
    // Keep the resized copies for a year, so a photo is only prepared once, not every few hours.
    minimumCacheTTL: 31536000,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
