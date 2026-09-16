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

  // No optimizePackageImports list: the icon and animation packages it used to
  // cover are gone. The site's motion is CSS and its only glyphs are type, so
  // the runtime dependencies are Next, React, and nodemailer for the form.

  // Serve modern image formats; long-lived cache for static assets
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  },
};

export default nextConfig;
