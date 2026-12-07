/**
 * Superseded AI model and product names, for the stale-content check.
 *
 * Source: docs/investigations/industry-update-2026-12.md, section 7.6
 * (as_of 2026-12-06). Patterns are case-insensitive. A course that presents
 * any of these names as current is stale; historical mentions are fine when
 * the text says so (see STALE_OK_MARKERS).
 *
 * Tuning versus the dossier list: the short OpenAI tokens (o1, o3, o4-mini)
 * and Sora require AI context, because the bare tokens false-positive in
 * ordinary text (CSS classes, variable names, "Big O" notation, and so on).
 * AutoGen is matched case-sensitively so lowercase code identifiers pass.
 * Two patterns at the end of the list are additions beyond 7.6 (see there).
 */

export type StaleStatus =
  | "retired"
  | "deprecated"
  | "superseded"
  | "superseded_or_retired"
  | "retired_or_deprecated"
  | "removed_on_current_models"
  | "renamed"
  | "deprecated_shutdown_2026-12-11"
  | "shut_down"
  | "shut_down_or_superseded"
  | "deprecated_routes_2026-12-15"
  | "end_of_life"
  | "archived"
  | "maintenance";

export interface StaleModelPattern {
  /** Case-insensitive, word-bounded regular expression. Not global; safe to reuse with .test(). */
  pattern: RegExp;
  /** The current equivalent to suggest, per the dossier. */
  replacement: string;
  status: StaleStatus;
}

const p = (source: string, replacement: string, status: StaleStatus, flags = "i"): StaleModelPattern => ({
  pattern: new RegExp(source, flags),
  replacement,
  status,
});

/** Short OpenAI reasoning-model ids: o1, o1-mini, o1-pro, o1-preview, o3, o3-mini, o3-pro, o3-deep-research. */
const O_SERIES = String.raw`o(?:1|3)(?:-mini|-pro|-preview|-deep-research)?`;

