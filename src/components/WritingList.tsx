"use client";

import Link from "next/link";
import { useState } from "react";
import type { PlannedPost } from "@/data/site";
import type { PostMeta } from "@/lib/posts";
import { BASE_PATH } from "@/lib/basePath";
import s from "./page.module.css";
import f from "./WritingList.module.css";

const GROUPS = ["All", "Security", "Night Sky Digest", "glasswing", "Homelab", "Incidents", "Essays"] as const;

export default function WritingList({ published, upcoming, drafts }: { published: PostMeta[]; upcoming: PostMeta[]; drafts: PlannedPost[] }) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  // Only offer filters that match something (no essays yet, for instance).
  const groups = GROUPS.filter((g) => g === "All" || [...published, ...upcoming, ...drafts].some((i) => i.group === g));
  const show = <T extends { group: string }>(items: T[]) => (group === "All" ? items : items.filter((i) => i.group === group));
  return (
    <>
      <div role="group" aria-label="Filter by series" className={f.filters}>
        {groups.map((g) => (
          <button key={g} type="button" aria-pressed={group === g} className={f.filter} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>
      {show(upcoming).length > 0 && (
        <section aria-labelledby="up-next" className={f.upcoming}>
          <h2 id="up-next" className={s.h2}>
            Up next: security, from the beginning
          </h2>
          <ul className={f.cards}>
            {show(upcoming).map((p) => (
              <li key={p.slug} className={f.card}>
                {/* Decorative: the title next to it says what the post is about. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are already sized */}
                {p.image && <img src={BASE_PATH + p.image} alt="" width={1200} height={630} loading="lazy" />}
                <div className={f.cardText}>
                  <span className={s.badge}>coming soon</span>
                  <Link href={`/writing/${p.slug}/`} className={f.cardTitle}>
                    {p.title}
                  </Link>
                  <span className={f.cardSummary}>{p.summary}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ol className={s.rows}>
        {show(published).map((p) => (
          <li key={p.slug}>
            <span className={s.rowMeta}>
              {p.date}
              <br />
              {p.series}
            </span>
            <div className={s.rowBody} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Link href={`/writing/${p.slug}/`} className={s.postLink}>
                {p.title}
              </Link>
              <span style={{ color: "var(--ink-2)" }}>{p.summary}</span>
            </div>
          </li>
        ))}
        {show(drafts).map((p) => (
          <li key={p.title}>
            <span className={s.rowMeta}>{p.series}</span>
            <div className={s.rowBody} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className={s.postLink} style={{ color: "var(--muted)" }}>{p.title}</span>
              <span style={{ color: "var(--ink-2)" }}>{p.blurb}</span>
            </div>
            <span className={s.badge}>coming</span>
          </li>
        ))}
      </ol>
    </>
  );
}
