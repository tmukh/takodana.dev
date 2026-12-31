// Draws the cover images of the security posts: node scripts/covers.mjs
// Plain SVG, turned into 1200x630 PNGs (the size link previews use). sharp is installed with Next.js.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "writing", "covers");
const BLUE = "#9db4ff", GOLD = "#ffd27a", GREEN = "#7fd6a4", RED = "#ff8f8f", DIM = "#34405f", PANEL = "#0d1222", INK = "#e6e9f2";

const line = (d, c = BLUE, w = 6, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const box = (x, y, w, h, c = BLUE, r = 16, fill = PANEL) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="6"/>`;
const dot = (x, y, r, c = GOLD) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const ring = (x, y, r, c = BLUE, w = 6, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const bar = (x, y, w, c = DIM, h = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const text = (x, y, t, size, c = INK, extra = "") => `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="${size}" fill="${c}" text-anchor="middle" ${extra}>${t}</text>`;
const envelope = (x, y, w, h, c = BLUE) => box(x, y, w, h, c) + line(`M${x + 12} ${y + 16} L${x + w / 2} ${y + h * 0.58} L${x + w - 12} ${y + 16}`, c);
const person = (x, y, s, c = BLUE) => `<circle cx="${x}" cy="${y}" r="${26 * s}" fill="${PANEL}" stroke="${c}" stroke-width="6"/>` + line(`M${x - 48 * s} ${y + 88 * s} a${48 * s} ${46 * s} 0 0 1 ${96 * s} 0 Z`, c);
const arrow = (x1, y, x2, c = DIM, dash = "") => line(`M${x1} ${y} H${x2}`, c, 6, dash && `stroke-dasharray="${dash}"`) + line(`M${x2 - 20} ${y - 18} L${x2} ${y} L${x2 - 20} ${y + 18}`, c);

const scenes = {
  // Detect, contain, remove, recover: four stations on one orbit, the alarm in the middle.
  "what-is-incident-response":
    ring(600, 315, 190, DIM, 6, 'stroke-dasharray="4 20" stroke-linecap="round"') +
    line("M600 215 L700 255 V335 C700 392 652 428 600 446 C548 428 500 392 500 335 V255 Z", BLUE, 7, `style="fill:${PANEL}"`) +
    line("M600 280 V350", GOLD, 14) + dot(600, 388, 9) +
    dot(600, 125, 20, RED) + dot(790, 315, 20, GOLD) + dot(600, 505, 20, BLUE) + dot(410, 315, 20, GREEN),
  // A payment mail between two people, with someone else in the middle.
  "what-is-business-email-compromise":
    person(260, 270, 1.35) + person(940, 270, 1.35) + envelope(480, 225, 240, 160, GOLD) +
    text(600, 368, "€", 46, GOLD) + arrow(350, 305, 455) + arrow(745, 305, 850) + line("M600 505 V415", RED, 6, 'stroke-dasharray="4 16"') + ring(600, 530, 20, RED),
  "lookalike-names":
    text(390, 385, "rn", 230, GOLD) + text(810, 385, "m", 230, BLUE) +
    line("M560 290 H640 M560 345 H640", DIM, 12) + line("M620 250 L580 385", RED, 12) + line("M275 440 H505", GOLD, 6, 'stroke-dasharray="2 16"') + line("M695 440 H925", BLUE, 6, 'stroke-dasharray="2 16"'),
  // The lock is changed, but the app still has its own line in.
  "why-a-password-reset-is-not-enough":
    box(270, 280, 210, 170) + line("M315 280 V230 a60 60 0 0 1 120 0 V280") + line("M340 365 L368 393 L418 338", GREEN, 10) +
    [0, 1].map((i) => [0, 1].map((j) => box(760 + i * 96, 265 + j * 96, 74, 74, i + j === 1 ? DIM : GOLD, 14)).join("")).join("") +
    line("M480 365 C570 480 660 190 745 330", GOLD, 6, 'stroke-dasharray="4 16"') + dot(480, 365, 11) + dot(745, 330, 11),
  // One rule for one mailbox; one rule for the whole company.
  "inbox-rules-vs-transport-rules":
    envelope(210, 235, 230, 155, BLUE) + line("M325 415 V480 M303 460 L325 482 L347 460", RED) +
    line("M600 170 V480", DIM, 6, 'stroke-dasharray="4 18"') +
    envelope(720, 175, 120, 82) + envelope(720, 285, 120, 82) + envelope(720, 395, 120, 82) +
    line("M860 216 H915 V436 H860 M860 326 H915", GOLD) + arrow(915, 326, 1000, GOLD) + dot(1030, 326, 18, RED),
  // The usual place, and one that is far from it.
  "stolen-login-or-normal-login":
    ring(600, 315, 185) + `<ellipse cx="600" cy="315" rx="80" ry="185" fill="none" stroke="${DIM}" stroke-width="6"/>` + line("M415 315 H785 M443 220 H757 M443 410 H757", DIM) +
    dot(515, 265, 17, GREEN) + dot(545, 290, 12, GREEN) + dot(505, 300, 10, GREEN) +
    line("M540 270 Q640 90 730 375", RED, 6, 'stroke-dasharray="4 16"') + dot(730, 385, 19, RED) + ring(730, 385, 38, RED, 5),
  "reading-microsoft-365-audit-logs":
    box(250, 140, 700, 350, DIM) + [0, 1, 2, 3, 4, 5].map((i) => { const c = i === 3 ? GOLD : DIM, y = 180 + i * 48; return dot(295, y + 6, 9, c) + bar(330, y, 120, c) + bar(485, y, [190, 150, 210, 230, 130, 180][i], c) + bar(760, y, [130, 90, 110, 140, 120, 80][i], c); }).join("") +
    ring(800, 345, 82, BLUE, 9) + line("M860 405 L930 475", BLUE, 16),
  // Everything in the network asks the one box in the middle.
  "what-is-a-domain-controller":
    [[290, 175], [290, 455], [910, 175], [910, 455]].map(([x, y]) => line(`M600 315 L${x} ${y}`, DIM, 6) + box(x - 65, y - 45, 130, 84, BLUE, 12) + line(`M${x - 35} ${y + 62} H${x + 35}`)).join("") +
    box(510, 185, 180, 260, GOLD) + [0, 1, 2].map((i) => bar(540, 225 + i * 40, 90, i ? DIM : GOLD) + dot(660, 231 + i * 40, 8, GREEN)).join("") +
    ring(578, 390, 18, GOLD) + line("M596 390 H645 M632 390 V406", GOLD),
  // A sign still pointing at a plot that nobody owns.
  "what-is-a-subdomain-takeover":
    box(220, 225, 320, 110) + text(380, 293, "blog.", 54, BLUE) + line("M380 335 V480 M320 480 H440") +
    arrow(565, 280, 730, GOLD, "4 16") +
    `<rect x="765" y="180" width="220" height="230" rx="16" fill="none" stroke="${DIM}" stroke-width="6" stroke-dasharray="20 18"/>` + text(875, 338, "?", 130, GOLD) + line("M740 480 H1010", DIM),
  // Suggestions come in; one person decides.
  "using-ai-in-an-investigation":
    [190, 315, 440].map((y, i) => box(230, y - 38, 250, 76, i === 1 ? GOLD : DIM, 38) + bar(270, y - 6, [150, 170, 120][i], i === 1 ? GOLD : DIM)).join("") +
    line("M500 190 C600 190 620 315 700 315 M500 440 C600 440 620 315 700 315", DIM, 6, 'stroke-dasharray="4 16"') + line("M500 315 H700", GOLD) +
    person(830, 270, 1.6) + ring(960, 420, 44, GREEN) + line("M940 421 L955 436 L982 405", GREEN, 8),
};

// The same faint stars and orbit as the pages, placed by a fixed seed so that reruns match.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const [slug, art] of Object.entries(scenes)) {
  const stars = Array.from({ length: 70 }, () => `<circle cx="${(rnd() * 1200).toFixed()}" cy="${(rnd() * 630).toFixed()}" r="${(0.8 + rnd() * 1.4).toFixed(1)}" fill="${rnd() > 0.85 ? GOLD : INK}" opacity="${(0.2 + rnd() * 0.4).toFixed(2)}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#070a14"/>${stars}<ellipse cx="600" cy="315" rx="720" ry="270" fill="none" stroke="#1e2640" stroke-width="3" stroke-dasharray="10 14" transform="rotate(-9 600 315)"/>${art}</svg>`;
  await sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toFile(path.join(OUT, `${slug}.png`));
}
