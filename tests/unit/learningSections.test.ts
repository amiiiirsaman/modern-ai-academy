import { describe, it, expect } from "vitest";
import { LEARNING_ROUTES, LEARNING_SECTIONS } from "@/components/Navigation";
import { buildRows } from "@/pages/PageReviewDashboard";

describe("learning sections and the page review dashboard", () => {
  it("the four sections hold exactly the learning routes", () => {
    const routes = LEARNING_SECTIONS.flatMap((s) => s.pages.map((p) => p.route));
    expect(new Set(routes)).toEqual(new Set(LEARNING_ROUTES));
    expect(routes).toHaveLength(LEARNING_ROUTES.size);
  });

  it("section sizes match the roadmap scope (Agentic 35, GenAI 23, Executive 18, ML 34)", () => {
    const sizes = Object.fromEntries(LEARNING_SECTIONS.map((s) => [s.key, s.pages.length]));
    expect(sizes).toEqual({ agentic: 35, genai: 23, executive: 18, ml: 34 });
    expect(LEARNING_ROUTES.size).toBe(110);
  });

  it("the dashboard lists every learning page, even with no panel status at all", () => {
    const rows = buildRows([], []);
    expect(rows).toHaveLength(LEARNING_ROUTES.size);
    expect(rows.every((r) => !r.sme)).toBe(true);
  });

  it("merges panel status and marks by route and ignores non-learning routes", () => {
    const anyRoute = LEARNING_SECTIONS[3].pages[0].route;
    const rows = buildRows(
      [{ route: anyRoute, file: "x.tsx", sme: { verdict: "PASS" } }, { route: "/admin", file: "a.tsx" }],
      [{ route: anyRoute, reviewed: true }],
    );
    expect(rows).toHaveLength(LEARNING_ROUTES.size);
    const row = rows.find((r) => r.route === anyRoute)!;
    expect(row.sme?.verdict).toBe("PASS");
    expect(row.completed).toBe(true);
    expect(row.section).toBe("ml");
    expect(rows.some((r) => r.route === "/admin")).toBe(false);
  });
});
