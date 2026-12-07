import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { routeFileMap } from "../../server/api/pageReview";

describe("page review route map", () => {
  it("maps plain and protected routes to page files", () => {
    const src = `import Foo from "@/pages/Foo";\nimport Bar from "@/pages/sub/Bar";\n<Route path="/foo" component={Foo} />\n<Route path="/bar">\n  {() => <ProtectedRoute allowedRoles={["x"]}><Bar /></ProtectedRoute>}\n</Route>`;
    expect(routeFileMap(src)).toEqual({ "/foo": "client/src/pages/Foo.tsx", "/bar": "client/src/pages/sub/Bar.tsx" });
  });
  it("every mapped page in App.tsx exists on disk, including the new sections", () => {
    const map = routeFileMap();
    for (const f of Object.values(map)) expect(fs.existsSync(path.join(process.cwd(), f)), f).toBe(true);
    for (const r of ["/executive/tech", "/executive/tech/cloud", "/genai/whats-new", "/agentic/whats-new"]) expect(map[r], r).toBeTruthy();
    expect(Object.keys(map).length).toBeGreaterThan(100);
  });
});
