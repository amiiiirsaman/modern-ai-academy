import { describe, it, expect } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import { LEARNING_ROUTES, LEARNING_SECTIONS } from "@/components/Navigation";
import { neighbors } from "@/components/PageFooterNav";
import QuickSearch from "@/components/QuickSearch";

describe("previous and next page links", () => {
  it("follow menu order inside each section, with no link past either end", () => {
    for (const s of LEARNING_SECTIONS) {
      const pages = s.pages.filter((p, i, all) => all.findIndex((q) => q.route === p.route) === i);
      expect(neighbors(pages[0].route).prev).toBeUndefined();
      expect(neighbors(pages[pages.length - 1].route).next).toBeUndefined();
      for (let i = 1; i < pages.length; i++) {
        expect(neighbors(pages[i].route).prev?.route).toBe(pages[i - 1].route);
        expect(neighbors(pages[i - 1].route).next?.route).toBe(pages[i].route);
      }
    }
  });

  it("give every learning page at least one neighbor and nothing off the learning routes", () => {
    for (const r of LEARNING_ROUTES) {
      const n = neighbors(r);
      expect(Boolean(n.prev || n.next)).toBe(true);
    }
    expect(neighbors("/admin")).toEqual({});
  });
});

describe("quick search", () => {
  // jsdom lacks the layout APIs cmdk calls.
  (globalThis as any).ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };
  Element.prototype.scrollIntoView ??= function () {};

  it("opens with Ctrl+K and lists all 110 learning pages", async () => {
    render(<QuickSearch />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const items = await screen.findAllByTestId("quick-search-item");
    expect(items).toHaveLength(LEARNING_ROUTES.size);
  });
});

describe("breadcrumb group labels", () => {
  it("title-case upper-case menu groups but keep acronyms and mixed-case titles", async () => {
    const { titleCase } = await import("@/components/Breadcrumbs");
    expect(titleCase("GENAI PRODUCTION & ENTERPRISE")).toBe("GenAI Production & Enterprise");
    expect(titleCase("RAG & RETRIEVAL SYSTEMS")).toBe("RAG & Retrieval Systems");
    expect(titleCase("HANDS-ON TOOLS")).toBe("Hands-on Tools");
    expect(titleCase("Operational Security & Agent Safety")).toBe("Operational Security & Agent Safety");
  });
});
