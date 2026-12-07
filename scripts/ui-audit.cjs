/**
 * UI audit for the learning pages (GenAI, Agentic, ML, Executive) at several widths, light and dark.
 *
 * Usage:
 *   node scripts/ui-audit.cjs [baseUrl] [outFile] [routeFilter] [flags]
 *     baseUrl      default http://localhost:5000
 *     outFile      default ui-audit.json (full results)
 *     routeFilter  substring; only routes containing it are audited
 *   Flags:
 *     --widths 390,768,1440   viewport widths (default 390,768,1440)
 *     --concurrency 3         pages audited in parallel per theme and width
 *     --update-baseline       write per-check counts to scripts/ui-baseline.json (with --gate: only if the gate passed)
 *     --gate                  fail if any enabled count rises above the baseline or fewer routes were audited
 *     --self-test             prove each check fires on a broken fixture and not on its fixed twin; no app needed
 *     --shots <dir>           save a full-page screenshot per route, width and theme
 *     --no-chat               skip the chat raw-markdown check
 *
 * Checks: overflow, contrast, icon-stacked, label-diagonal, label-below-number, off-center,
 * stranded-card, cramped-columns, page-overflow (per width), page-anatomy, type-scale, topbar-clipped, missing-section-nav (counted, not gated
 * until enabled in the baseline), chat-raw-markdown.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("@playwright/test");

const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const flagValue = (name, dflt) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt;
};
const positional = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith("--")) {
    if (["--widths", "--concurrency", "--shots"].includes(argv[i])) i++;
    continue;
  }
  positional.push(argv[i]);
}
const BASE = positional[0] || "http://localhost:5000";
const OUT = positional[1] || "ui-audit.json";
const FILTER = positional[2] || "";
const WIDTHS = flagValue("--widths", "390,768,1440").split(",").map(Number);
const CONCURRENCY = Number(flagValue("--concurrency", "3"));
const SHOTS = flagValue("--shots", "");
const THEMES = ["light", "dark"];
const BASELINE_FILE = path.join(__dirname, "ui-baseline.json");
const FIXTURE_DIR = path.join(__dirname, "ui-audit-fixtures");

function learningRoutes() {
  const src = fs.readFileSync(path.join(__dirname, "..", "client", "src", "components", "Navigation.tsx"), "utf8");
  const start = src.indexOf("const agenticNavGroups");
  const end = src.indexOf("export const LEARNING_ROUTES");
  if (start < 0 || end < 0) throw new Error("Could not find the learning nav groups in Navigation.tsx");
  const part = src.slice(start, end);
  return [...new Set([...part.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]))].filter((r) => r.includes(FILTER));
}

/* Runs in the page. Returns a list of issues. Thresholds are tuned against the pages Sam reported. */
function audit() {
  const issues = [];
  const seen = new Set();
  const perType = {};
  const skip = (el) => el.closest("[data-testid='page-review-bar'], nav, aside, header, footer, [role='dialog'], .sr-only, [aria-hidden='true'], [data-audit-ignore]");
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
      if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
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
    perType[type] = perType[type] || 0;
    if (seen.has(key) || perType[type] >= 80) return;
    perType[type]++;
    seen.add(key);
    issues.push({ type, text: label(el), tag: el.tagName.toLowerCase(), cls: (el.className && el.className.baseVal === undefined ? el.className : "").toString().slice(0, 160), ...extra });
  };
  const contentBox = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return { left: r.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), right: r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth), top: r.top, bottom: r.bottom };
  };
  const boxed = (el) => {
    const cs = getComputedStyle(el);
    return (parseFloat(cs.borderTopWidth) > 0 || (parseRGB(cs.backgroundColor) || { a: 0 }).a > 0) && parseFloat(cs.borderTopLeftRadius) > 0;
  };

  const root = document.querySelector("main") || document.querySelector("#root") || document.body;
  const all = Array.from(root.querySelectorAll("*")).filter((el) => !skip(el));
  const textEls = all.filter((el) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) && visible(el));

  // 1. Overflow: text box extends beyond its nearest bordered or filled rounded box.
  for (const el of textEls) {
    const r = el.getBoundingClientRect();
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX === "visible" && getComputedStyle(el).whiteSpace.includes("nowrap")) {
      add("overflow", el, { why: "nowrap text wider than its box" });
      continue;
    }
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (/(auto|scroll|hidden)/.test(getComputedStyle(p).overflowX)) break; // inside a scroll area: swipeable, not spilled
      if (!boxed(p)) continue;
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

  // Icons and step-number badges, each with the label that follows it.
  const markers = [];
  for (const svg of Array.from(root.querySelectorAll("svg")).filter((s) => !skip(s) && visible(s))) {
    let icon = svg;
    const tile = svg.parentElement;
    if (tile && tile.children.length === 1 && !(tile.textContent || "").trim()) {
      const tr = tile.getBoundingClientRect();
      if (tr.width <= 72 && tr.height <= 72) icon = tile;
    }
    markers.push({ el: icon, kind: "icon" });
  }
  for (const el of all) {
    if (el.children.length > 0 || !visible(el)) continue;
    if (!/^\d{1,2}$/.test((el.textContent || "").trim())) continue;
    let badge = el;
    for (let n = el; n && n !== root; n = n.parentElement) {
      const r = n.getBoundingClientRect();
      if (r.width > 64 || r.height > 64) break;
      if (boxed(n) || parseFloat(getComputedStyle(n).borderTopLeftRadius) >= r.width / 2 - 1) { badge = n; break; }
    }
    const br = badge.getBoundingClientRect();
    if (badge !== el && br.width <= 64 && br.height <= 64) markers.push({ el: badge, kind: "number" });
  }
  const followingLabel = (icon) => {
    const sib = icon.nextElementSibling;
    if (!sib || !(sib.textContent || "").trim() || !visible(sib)) return null;
    return sib;
  };
  const firstTextRect = (el) => {
    if (Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim())) return el.getBoundingClientRect();
    for (const c of el.children) {
      if (!visible(c) || !(c.textContent || "").trim()) continue;
      return firstTextRect(c);
    }
    return el.getBoundingClientRect();
  };

  // 3a. Icon directly above its label (existing check).
  // 3c. label-diagonal: the label's first line starts below the marker's middle AND to its right, so the
  //     title reads as detached from its icon or number (often a prose heading margin in a flex row).
  // 3d. label-below-number: label stacked directly under a step-number badge.
  for (const { el: icon, kind } of markers) {
    const sib = followingLabel(icon);
    if (!sib) continue;
    // A freshness badge after a heading's text node is not the icon's label; wrapping below is intended.
    if (sib.matches("[data-testid='badge-new']")) continue;
    const ir = icon.getBoundingClientRect(), sr = sib.getBoundingClientRect();
    if (ir.height > 80) continue;
    const ft = firstTextRect(sib);
    const overlapX = sr.left < ir.right && sr.right > ir.left;
    if (ft.top >= ir.top + ir.height / 2 + 2 && ft.left > ir.left + 6 && sr.height < 400) {
      add("label-diagonal", sib, { why: `label starts ${Math.round(ft.top - ir.top)} px below the top of its ${kind}, to its right`, marker: kind });
      continue;
    }
    if (sr.height > 160 || sr.top < ir.bottom - 2) continue;
    if (kind === "number" && overlapX) add("label-below-number", sib, { why: "title sits under its step number instead of beside it" });
    else if (kind === "icon" && overlapX && sr.height < 120) add("icon-stacked", sib, { why: "label sits under its icon instead of beside it" });
  }

  // 3b. Icon on its own line above the text it labels (existing check).
  for (const svg of Array.from(root.querySelectorAll("svg")).filter((s) => !skip(s) && visible(s))) {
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

  // 4. off-center: a wide block sitting visibly off its container's center with nothing filling the gap.
  // 4a. Content laid out under a fixed left menu: centered on the full window, so it looks skewed left.
  const fixedLeft = Array.from(document.querySelectorAll("body *")).find((e) => {
    const cs = getComputedStyle(e);
    if (cs.position !== "fixed" || !visible(e)) return false;
    const r = e.getBoundingClientRect();
    return r.left <= 1 && r.width >= 120 && r.width < 420 && r.height > window.innerHeight * 0.6;
  });
  if (fixedLeft) {
    const edge = fixedLeft.getBoundingClientRect().right;
    for (const el of textEls) {
      const r = el.getBoundingClientRect();
      if (r.left < edge - 4 && r.right > edge + 40 && getComputedStyle(el).position !== "fixed" && !fixedLeft.contains(el)) {
        add("off-center", el, { why: `centered on the full window; ${Math.round(edge - r.left)} px of its box is under the fixed left menu` });
        break;
      }
    }
  }
  for (const el of all) {
    if (!visible(el) || el.tagName === "svg") continue;
    const cs = getComputedStyle(el);
    if (!/^(block|grid|flex)$/.test(cs.display) || cs.position === "absolute" || cs.position === "fixed") continue;
    const p = el.parentElement;
    if (!p || p === document.body) continue;
    const pcs = getComputedStyle(p);
    if (pcs.display.includes("flex") && pcs.flexDirection.startsWith("row")) continue;
    if (pcs.display.includes("grid") && pcs.gridTemplateColumns.split(" ").length > 1) continue;
    const r = el.getBoundingClientRect();
    const pb = contentBox(p);
    const pw = pb.right - pb.left;
    if (r.width < 320 || r.width < pw * 0.5 || r.width > pw - 24) continue;
    const gapL = r.left - pb.left, gapR = pb.right - r.right;
    if (gapL < -2 || gapR < -2) continue;
    const offset = (gapL - gapR) / 2;
    if (Math.abs(offset) <= 48 || Math.abs(offset) <= pw * 0.04) continue;
    const gapSide = gapL > gapR ? [pb.left, r.left] : [r.right, pb.right];
    const filled = Array.from(p.children).some((s) => {
      if (s === el || !visible(s)) return false;
      const sr = s.getBoundingClientRect();
      return sr.bottom > r.top && sr.top < r.bottom && sr.right > gapSide[0] + 4 && sr.left < gapSide[1] - 4;
    });
    if (filled) continue;
    add("off-center", el, { why: `block is ${Math.round(Math.abs(offset))} px ${offset < 0 ? "left" : "right"} of its container's center`, offset: Math.round(offset) });
  }

  // 5. stranded-card and 6. cramped-columns: inspect rows of multi-column grids and flex rows.
  const rowsOf = (container) => {
    const kids = Array.from(container.children).filter((k) => visible(k) && !skip(k));
    const rows = [];
    for (const k of kids) {
      const r = k.getBoundingClientRect();
      const row = rows.find((x) => Math.abs(x.top - r.top) < 6);
      if (row) row.items.push({ k, r }); else rows.push({ top: r.top, items: [{ k, r }] });
    }
    return rows;
  };
  for (const c of all) {
    if (!visible(c)) continue;
    const cs = getComputedStyle(c);
    const cols = cs.display.includes("grid") ? cs.gridTemplateColumns.split(" ").filter(Boolean).length : 0;
    const flexRow = cs.display.includes("flex") && cs.flexDirection.startsWith("row");
    if (cols < 2 && !flexRow) continue;
    const cb = contentBox(c);
    const cw = cb.right - cb.left;
    if (cw < 300) continue;
    const rows = rowsOf(c);
    for (const row of rows) {
      if (row.items.length === 1 && rows.length === 1 && cols >= 2) {
        const { k, r } = row.items[0];
        if (r.width < cw * 0.5 && r.height > r.width * 1.8 && r.height > 300) add("stranded-card", k, { why: `one narrow card (${Math.round(r.width)} px of ${Math.round(cw)} px) stranded in its row` });
      }
      if (row.items.length >= 4) {
        const texts = row.items.map(({ k }) => (k.innerText || "").replace(/\s+/g, " ").trim().length);
        const narrow = row.items.every(({ r }) => r.width < 260);
        const avg = texts.reduce((a, b) => a + b, 0) / texts.length;
        if (narrow && avg > 60) add("cramped-columns", c, { why: `${row.items.length} narrow columns averaging ${Math.round(avg)} characters each` });
      }
    }
  }

  // 7. missing-section-nav: long pages need an in-page section navigator (gated only once enabled).
  // 8. page-anatomy (Phase 6): every page on the shared layout opens and closes the same way.
  if (document.querySelector("[data-testid='page-content'], [data-layout]")) {
    const h1s = [...document.querySelectorAll("h1")].filter((h) => h.getClientRects().length > 0);
    const missing = [];
    if (!document.querySelector("[data-testid='breadcrumbs']")) missing.push("breadcrumbs");
    if (h1s.length !== 1) missing.push(`${h1s.length} page titles (h1)`);
    if (!document.querySelector("[data-testid='page-footer-nav']")) missing.push("previous/next links");
    if (missing.length) issues.push({ type: "page-anatomy", text: "missing or wrong: " + missing.join(", ") });
  }

  // 10. topbar-clipped (Phase 5): every visible control in the top bar sits inside the window.
  // The bar clips its overflow, so page-overflow cannot see a login or menu button pushed off screen.
  {
    const bar = document.querySelector("[data-testid='navigation']");
    if (bar) {
      const W = document.documentElement.clientWidth;
      for (const el of bar.querySelectorAll("a, button")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || getComputedStyle(el).visibility === "hidden") continue;
        if (r.right > W + 1 || r.left < -1) issues.push({ type: "topbar-clipped", text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40), why: `top-bar control spans ${Math.round(r.left)} to ${Math.round(r.right)} px in a ${W} px window` });
      }
    }
  }

  // 9. type-scale (Phase 6): shared-layout pages use one title size and one card radius.
  // Title: text-4xl below 768 px, text-5xl from 768 px (ContentPage). Cards: rounded-xl (12 px).
  if (document.querySelector("[data-layout]")) {
    const want = window.innerWidth >= 768 ? 48 : 36;
    const h1 = [...document.querySelectorAll("h1")].find((h) => h.getClientRects().length > 0);
    if (h1) {
      const got = parseFloat(getComputedStyle(h1).fontSize);
      if (Math.abs(got - want) > 0.5) issues.push({ type: "type-scale", text: (h1.textContent || "").trim().slice(0, 60), why: `page title is ${got}px, the shared scale is ${want}px` });
    }
    const odd = [...document.querySelectorAll(".shadcn-card")].filter((c) => c.getClientRects().length > 0 && getComputedStyle(c).borderTopLeftRadius !== "12px");
    for (const c of odd.slice(0, 5)) issues.push({ type: "type-scale", text: (c.textContent || "").trim().slice(0, 60), why: `card radius ${getComputedStyle(c).borderTopLeftRadius}, the shared radius is 12px` });
  }

  // Reviewed exemptions (Phase 4, 2026-12-07). Tabbed pages are exempt: the tab bar is their navigation.
  const NAV_EXEMPT = {
    "/genai": "hub: section landing page of chapter cards",
    "/executive": "hub: section landing page of book cards",
    "/executive/book1": "hub: book overview linking to its chapter pages",
    "/genai/implementation": "short: two natural sections",
    "/genai/applications": "short: two natural sections",
    "/executive/frameworks": "short: two natural sections",
    "/genai/enterprise": "accordion: chapters collapse in place; 2.4 screens at desktop",
  };
  const tabbed = !!document.querySelector("main [role='tablist']");
  if (document.documentElement.scrollHeight > window.innerHeight * 4 && !document.querySelector("[data-section-nav]") && !NAV_EXEMPT[location.pathname] && !tabbed) {
    issues.push({ type: "missing-section-nav", text: `page is ${Math.round(document.documentElement.scrollHeight / window.innerHeight)} screens long with no section navigator` });
  }

  // 8. page-overflow: horizontal scroll at this width.
  if (document.documentElement.scrollWidth > window.innerWidth + 2) {
    issues.push({ type: "page-overflow", text: `page is ${document.documentElement.scrollWidth - window.innerWidth} px wider than the window` });
  }
  return issues;
}

