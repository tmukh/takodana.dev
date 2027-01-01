import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

const all = await getCollection("posts");
export const allPosts = all;
export const published = all
  .filter((p) => !p.data.comingSoon)
  .sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime() || a.id.localeCompare(b.id));
export const upcoming = all.filter((p) => p.data.comingSoon).sort((a, b) => a.data.order - b.data.order);

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const longDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const minutes = (p: Post) => Math.max(1, Math.round((p.body ?? "").split(/\s+/).length / 220));
