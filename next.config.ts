import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the parent directory made Turbopack infer the wrong
  // workspace root. Pin it to this project.
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Gzip all responses
  compress: true,

  // Don't leak server info
  poweredByHeader: false,

  // Strip console.* in production builds
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Lets React animate the change from one page to the next.
  experimental: {
    viewTransition: true,
  },

  // WebP only. AVIF saves a few kilobytes but takes one to two seconds to make
  // the first time, and the first visitor of a picture has to wait for it.
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  },
};

export default nextConfig;