/* Runs in the page: raw markdown symbols left visible in rendered chat answers. */
function chatRawMarkdown() {
  const out = [];
  for (const el of Array.from(document.querySelectorAll("[data-testid='chat-message-assistant']"))) {
    const t = el.innerText || "";
    const hits = [];
    if (/(^|\n)\s{0,3}#{1,6}\s+\S/.test(t)) hits.push("heading #");
    if (/\*\*[^*\n]+\*\*/.test(t)) hits.push("bold **");
    if (/(^|\n)\s*[-*]\s+\S/.test(t)) hits.push("list -");
    if (/(^|\n)\s*\|.+\|\s*(\n|$)/.test(t)) hits.push("table |");
    if (hits.length) out.push({ type: "chat-raw-markdown", text: t.trim().slice(0, 80).replace(/\s+/g, " "), why: "raw markdown visible: " + hits.join(", ") });
  }
  return out;
}

const SAMPLE_MARKDOWN = "# GenAI vs. Machine Learning\n\n**Generative AI is a subset of Machine Learning.**\n\n## Machine Learning\n- **Classification:** spam or not\n- **Regression:** house price\n\n| Aspect | ML | GenAI |\n|---|---|---|\n| Output | Prediction | New content |";

async function chatCheck(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem("app_theme", "light"));
  const page = await ctx.newPage();
  await page.route("**/api/academy-chat", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ answer: SAMPLE_MARKDOWN, citations: [], hasContent: true }) }),
  );
  try {
    await page.goto(BASE + "/genai", { waitUntil: "networkidle", timeout: 120000 });
    await page.getByTestId("button-ai-floating").click();
    await page.getByText("Quick Chat", { exact: true }).click();
    const input = page.getByPlaceholder("Ask Sage anything...");
    await input.waitFor({ timeout: 10000 });
    await input.fill("Explain the difference between GenAI and ML");
    await input.press("Enter");
    await page.getByTestId("chat-message-assistant").first().waitFor({ timeout: 15000 });
    const issues = await page.evaluate(chatRawMarkdown);
    return { route: "chat-sidebar", theme: "light", width: 1440, issues };
  } catch (e) {
    return { route: "chat-sidebar", theme: "light", width: 1440, error: String(e.message || e).slice(0, 200) };
  } finally {
    await ctx.close();
  }
}

