import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off: the site is fully static, and it made unknown
  // project URLs stream an HTTP 200 before notFound() could set a 404.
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
