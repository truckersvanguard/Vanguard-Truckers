import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export (`out/`) so the site can be dropped straight onto Netlify.
  output: "export",
  images: { unoptimized: true },
  // /apply/ -> apply/index.html so it works as a plain static folder on Netlify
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
