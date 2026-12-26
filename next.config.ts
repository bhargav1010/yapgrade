import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false, // the "N" badge covered the chat's close button on narrow screens
  /* config options here */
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
