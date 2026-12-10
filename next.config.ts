import type { NextConfig } from "next";

// Static export for GitHub Pages; the deploy workflow sets BASE_PATH (e.g. /E-Portfolio).
const config: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH || undefined,
  // next/image and plain <img> do not add basePath to src; badge images prefix it themselves.
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH ?? "" },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
};

export default config;
