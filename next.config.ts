import type { NextConfig } from "next";

const isStatic = process.env.STATIC_EXPORT === "1";

const staticConfig: NextConfig = {
  output: "export",
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [640, 1280] },
};

const nextConfig: NextConfig = {
  ...(isStatic ? staticConfig : {}),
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
