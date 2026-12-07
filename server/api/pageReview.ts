/**
 * Page review: per-page "mark completed" status and an on-demand agent that
 * checks one page for completeness, recency and sharpness and updates it.
 *
 * - Status (SME verdicts, agent runs) for admins; running or reverting the agent is super admin only.
 * - Per-user "reviewed" and "flagged" marks live in the page_marks table (see pageMarks.ts).
 * - The agent is the local Claude Code CLI (CLAUDE_BIN, or the VS Code extension's
 *   bundled binary). It may read the repo and the web, and may edit ONLY the
 *   page's own source file. Bash and Write are denied.
 * - Every run backs up the file first, so a run can be reverted from the UI.
 * - Status lives in docs/review/page-status.json (reviewable in git);
 *   run logs and backups live in .page-review/ (gitignored).
 */
import { Router, Request, Response } from "express";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";
import { authMiddleware } from "./auth";
import { requireAdmin, requireSuperAdmin } from "../middleware/checkRole";

const router = Router();
router.use(authMiddleware, requireAdmin);

const ROOT = process.cwd();
const STATUS_FILE = path.join(ROOT, "docs", "review", "page-status.json");
const RUN_DIR = path.join(ROOT, ".page-review");
const MAX_CONCURRENT = 2;
const RUN_TIMEOUT_MS = 20 * 60 * 1000;

type AgentRun = {
  jobId: string;
  status: "running" | "done" | "failed" | "reverted";
  startedAt: string;
  finishedAt?: string;
  startedBy?: string;
  summary?: string;
  changed?: boolean;
};
type PageStatus = {
  completed?: boolean;
  completedAt?: string;
  completedBy?: string;
  note?: string;
  lastRun?: AgentRun;
};
type StatusMap = Record<string, PageStatus>;