export const STALE_MODEL_PATTERNS: readonly StaleModelPattern[] = [
  p(String.raw`\bClaude[- ]?(1|2|2\.1|Instant)\b`, "Claude Haiku 5.5 / Claude Opus 5.5", "retired"),
  p(String.raw`\bClaude[- ]?3(\.0)?[- ](Opus|Sonnet|Haiku)\b|\bClaude (Opus|Sonnet|Haiku) 3\b`, "Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5", "retired"),
  p(String.raw`\bClaude[- ]?3\.5[- ]Sonnet\b|\bClaude Sonnet 3\.5\b`, "Claude Sonnet 5.5", "retired"),
  p(String.raw`\bClaude[- ]?3\.5[- ]Haiku\b|\bClaude Haiku 3\.5\b`, "Claude Haiku 5.5", "retired"),
  p(String.raw`\bClaude[- ]?3\.7[- ]Sonnet\b|\bClaude Sonnet 3\.7\b`, "Claude Sonnet 5.5", "retired"),
  p(String.raw`\bClaude (Sonnet|Opus) 4(?![.\d])\b|\bClaude[- ](Sonnet|Opus)[- ]4\b(?!\.)`, "Claude Sonnet 5.5 / Claude Opus 5.5", "retired"),
  p(String.raw`\bClaude Opus 4\.1\b`, "Claude Opus 5.5", "retired"),
  p(String.raw`\bClaude Sonnet 4\.5\b`, "Claude Sonnet 5.5", "retired"),
  p(String.raw`\bClaude Opus 4\.5\b`, "Claude Opus 5.5", "deprecated"),
  p(String.raw`\bClaude Haiku 4\.5\b`, "Claude Haiku 5.5", "superseded"),
  p(String.raw`\bClaude Opus 4\.(6|7|8)\b`, "Claude Opus 5.5", "superseded"),
  p(String.raw`\bClaude Sonnet (4\.6|5)(?![.\d])`, "Claude Sonnet 5.5", "superseded"),
  p(String.raw`\bClaude Opus 5(?![.\d])`, "Claude Opus 5.5", "superseded"),
  p(String.raw`\bClaude Fable 5(\.1)?(?![.\d])`, "Claude Fable 5.2", "superseded"),
  p(String.raw`\bClaude Mythos (Preview|5(\.1)?(?![.\d]))`, "Claude Mythos 5.2", "superseded"),
  p(String.raw`\bbudget_tokens\b|\bextended thinking\b`, "adaptive thinking + effort", "removed_on_current_models"),
  p(String.raw`\bClaude Code SDK\b`, "Claude Agent SDK", "renamed"),
  p(String.raw`\bGPT-3\.5\b|\bGPT-4(?![.\dop])\b|\bGPT-4 Turbo\b`, "GPT-6.2 Sol", "superseded"),
  p(String.raw`\bGPT-4o\b(?![- ]mini)|\bchatgpt-4o-latest\b`, "GPT-6.2 Sol", "retired"),
  p(String.raw`\bGPT-4o[- ]mini\b`, "GPT-6 Luna", "superseded"),
  p(String.raw`\bGPT-4\.5\b`, "GPT-6.2 Astra", "superseded"),
  p(String.raw`\bGPT-4\.1\b`, "GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna", "superseded_or_retired"),
  // Tuned: hyphenated forms (o1-mini, o3-pro, o4-mini) are distinctive on their own;
  // bare o1/o3 only match next to OpenAI/ChatGPT/model wording or as a quoted id.
  p(
    [
      String.raw`\bo(?:1|3)-(?:mini|pro|preview|deep-research)\b`,
      String.raw`\bo4-mini\b`,
      String.raw`\b(?:OpenAI(?:'s)?|ChatGPT|GPT)[^.\n<]{0,30}?\b${O_SERIES}\b`,
      String.raw`\b${O_SERIES}\b(?:,? (?:and|or|\/) ${O_SERIES}\b)?[^.\n<]{0,12}?\b(?:models?|reasoning|series|family)\b`,
      String.raw`["'\`]${O_SERIES}["'\`]`,
      String.raw`\bo-series\b`,
    ].join("|"),
    "GPT-6.2 Sol (effort) / GPT-6.1 Terra",
    "retired_or_deprecated",
  ),
  p(String.raw`\bGPT-5(?![.\d])(\s?(mini|nano|pro))?\b`, "GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna", "deprecated_shutdown_2026-12-11"),
  p(String.raw`\bGPT-5\.[1-6]\b`, "GPT-6.2 Astra / GPT-6.2 Sol", "superseded_or_retired"),
  p(String.raw`\bGPT-5(\.\d)?-Codex\b|\bcodex-mini-latest\b`, "GPT-6.2 Sol in Codex", "retired"),
  p(String.raw`\bGPT-6(\.1)? (Astra|Sol)\b`, "GPT-6.2 Astra / GPT-6.2 Sol", "superseded"),
  p(String.raw`\bDALL[- ]?E( ?[23])?\b`, "GPT-Image-2.6", "retired"),
  // Tuned: "Sora" alone is a common given name; require OpenAI context, a version, or video wording.
  p(
    String.raw`\b(?:OpenAI(?:'s)?)\s+Sora\b|\bSora\s?2\b|\bSora( 2)? Pro\b|\bSora\b[^.\n<]{0,30}?\bvideo|\bvideo[^.\n<]{0,30}?\bSora\b|\bSora\s*\(|["'\`]sora[-\w]*["'\`]`,
    "none from OpenAI (Gemini Omni Flash is a competitor)",
    "retired",
  ),
  p(String.raw`\bAssistants API\b`, "Responses API + Conversations API", "retired"),
  p(String.raw`\bgpt-4o(-mini)?-realtime-preview\b`, "GPT-Realtime-2.1 / GPT-Realtime-2.1 mini", "retired"),
  p(String.raw`\bBard\b|\bPaLM ?2\b|\bGemini (1\.0|1\.5)\b`, "Gemini 4", "retired"),
  p(String.raw`\bGemini 2\.0\b`, "Gemini 3.8 Flash / Gemini 4 Hydrogen", "shut_down"),
  p(String.raw`\bGemini 2\.5 (Pro|Flash)(?!-Lite)\b`, "Gemini 4 Neon / Gemini 4 Hydrogen", "deprecated"),
  p(String.raw`\bGemini 3(\.1)? Pro\b`, "Gemini 4 Carbon", "shut_down_or_superseded"),
  p(String.raw`\bGemini 4 Argon\b`, "Gemini 4 Carbon", "deprecated_routes_2026-12-15"),
  p(String.raw`\bImagen ?4\b`, "Nano Banana 2.1", "shut_down"),
  p(String.raw`\bGemma ?3\b`, "Gemma 4", "superseded"),
  p(String.raw`\bVertex AI Agent Engine\b`, "Agent Runtime (Gemini Enterprise Agent Platform)", "renamed"),
  p(String.raw`\bLlama ?(2|3|3\.1|3\.2|3\.3|4)\b`, "Muse Spark Open / Muse Wonder", "superseded"),
  p(String.raw`\bGrok[- ]?(2|3)\b|\bgrok-4-0709\b|\bGrok 4(\.1)? Fast\b|\bgrok-code-fast-1\b`, "grok-4.7", "retired"),
  p(String.raw`\bMistral Large ?(2|3)\b`, "Mistral Large 4", "superseded"),
  p(String.raw`\bMistral Medium 3(\.5)?\b`, "Mistral Large 4 / Mistral Small 4", "deprecated"),
  p(String.raw`\bNova (Premier|Canvas|Reel|Omni)\b`, "Amazon Ergo or partner models on Bedrock", "end_of_life"),
  // Tuned: case-sensitive product name (plus Python import/install forms), so lowercase
  // identifiers such as a table column key `autogen:` or `row.autogen` do not match.
  p(String.raw`\bAutoGen\b|\b(?:import|from|install)\s+autogen\b`, "Microsoft Agent Framework", "archived", ""),
  p(String.raw`\bSemantic Kernel\b`, "Microsoft Agent Framework", "maintenance"),
  p(String.raw`\bAzure AI (Foundry|Studio)\b`, "Microsoft Foundry", "renamed"),
  p(String.raw`\bDeepSeek[- ](V3(\.\d)?|R1)\b`, "DeepSeek V4-Pro / V4.1-Flash", "superseded"),
  p(String.raw`\bQwen ?(2\.5|3)(?![.\d])(-Max)?\b`, "Qwen4-Max / Qwen4-35B-A3B", "superseded"),
  p(String.raw`\bKimi K(2|3)(?![.\d])\b`, "Kimi K3.1 Pro", "superseded"),
  p(String.raw`\bAgentExecutor\b`, "LangGraph", "deprecated"),
  p(String.raw`\b(MCP|Model Context Protocol)[^.\n]{0,40}\b2025-(03-26|06-18|11-25)\b`, "MCP 2026-07-28", "superseded"),

  // Additions beyond the 7.6 list, derived from the 7.1 and 7.3 tables, to catch
  // version-first spellings ("Claude 4 Opus", "Claude 4.5 Sonnet", "Claude 3.5")
  // and the bare superseded Gemini 3 flagship family name. Gemini 3.5 Flash-Lite
  // and Gemini 3.8 Flash are current and do not match.
  p(String.raw`\bClaude[- ]?[34](\.\d)?(?![.\d])`, "Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5", "superseded_or_retired"),
  p(String.raw`\bGemini 3(\.1)?(?![.\d])(?! (Pro|Flash))`, "Gemini 4 (Carbon, Neon, Hydrogen)", "superseded"),
];

/**
 * A hit is acceptable when the same line or the line above says the mention is
 * historical, or carries an explicit `stale-ok` comment.
 */
export const STALE_OK_MARKERS = /\b(legacy|retired|deprecated|superseded|historical|renamed)\b|stale-ok/i;

export interface StaleHit {
  line: number;
  text: string;
  match: string;
  replacement: string;
  status: StaleStatus;
}

/** Returns every unmarked stale-name hit in a file's text (1-based line numbers). */
export function findStaleHits(source: string): StaleHit[] {
  const lines = source.split(/\r?\n/);
  const hits: StaleHit[] = [];
  lines.forEach((text, i) => {
    if (STALE_OK_MARKERS.test(text) || (i > 0 && STALE_OK_MARKERS.test(lines[i - 1]))) return;
    for (const entry of STALE_MODEL_PATTERNS) {
      const m = entry.pattern.exec(text);
      if (m) {
        hits.push({ line: i + 1, text: text.trim(), match: m[0], replacement: entry.replacement, status: entry.status });
      }
    }
  });
  return hits;
}
