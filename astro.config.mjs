import fs from "node:fs";
import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { rehypeFigures } from "./src/lib/rehypeFigures.mjs";

// Announced posts have a page but no text yet, so search engines don't need them.
const posts = new URL("./src/content/posts/", import.meta.url);
const comingSoon = fs
  .readdirSync(posts)
  .filter((f) => /^comingSoon: true$/m.test(fs.readFileSync(new URL(f, posts), "utf8")))
  .map((f) => `/writing/${f.replace(/\.md$/, "")}/`);

export default defineConfig({
  site: "https://takodana.dev",
  outDir: "./out",
  trailingSlash: "always",
  compressHTML: true,
  // React is only used for the interactive glasswing figures. Every other page ships no JavaScript.
  integrations: [react(), sitemap({ filter: (page) => !comingSoon.some((p) => page.endsWith(p)) })],
  markdown: {
    syntaxHighlight: { type: "shiki", excludeLangs: ["math", "mermaid", "figure"] },
    shikiConfig: { themes: { light: "github-light", dark: "github-dark-dimmed" } },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeFigures, rehypeKatex],
      smartypants: false,
    }),
  },
});