function readStatus(): StatusMap {
  try {
    return JSON.parse(fs.readFileSync(STATUS_FILE, "utf8"));
  } catch {
    return {};
  }
}
function writeStatus(s: StatusMap) {
  fs.mkdirSync(path.dirname(STATUS_FILE), { recursive: true });
  const sorted = Object.fromEntries(Object.entries(s).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(STATUS_FILE, JSON.stringify(sorted, null, 2) + "\n");
}

/** Map route path -> page source file by parsing App.tsx imports and <Route> lines. */
export function routeFileMap(appSource?: string): Record<string, string> {
  const src = appSource ?? fs.readFileSync(path.join(ROOT, "client", "src", "App.tsx"), "utf8");
  const imports: Record<string, string> = {};
  for (const m of Array.from(src.matchAll(/import\s+(\w+)\s+from\s+["']@\/pages\/([^"']+)["']/g))) {
    imports[m[1]] = `client/src/pages/${m[2]}.tsx`;
  }
  const map: Record<string, string> = {};
  // <Route path="/x" component={X} />
  for (const m of Array.from(src.matchAll(/<Route\s+path="([^"]+)"\s+component=\{(\w+)\}/g))) {
    if (imports[m[2]]) map[m[1]] = imports[m[2]];
  }
  // <Route path="/x"> {() => <ProtectedRoute ...><X /></ProtectedRoute>}
  for (const m of Array.from(src.matchAll(/<Route\s+path="([^"]+)">\s*\{\(\)\s*=>\s*<ProtectedRoute[^>]*>\s*<(\w+)\s*\/>/g))) {
    if (imports[m[2]] && !map[m[1]]) map[m[1]] = imports[m[2]];
  }
  return map;
}

function trackFor(route: string): string {
  if (route.startsWith("/executive")) return "executive AI leadership and technology (use .claude/agents/sme-exec-tech.md)";
  if (route.startsWith("/genai")) return "generative AI (use .claude/agents/sme-genai.md)";
  if (route.includes("cloud") || /^\/services\/(bedrock|agentcore|nova|buy-vs-make|catalog|bi-tools)/.test(route)) return "cloud architecture (use .claude/agents/sme-cloud-architect.md)";
  if (/^\/(agentic|architecture|advanced|implementation|development|operations|services|tools-comparison|applications)/.test(route)) return "agentic AI (use .claude/agents/sme-agentic.md)";
  return "general AI and ML (use .claude/agents/sme-recency-auditor.md)";
}

function agentPrompt(route: string, file: string): string {
  const today = new Date().toISOString().slice(0, 10);
  return [
    `You are the page agent for the AI Academy, run from the admin "check and update" button. Today is ${today}.`,
    `Page: route ${route}, source file ${file}. Track: ${trackFor(route)}.`,
    `Reader: a newly appointed AI leader at a healthcare consulting firm that serves health plans (payers): claims, payment integrity, provider networks, policy, compliance. The page must be complete, current as of today, and sharp: short, decision-useful, no filler.`,
    `Steps:`,
    `1. Read the SME definition named above, docs/investigations/industry-update-2026-12.md, docs/investigations/cloud-services-2026-12.md and docs/investigations/sme-scorecard.md.`,
    `2. Read ${file}. Judge completeness (what an AI leader must know on this topic is missing?), recency (stale model names, services, dates, prices; check shared/staleModels.ts patterns), sharpness, and healthcare relevance where it fits.`,
    `3. If a fact is not in the dossiers and matters, verify it with WebSearch or WebFetch from primary sources. If you cannot verify it, leave it out or label it "to confirm". Never invent numbers.`,
    `4. Edit ONLY ${file}. Keep its structure, imports and component style; it must still compile. Mark sections you add or materially change with <NewBadge /> from "@/components/NewBadge" (add the import if missing). Remove superseded content rather than stacking notes.`,
    `5. Writing rules: US English; no em dashes or en dashes; no double hyphens; no hype words; plain senior consulting voice.`,
    `6. Finish with a short plain-text report, under 150 words: VERDICT (PASS or UPDATED or NEEDS HUMAN), what you changed, and anything left to confirm.`,
  ].join("\n");
}

function findClaudeBin(): string | null {
  if (process.env.CLAUDE_BIN && fs.existsSync(process.env.CLAUDE_BIN)) return process.env.CLAUDE_BIN;
  const extDir = path.join(os.homedir(), ".vscode", "extensions");
  try {
    const dirs = fs.readdirSync(extDir).filter((d) => d.startsWith("anthropic.claude-code")).sort().reverse();
    for (const d of dirs) {
      for (const name of ["claude.exe", "claude"]) {
        const p = path.join(extDir, d, "resources", "native-binary", name);
        if (fs.existsSync(p)) return p;
      }
    }
  } catch {
    /* no extensions dir */
  }
  return null;
}

const running = new Map<string, { route: string; child: ReturnType<typeof spawn> }>();

function routeParam(req: Request): string {
  const r = String(req.query.route ?? req.body?.route ?? "");
  return r.startsWith("/") ? r : "/" + r;
}

// GET /api/page-review/status -> all pages with file, status
router.get("/status", (_req: Request, res: Response) => {
  // In the production image the page sources are not present: fall back to the routes in the status file.
  let map: Record<string, string> = {};
  try { map = routeFileMap(); } catch { /* no client sources (production) */ }
  const status = readStatus();
  const routes = Array.from(new Set([...Object.keys(map), ...Object.keys(status)]));
  const pages = routes.map((route) => ({ route, file: map[route] ?? "", ...(status[route] ?? {}) }));
  res.json({ pages, agentAvailable: !!findClaudeBin(), running: Array.from(running.values()).map((r) => r.route) });
});

// POST /api/page-review/agent { route } -> start the page agent
router.post("/agent", requireSuperAdmin, (req: Request, res: Response) => {
  const route = routeParam(req);
  const file = routeFileMap()[route];
  if (!file) return res.status(404).json({ error: "Unknown page route" });
  if (Array.from(running.values()).some((r) => r.route === route)) return res.status(409).json({ error: "An agent is already working on this page" });
  if (running.size >= MAX_CONCURRENT) return res.status(429).json({ error: `At most ${MAX_CONCURRENT} page agents run at once; try again shortly` });
  const bin = findClaudeBin();
  if (!bin) return res.status(503).json({ error: "Claude Code CLI not found. Set CLAUDE_BIN in .env to the claude executable." });

  const abs = path.join(ROOT, file);
  const jobId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  fs.mkdirSync(RUN_DIR, { recursive: true });
  const backup = path.join(RUN_DIR, `${jobId}.bak`);
  fs.copyFileSync(abs, backup);
  const before = fs.readFileSync(abs, "utf8");
  const logPath = path.join(RUN_DIR, `${jobId}.log`);
  const log = fs.createWriteStream(logPath);

  const args = [
    "-p", agentPrompt(route, file),
    "--output-format", "text",
    "--allowedTools", `Read,Grep,Glob,WebSearch,WebFetch,Edit(${file}),MultiEdit(${file})`,
    "--disallowedTools", "Bash,Write,NotebookEdit",
    "--max-turns", "60",
  ];
  // Claude Code runs the user's write hooks (house style) through Git Bash; point it there.
  const env: NodeJS.ProcessEnv = { ...process.env };
  if (process.platform === "win32" && !env.CLAUDE_CODE_GIT_BASH_PATH) {
    const gitBash = ["C:/Program Files/Git/bin/bash.exe", "D:/Program Files/Git/bin/bash.exe"].find((p) => fs.existsSync(p));
    if (gitBash) env.CLAUDE_CODE_GIT_BASH_PATH = gitBash;
  }
  const child = spawn(bin, args, { cwd: ROOT, env, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
  running.set(jobId, { route, child });

  const run: AgentRun = { jobId, status: "running", startedAt: new Date().toISOString(), startedBy: req.user?.email };
  const status = readStatus();
  status[route] = { ...(status[route] ?? {}), lastRun: run };
  writeStatus(status);

  let out = "";
  child.stdout.on("data", (d) => { out += d; log.write(d); });
  child.stderr.on("data", (d) => log.write(d));
  const timer = setTimeout(() => child.kill(), RUN_TIMEOUT_MS);
  child.on("close", (code) => {
    clearTimeout(timer);
    log.end();
    running.delete(jobId);
    const after = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : before;
    const s = readStatus();
    const changed = after !== before;
    s[route] = {
      ...(s[route] ?? {}),
      // A page the agent changed needs a fresh human sign-off.
      ...(changed ? { completed: false, completedAt: undefined, completedBy: undefined } : {}),
      lastRun: {
        ...run,
        status: code === 0 ? "done" : "failed",
        finishedAt: new Date().toISOString(),
        changed,
        summary: (out.trim() || `Agent exited with code ${code}; see .page-review/${jobId}.log`).slice(-2000),
      },
    };
    writeStatus(s);
  });

  res.status(202).json({ jobId, route, file });
});

// POST /api/page-review/revert { route } -> restore the file from the last run's backup
router.post("/revert", requireSuperAdmin, (req: Request, res: Response) => {
  const route = routeParam(req);
  const file = routeFileMap()[route];
  const s = readStatus();
  const last = s[route]?.lastRun;
  if (!file || !last) return res.status(404).json({ error: "No agent run to revert" });
  if (last.status === "running") return res.status(409).json({ error: "Agent still running" });
  const backup = path.join(RUN_DIR, `${last.jobId}.bak`);
  if (!fs.existsSync(backup)) return res.status(404).json({ error: "Backup not found" });
  fs.copyFileSync(backup, path.join(ROOT, file));
  s[route] = { ...s[route], lastRun: { ...last, status: "reverted" } };
  writeStatus(s);
  res.json({ route, reverted: true });
});

export default router;
