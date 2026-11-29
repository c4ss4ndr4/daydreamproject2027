import type { NextConfig } from "next";

const wpUrl = process.env.DAYDREAM_WP_URL ? new URL(process.env.DAYDREAM_WP_URL) : null;

const nextConfig: NextConfig = {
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

  images: {
    // Only images from Cassandra's own WordPress uploads are optimized.
    remotePatterns: wpUrl ? [new URL(`${wpUrl.origin}/wp-content/uploads/**`)] : [],
    formats: ["image/avif", "image/webp"],
  },

  // Old portfolio URLs keep working if the old domain ever points here.
  async redirects() {
    return [
      { source: "/portfolio/272-2", destination: "/work/bbi-engineering", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/portfolio/:slug", destination: "/work/:slug", permanent: true },
      { source: "/about", destination: "/studio", permanent: true },
      { source: "/contact", destination: "/studio#contact", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
