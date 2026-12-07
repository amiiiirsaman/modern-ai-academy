import { describe, it, expect, beforeAll } from "vitest";
import { collectSections } from "@/components/SectionNav";

// jsdom does no layout; treat every element as visible unless it has the `hidden` attribute.
beforeAll(() => {
  Element.prototype.getClientRects = function () {
    return (this as HTMLElement).closest("[hidden]") ? ([] as any) : ([{}] as any);
  };
});

function root(html: string) {
  const el = document.createElement("div");
  el.innerHTML = html;
  document.body.appendChild(el);
  return el;
}

describe("collectSections", () => {
  it("prefers explicit data-section markers, with label and step", () => {
    const r = root(`
      <h2>Ignored heading</h2>
      <div id="step-1" data-section data-section-label="The decision" data-section-step="1"><h3>x</h3></div>
      <div id="step-2" data-section data-section-label="NFRs" data-section-step="2"></div>`);
    expect(collectSections(r)).toEqual([
      { id: "step-1", label: "The decision", step: "1" },
      { id: "step-2", label: "NFRs", step: "2" },
    ]);
  });

  it("falls back to visible h2 headings and gives them unique ids", () => {
    const r = root(`<h2>Why it matters</h2><h2 id="kept">Kept id</h2><div hidden><h2>Hidden</h2></div><h2>Why it matters</h2>`);
    const s = collectSections(r);
    expect(s.map((x) => x.label)).toEqual(["Why it matters", "Kept id", "Why it matters"]);
    expect(s[1].id).toBe("kept");
    expect(new Set(s.map((x) => x.id)).size).toBe(3);
    expect(s.every((x) => document.getElementById(x.id))).toBe(true);
  });

  it("uses the page's tab bar as its sections when it has no headings", () => {
    const r = root(`
      <div role="tablist"><button role="tab" id="t-plan" aria-selected="true">Plan <span data-testid="badge-new"></span></button>
      <button role="tab" id="t-act">Act</button><button role="tab" id="t-check">Check</button></div>
      <div role="tabpanel"><h3>Panel</h3></div>`);
    expect(collectSections(r)).toEqual([
      { id: "t-plan", label: "Plan", tab: true },
      { id: "t-act", label: "Act", tab: true },
      { id: "t-check", label: "Check", tab: true },
    ]);
  });

  it("ignores a tab bar with fewer than three tabs", () => {
    expect(collectSections(root(`<div role="tablist"><button role="tab" id="a1">A</button><button role="tab" id="b1">B</button></div>`))).toEqual([]);
  });

  it("returns nothing for a page without sections", () => {
    expect(collectSections(root(`<p>Short page</p><h3>Card title</h3>`))).toEqual([]);
  });
});