/* Each new check must fire on its broken fixture and stay silent on the fixed twin. */
async function selfTest() {
  const files = fs.readdirSync(FIXTURE_DIR).filter((f) => f.endsWith(".broken.html"));
  if (!files.length) throw new Error("No fixtures found in " + FIXTURE_DIR);
  const browser = await chromium.launch();
  let failed = 0;
  for (const f of files) {
    const check = f.replace(".broken.html", "");
    for (const variant of ["broken", "fixed"]) {
      const file = path.join(FIXTURE_DIR, `${check}.${variant}.html`);
      if (!fs.existsSync(file)) { console.log(`FAIL ${check}: missing ${variant} fixture`); failed++; continue; }
      const width = Number((fs.readFileSync(file, "utf8").match(/data-width="(\d+)"/) || [])[1] || 1440);
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.setContent(fs.readFileSync(file, "utf8"));
      const issues = check === "chat-raw-markdown" ? await page.evaluate(chatRawMarkdown) : await page.evaluate(audit);
      const hits = issues.filter((i) => i.type === check).length;
      const ok = variant === "broken" ? hits > 0 : hits === 0;
      if (!ok) failed++;
      console.log(`${ok ? "ok  " : "FAIL"} ${check.padEnd(20)} ${variant.padEnd(6)} ${hits} issue(s)`);
      await page.close();
    }
  }
  await browser.close();
  console.log(failed ? `Self-test FAILED: ${failed} mismatch(es)` : `Self-test passed: ${files.length} checks proven on broken and fixed fixtures`);
  return failed === 0;
}

