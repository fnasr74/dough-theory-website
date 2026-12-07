import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  allowedDevOrigins: [
    "lyqd8p3x1m-3000.agent37.app",
    "pv-94634c0d83b3-a37l-a967d8f4-1531-49f6-8d2e-9ac03a7c3139.freebuff.site",
  ],
  partialPrefetching: true,
  images: {
    // Smaller files on mobile networks; falls back to webp when avif is unsupported.
    formats: ["image/avif", "image/webp"],
  },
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
