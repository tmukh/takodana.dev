import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "*.md" }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date().optional(),
      series: z.string().default("Notes"), // shown next to the date
      group: z.string().optional(),
      image: z.string().optional(), // cover, a path under public/
      comingSoon: z.boolean().default(false), // has a page, but nothing written yet
      order: z.number().default(0), // position among the coming-soon posts
    })
    .refine((p) => p.comingSoon || p.date, { message: "a post needs a date, or comingSoon: true" }),
});

export const collections = { posts };
