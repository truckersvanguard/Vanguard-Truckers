import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hosted on Vercel. Pages are still prerendered as static HTML; only
  // /api/submit runs on the server (it forwards forms to Telegram).
  images: { unoptimized: true },
  trailingSlash: true,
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