async function auditAll() {
  const routes = learningRoutes();
  const browser = await chromium.launch();
  const results = [];
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme });
      await ctx.addInitScript((t) => localStorage.setItem("app_theme", t), theme);
      // Color transitions made a theme swap still mid-animation at measure time; freeze them.
      await ctx.addInitScript(() => {
        const freeze = () => { const st = document.createElement("style"); st.textContent = "*,*::before,*::after{transition:none!important;animation-duration:0s!important}"; document.head.appendChild(st); };
        if (document.head) freeze(); else document.addEventListener("DOMContentLoaded", freeze);
      });
      const queue = [...routes];
      const worker = async () => {
        const page = await ctx.newPage();
        while (queue.length) {
          const route = queue.shift();
          try {
            await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 120000 });
            await page.waitForFunction((t) => document.documentElement.classList.contains(t), theme, { timeout: 15000 });
            await page.waitForTimeout(400);
            const issues = await page.evaluate(audit);
            if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${route.replace(/\//g, "_").replace(/^_/, "")}-${width}-${theme}.png`), fullPage: true });
            results.push({ route, theme, width, issues });
          } catch (e) {
            results.push({ route, theme, width, error: String(e.message || e).slice(0, 200) });
          }
        }
        await page.close();
      };
      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
      await ctx.close();
      process.stdout.write(`audited ${routes.length} routes at ${width}px ${theme}\n`);
    }
  }
  if (!flag("--no-chat") && !FILTER) results.push(await chatCheck(browser));
  await browser.close();
  return { routes, results };
}

