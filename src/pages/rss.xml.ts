import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { published } from "@/lib/posts";

export const GET = (context: APIContext) =>
  rss({
    title: "Tarik Abu Mukh · takodana.dev",
    description: "Security, explained as I learn it, and how my projects were built.",
    site: context.site!,
    items: published.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
