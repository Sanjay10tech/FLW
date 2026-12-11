// Generates the case-study artwork in public/work/*.svg. Run: node scripts/generate-work-art.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const W = 1280;
const H = 800;
const out = new URL("../public/work/", import.meta.url);
mkdirSync(out, { recursive: true });

// Deterministic pseudo-random so output is stable.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

const defs = (id, c1, c2) => `
<defs>
  <radialGradient id="${id}-glow" cx="30%" cy="20%" r="80%"><stop offset="0" stop-color="${c1}" stop-opacity=".45"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-glow2" cx="85%" cy="95%" r="60%"><stop offset="0" stop-color="${c2}" stop-opacity=".3"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}-line" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <pattern id="${id}-grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="#020f15"/>
<rect width="${W}" height="${H}" fill="url(#${id}-grid)"/>
<rect width="${W}" height="${H}" fill="url(#${id}-glow)"/>
<rect width="${W}" height="${H}" fill="url(#${id}-glow2)"/>`;

const wrap = (body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img"><title>${title}</title>${body}</svg>`;

// Atlas: network of routes and nodes.
function atlas() {
  const r = rng(7);
  const nodes = Array.from({ length: 22 }, () => [120 + r() * 1040, 100 + r() * 600]);
  let lines = "";
  nodes.forEach((a, i) => {
    const b = nodes[(i * 5 + 3) % nodes.length];
    const c = nodes[(i * 3 + 1) % nodes.length];
    const mx = (a[0] + b[0]) / 2;
    lines += `<path d="M${a[0]} ${a[1]} Q${mx} ${(a[1] + b[1]) / 2 - 80} ${b[0]} ${b[1]}" fill="none" stroke="url(#a-line)" stroke-opacity=".55" stroke-width="1.5"/>`;
    lines += `<path d="M${a[0]} ${a[1]} L${c[0]} ${c[1]}" stroke="#fff" stroke-opacity=".06"/>`;
  });
  const dots = nodes
    .map(
      (n, i) =>
        `<circle cx="${n[0]}" cy="${n[1]}" r="${i % 4 === 0 ? 16 : 9}" fill="#4ade80" fill-opacity=".12"/><circle cx="${n[0]}" cy="${n[1]}" r="${i % 4 === 0 ? 6 : 4}" fill="${i % 4 === 0 ? "#e6c766" : "#4ade80"}"/>`,
    )
    .join("");
  const card = `<g transform="translate(70 560)"><rect width="360" height="170" rx="18" fill="#020f15" fill-opacity=".85" stroke="#fff" stroke-opacity=".12"/><text x="28" y="48" font-family="monospace" font-size="15" fill="#91adbf" letter-spacing="2">ETA · TRK-4821</text><text x="28" y="108" font-family="monospace" font-size="52" fill="#f0f6fa">14:32</text><rect x="28" y="130" width="304" height="6" rx="3" fill="#fff" fill-opacity=".1"/><rect x="28" y="130" width="212" height="6" rx="3" fill="url(#a-line)"/></g>`;
  return wrap(defs("a", "#22c55e", "#d4af37") + lines + dots + card, "Abstract freight network visualisation");
}

// Ledger: stacked double-entry rows and a balance chart.
function ledger() {
  const r = rng(21);
  let rows = "";
  for (let i = 0; i < 9; i++) {
    const y = 120 + i * 62;
    const w1 = 160 + r() * 240;
    rows += `<g transform="translate(90 ${y})"><rect width="620" height="46" rx="12" fill="#1f292d" fill-opacity=".7" stroke="#fff" stroke-opacity=".07"/><circle cx="26" cy="23" r="7" fill="${i % 3 === 0 ? "#d4af37" : "#4ade80"}"/><rect x="50" y="17" width="${w1}" height="12" rx="6" fill="#fff" fill-opacity=".18"/><rect x="${520 - (i % 3) * 10}" y="17" width="${70 + (i % 3) * 10}" height="12" rx="6" fill="${i % 3 === 0 ? "#e6c766" : "#4ade80"}" fill-opacity=".7"/></g>`;
  }
  let bars = "";
  for (let i = 0; i < 12; i++) {
    const h = 80 + r() * 260 + i * 10;
    bars += `<rect x="${780 + i * 36}" y="${620 - h}" width="22" height="${h}" rx="6" fill="url(#l-line)" fill-opacity="${0.35 + i * 0.05}"/>`;
  }
  const label = `<text x="780" y="170" font-family="monospace" font-size="15" fill="#91adbf" letter-spacing="2">NET BALANCE</text><text x="780" y="236" font-family="monospace" font-size="56" fill="#f0f6fa">₹1.4B</text><path d="M780 640H1200" stroke="#fff" stroke-opacity=".15"/>`;
  return wrap(defs("l", "#d4af37", "#22c55e") + rows + bars + label, "Abstract ledger and balance chart");
}

// Relay: calendar grid with appointment dots.
function relay() {
  const r = rng(99);
  let cells = "";
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 7; col++) {
      const x = 150 + col * 140;
      const y = 150 + row * 90;
      const hot = r();
      cells += `<rect x="${x}" y="${y}" width="120" height="72" rx="14" fill="#1f292d" fill-opacity=".55" stroke="#fff" stroke-opacity=".07"/>`;
      if (hot > 0.35) cells += `<rect x="${x + 14}" y="${y + 16}" width="${50 + r() * 40}" height="10" rx="5" fill="${hot > 0.8 ? "#d4af37" : "#4ade80"}" fill-opacity=".8"/>`;
      if (hot > 0.6) cells += `<rect x="${x + 14}" y="${y + 38}" width="${30 + r() * 50}" height="10" rx="5" fill="#fff" fill-opacity=".2"/>`;
    }
  }
  const pill = `<g transform="translate(820 90)"><rect width="330" height="80" rx="40" fill="#020f15" stroke="#4ade80" stroke-opacity=".5"/><circle cx="44" cy="40" r="10" fill="#4ade80"/><text x="72" y="46" font-family="monospace" font-size="18" fill="#f0f6fa">Reminder sent · 09:00</text></g>`;
  return wrap(defs("r", "#22c55e", "#d4af37") + cells + pill, "Abstract appointment calendar");
}

writeFileSync(new URL("atlas.svg", out), atlas());
writeFileSync(new URL("ledger.svg", out), ledger());
writeFileSync(new URL("relay.svg", out), relay());
console.log("work art generated");
