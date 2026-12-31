"use client";

// A diagram written as text in a post (a ```mermaid fence). Mermaid is large, so it's only
// downloaded by posts that contain a diagram, and from this site, never from a CDN.

import { useEffect, useId, useState } from "react";

export default function Mermaid({ chart = "" }: { chart?: string }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({ startOnLoad: false, theme: "dark", securityLevel: "strict", suppressErrorRendering: true });
        const { svg } = await mermaid.render(id, chart);
        if (alive) setSvg(svg);
      } catch (e) {
        if (alive) setErr(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      alive = false;
    };
  }, [chart, id]);

  if (err) return <pre>{`Diagram error: ${err}\n\n${chart}`}</pre>;
  if (!svg) return <p className="viz-loading">Loading diagram…</p>;
  // Our own diagram source from this repository, sanitised by Mermaid (securityLevel "strict").
  return <div className="mermaid-diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
}
