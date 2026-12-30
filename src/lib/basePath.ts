// Path prefix the site is served under: "" on its own domain, "/takodana.dev" on GitHub's preview
// address. next/link and _next/ assets get it from next.config.ts; plain hrefs and fetches use this.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
