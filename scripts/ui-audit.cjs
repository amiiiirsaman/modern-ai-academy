/**
 * UI audit for the learning pages (GenAI, Agentic, ML, Executive), light and dark mode.
 * Flags: text overflowing its box, low-contrast text, icons stacked on their own line above text.
 *
 * Usage: node scripts/ui-audit.cjs [baseUrl] [outFile] [routeFilter]
 *   baseUrl defaults to http://localhost:5000; writes JSON to outFile (default ui-audit.json).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("@playwright/test");

const BASE = process.argv[2] || "http://localhost:5000";
const OUT = process.argv[3] || "ui-audit.json";
const FILTER = process.argv[4] || "";

function learningRoutes() {
  const src = fs.readFileSync(path.join(__dirname, "..", "client", "src", "components", "Navigation.tsx"), "utf8");
  const start = src.indexOf("const agenticNavGroups");
  const end = src.indexOf("export const LEARNING_ROUTES");
  const part = src.slice(start, end);
  return [...new Set([...part.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]))].filter((r) => r.includes(FILTER));
}

/* Runs in the page. Returns a list of issues. */
function audit() {
  const issues = [];
  const seen = new Set();
  const skip = (el) => el.closest("[data-testid='page-review-bar'], nav, aside, header, footer, [role='dialog'], .sr-only, [aria-hidden='true']");
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity) > 0.05;
  };
  const parseRGB = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const blend = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  const effectiveBg = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none") return null; // gradient or image: cannot judge
      const c = parseRGB(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 0.99) break; }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    if (document.documentElement.classList.contains("dark")) bg = { r: 10, g: 10, b: 15, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    return bg;
  };
  const label = (el) => (el.innerText || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
  const add = (type, el, extra) => {
    const key = type + "|" + label(el);
    if (seen.has(key) || issues.length > 60) return;
    seen.add(key);
    issues.push({ type, text: label(el), tag: el.tagName.toLowerCase(), cls: (el.className && el.className.baseVal === undefined ? el.className : "").toString().slice(0, 160), ...extra });
  };

  const all = Array.from(document.querySelectorAll("main *, #root > div *")).filter((el) => !skip(el));
  const textEls = all.filter((el) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) && visible(el));

  // 1. Overflow: text box extends beyond its nearest bordered or filled rounded box.
  for (const el of textEls) {
    const r = el.getBoundingClientRect();
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX === "visible" && getComputedStyle(el).whiteSpace.includes("nowrap")) {
      add("overflow", el, { why: "nowrap text wider than its box" });
      continue;
    }
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p);
      const boxed = (parseFloat(cs.borderTopWidth) > 0 || (parseRGB(cs.backgroundColor) || { a: 0 }).a > 0) && parseFloat(cs.borderTopLeftRadius) > 0;
      if (!boxed) continue;
      const b = p.getBoundingClientRect();
      if (r.right > b.right + 2 || r.left < b.left - 2) add("overflow", el, { why: "text outside its card or badge" });
      break;
    }
  }

  // 2. Contrast below 3:1 (near invisible), skipping gradient text and images.
  for (const el of textEls) {
    const cs = getComputedStyle(el);
    if (cs.webkitTextFillColor === "transparent" || cs.backgroundClip === "text") continue;
    const fg = parseRGB(cs.color);
    if (!fg || fg.a < 0.3) continue;
    const bg = effectiveBg(el);
    if (!bg) continue;
    const c = blend(fg, bg);
    const L1 = lum(c), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (ratio < 3) add("contrast", el, { ratio: Math.round(ratio * 100) / 100, color: cs.color });
  }

  // 3a. Geometric: an icon (or small icon tile) whose label text starts below it instead of beside it.
  for (const svg of Array.from(document.querySelectorAll("main svg, #root svg")).filter((s) => !skip(s) && visible(s))) {
    let icon = svg;
    const tile = svg.parentElement;
    if (tile && tile.children.length === 1 && !(tile.textContent || "").trim()) {
      const tr = tile.getBoundingClientRect();
      if (tr.width <= 72 && tr.height <= 72) icon = tile;
    }
    const sib = icon.nextElementSibling;
    if (!sib || !(sib.textContent || "").trim() || !visible(sib)) continue;
    const ir = icon.getBoundingClientRect(), sr = sib.getBoundingClientRect();
    if (ir.height > 80) continue;
    const below = sr.top >= ir.bottom - 1;
    const overlapX = sr.left < ir.right && sr.right > ir.left;
    if (below && overlapX && sr.height < 120) add("icon-stacked", sib, { why: "label sits under its icon instead of beside it" });
  }

  // 3b. Icon stacked on its own line above the text it labels (heading, card title, button, list item).
  for (const svg of Array.from(document.querySelectorAll("main svg, #root svg")).filter((s) => !skip(s) && visible(s))) {
    const p = svg.parentElement;
    if (!p) continue;
    const text = Array.from(p.childNodes).some((n) => (n.nodeType === 3 && n.textContent.trim()) || (n.nodeType === 1 && n !== svg && n.tagName !== "svg" && (n.textContent || "").trim()));
    if (!text) continue;
    const pcs = getComputedStyle(p);
    const scs = getComputedStyle(svg);
    const isTitle = /^(H1|H2|H3|H4|BUTTON|LI|A|P|SPAN)$/.test(p.tagName) || /title|CardTitle|font-semibold|font-bold/.test(p.className || "");
    const stacked = (pcs.display === "block" || pcs.display === "list-item") && scs.display === "block";
    const colStacked = pcs.display.includes("flex") && pcs.flexDirection === "column" && /^(H1|H2|H3|H4|BUTTON)$/.test(p.tagName);
    if (isTitle && (stacked || colStacked)) add("icon-stacked", p, { why: "icon on its own line above the text" });
  }
  return issues;
}

(async () => {
  const routes = learningRoutes();
  const browser = await chromium.launch();
  const results = [];
  for (const theme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.addInitScript((t) => localStorage.setItem("app_theme", t), theme);
    const page = await ctx.newPage();
    for (const route of routes) {
      try {
        await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 45000 });
        await page.waitForTimeout(400);
        const issues = await page.evaluate(audit);
        const bodyW = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        if (bodyW) issues.unshift({ type: "page-overflow", text: "page wider than the window (horizontal scroll)" });
        results.push({ route, theme, issues });
        process.stdout.write(`${theme} ${route} ${issues.length}\n`);
      } catch (e) {
        results.push({ route, theme, error: String(e.message || e).slice(0, 200) });
        process.stdout.write(`${theme} ${route} ERROR\n`);
      }
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
  const n = results.reduce((s, r) => s + (r.issues ? r.issues.length : 0), 0);
  console.log(`Audited ${routes.length} routes x 2 themes; ${n} issues; ${results.filter((r) => r.error).length} errors -> ${OUT}`);
})();
