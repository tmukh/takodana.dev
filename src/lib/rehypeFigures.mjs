/**
 * Interactive figures in Markdown. A fenced block
 *
 *     ```figure
 *     bpe-stepper
 *     {"text": "optional JSON props"}
 *     ```
 *
 * becomes <figure data-viz="bpe-stepper" data-props="...">, with a short text fallback inside.
 * A ```mermaid fence is a shorthand for the "mermaid" figure, with the fence's text as the diagram.
 * PostFigures (a React component) mounts the interactive version into it in the browser.
 */
export function rehypeFigures() {
  const text = (n) => n.value ?? (n.children ?? []).map(text).join("");
  const walk = (node) => {
    node.children = (node.children ?? []).map((child) => {
      const code = child.tagName === "pre" ? child.children?.[0] : undefined;
      const classes = code?.properties?.className ?? [];
      if (!code || !(classes.includes("language-figure") || classes.includes("language-mermaid"))) {
        walk(child);
        return child;
      }
      const [name, ...rest] = classes.includes("language-mermaid")
        ? ["mermaid", JSON.stringify({ chart: text(code).trim() })]
        : text(code).trim().split("\n");
      return {
        type: "element",
        tagName: "figure",
        properties: { className: ["viz", "dark"], dataViz: name.trim(), dataProps: rest.join("\n").trim() || "{}" },
        children: [
          {
            type: "element",
            tagName: "p",
            properties: { className: ["viz-fallback"] },
            children: [{ type: "text", value: "Interactive figure: it needs JavaScript to run." }],
          },
        ],
      };
    });
  };
  return (tree) => walk(tree);
}
