import type { NextConfig } from "next";

// Empty on takodana.dev and in the homelab. The pages workflow sets it for GitHub's preview address.
const basePath = process.env.BASE_PATH ?? "";

// Static export: the whole site is HTML/CSS/JS at build time, on GitHub Pages (or the homelab's nginx).
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true, // every page is <route>/index.html, which nginx serves without rewrites
  images: { unoptimized: true }, // no image optimisation server in a static export
  poweredByHeader: false,
};

export default nextConfig;
