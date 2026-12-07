// @vitest-environment node
/**
 * Stale model-name regression test.
 *
 * Scans every .ts/.tsx file under client/src for superseded AI model and
 * product names (shared/staleModels.ts, sourced from
 * docs/investigations/industry-update-2026-12.md section 7.6). A hit fails
 * unless the same line or the line above marks the mention as historical
 * ("legacy", "retired", "deprecated", "superseded", "historical", "renamed")
 * or carries an explicit `stale-ok` comment.
 */
import { readdirSync, readFileSync, statSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";
import { describe, expect, it } from "vitest";
import { STALE_MODEL_PATTERNS, findStaleHits } from "@shared/staleModels";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const clientSrc = join(repoRoot, "client", "src");

function listSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...listSourceFiles(full));
    else if (/\.tsx?$/.test(entry) && !/\.d\.ts$/.test(entry)) out.push(full);
  }
  return out;
}

const files = listSourceFiles(clientSrc).map((f) => relative(repoRoot, f).split("\\").join("/"));

const hitsIn = (text: string) => findStaleHits(text).map((h) => h.match);

describe("stale model patterns", () => {
  it("covers the dossier list", () => {
    expect(STALE_MODEL_PATTERNS.length).toBeGreaterThanOrEqual(52);
    for (const entry of STALE_MODEL_PATTERNS) {
      expect(entry.pattern.global).toBe(false);
      expect(entry.replacement.length).toBeGreaterThan(0);
    }
  });

  it("flags superseded names presented as current", () => {
    for (const text of [
      "GPT-4 Turbo has 128K tokens",
      "Use Claude 3.5 Sonnet for coding",
      "Our flagship is GPT-5",
      "Call the Assistants API",
      "Enable extended thinking with budget_tokens",
      "OpenAI o1 is the best reasoning model",
      "o3-mini is fast",
      'model: "o1"',
      "Generate video with Sora 2",
      "Claude 4 Opus is the most capable",
      "Gemini 3 is Google's flagship",
      "Built on Semantic Kernel and AutoGen",
    ]) {
      expect(hitsIn(text), text).not.toEqual([]);
    }
  });

  it("respects word boundaries and current names", () => {
    for (const text of [
      "GPT-6 Luna and GPT-6.1 Terra",
      "GPT-6.2 Sol and GPT-6.2 Astra",
      "Gemini 3.8 Flash and Gemini 3.5 Flash-Lite",
      "Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.2",
      "Claude Mythos 5.2",
      "Gemini 4 Carbon",
      "Microsoft Agent Framework",
    ]) {
      expect(hitsIn(text), text).toEqual([]);
    }
  });

  it("does not flag short tokens in non-AI text", () => {
    for (const text of [
      "Big O notation: o1 vs o3 complexity classes",
      'className="o1 grid"',
      "Sora joined the team in March",
      "const row = { autogen: true }; row.autogen",
    ]) {
      expect(hitsIn(text), text).toEqual([]);
    }
  });

  it("allows marked historical mentions on the same line or the line above", () => {
    expect(hitsIn("GPT-4 (2023, now legacy) passed the bar exam")).toEqual([]);
    expect(hitsIn("// historical timeline\nGPT-4 & Claude")).toEqual([]);
    expect(hitsIn('model: "gpt-4", // stale-ok: pinned for a replay test')).toEqual([]);
    expect(hitsIn("Intro line\nGPT-4 & Claude")).toEqual(["GPT-4"]);
  });
});

describe("client/src has no unmarked stale model names", () => {
  it("finds source files to scan", () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it.each(files)("%s", (file) => {
    const hits = findStaleHits(readFileSync(join(repoRoot, file), "utf8"));
    const report = hits.map((h) => `${file}:${h.line} "${h.match}" -> ${h.replacement} (${h.status})`);
    expect(report).toEqual([]);
  });
});
