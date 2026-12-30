import "katex/dist/katex.min.css"; // LaTeX is rendered at build time; only its styles and fonts ship
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import PostFigures from "@/components/viz/PostFigures";
import { BASE_PATH } from "@/lib/basePath";
import { allPosts, renderPost } from "@/lib/posts";
import styles from "./post.module.css";

// Static export: every post is generated at build time; unknown slugs are 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await renderPost(slug);
  if (!post) return {};
  const { title, summary, image, comingSoon } = post.meta;
  return {
    title,
    description: summary,
    openGraph: { type: "article", title, description: summary, images: image ? [BASE_PATH + image] : undefined },
    twitter: { card: image ? "summary_large_image" : "summary" },
    // An empty page is nothing to find in a search engine yet.
    robots: comingSoon ? { index: false } : undefined,
  };
}

export default async function Post({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = await renderPost(slug);
  if (!post) notFound();
  const { meta, html } = post;
  return (
    <>
      <SiteHeader current="/writing/" />
      <main>
        <article className={styles.article}>
          <Link href="/writing/" className={styles.back}>
            ← Writing
          </Link>
          <p className={styles.meta}>
            {meta.comingSoon ? `${meta.series} · coming soon` : `${meta.series} · ${meta.date} · ${meta.readingMinutes} min read`}
          </p>
          <h1 className={styles.title}>{meta.title}</h1>
          <p className={styles.summary}>{meta.summary}</p>
          {meta.image && (
            // eslint-disable-next-line @next/next/no-img-element -- static export, images are already sized
            <img className={styles.cover} src={BASE_PATH + meta.image} alt="" width={1200} height={630} />
          )}
          {meta.comingSoon && (
            <p className={styles.soon}>
              <strong>Coming soon.</strong> I haven&apos;t written this one yet.
            </p>
          )}
          {/* Our own Markdown, rendered at build time from files in this repository. */}
          <div className={styles.body} dangerouslySetInnerHTML={{ __html: html }} />
          {/* Interactive figures, mounted into the <figure data-viz> placeholders above. */}
          {html.includes("data-viz") && <PostFigures />}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
