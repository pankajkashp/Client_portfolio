import type { NextConfig } from "next";

const isStatic = process.env.STATIC_EXPORT === "1";

const staticConfig: NextConfig = {
  output: "export",
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [640, 960, 1280], imageSizes: [96, 160, 240, 320, 480] },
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