function summarize(routes, results) {
  const counts = {};
  for (const r of results) for (const i of r.issues || []) counts[i.type] = (counts[i.type] || 0) + 1;
  const errors = results.filter((r) => r.error);
  return { routes: routes.length, widths: WIDTHS, themes: THEMES, audits: results.filter((r) => r.route !== "chat-sidebar").length, errors: errors.length, counts };
}

(async () => {
  if (flag("--self-test")) {
    process.exit((await selfTest()) ? 0 : 1);
  }
  const { routes, results } = await auditAll();
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
  const summary = summarize(routes, results);
  console.log(`Audited ${summary.routes} routes x ${WIDTHS.length} widths x ${THEMES.length} themes = ${summary.audits} page audits; ${summary.errors} errors -> ${OUT}`);
  console.log("Issues by check:", JSON.stringify(summary.counts));
  for (const r of results.filter((x) => x.error)) console.log(`  ERROR ${r.route} ${r.width} ${r.theme}: ${r.error}`);

  if (flag("--gate")) {
    const base = JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8"));
    const problems = [];
    if (summary.routes < base.routes) problems.push(`audited ${summary.routes} routes, baseline requires ${base.routes}`);
    if (summary.errors) problems.push(`${summary.errors} page(s) failed to load`);
    const checks = new Set([...Object.keys(base.counts), ...Object.keys(summary.counts)]);
    for (const c of checks) {
      if ((base.disabled || []).includes(c)) continue;
      const now = summary.counts[c] || 0, was = base.counts[c] || 0;
      if (now > was) problems.push(`${c}: ${now} (baseline ${was})`);
      else if (now < was) console.log(`  improved ${c}: ${now} (baseline ${was}); run --update-baseline to lock it in`);
    }
    if (problems.length) { console.log("UI GATE FAILED:\n  " + problems.join("\n  ")); process.exit(1); }
    console.log("UI gate passed.");
  }

  // Runs after the gate, so "--gate --update-baseline" only ratchets when the gate passed.
  if (flag("--update-baseline")) {
    if (FILTER) { console.log("Refusing to write a baseline from a filtered run."); process.exit(1); }
    if (summary.errors) { console.log("Refusing to write a baseline from a run with errors."); process.exit(1); }
    const prev = fs.existsSync(BASELINE_FILE) ? JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8")) : {};
    const baseline = { routes: summary.routes, widths: WIDTHS, themes: THEMES, disabled: prev.disabled || ["missing-section-nav"], counts: summary.counts, updated: new Date().toISOString().slice(0, 10) };
    fs.writeFileSync(BASELINE_FILE, JSON.stringify(baseline, null, 2) + "\n");
    console.log("Baseline written:", BASELINE_FILE);
  }
})();
