import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import ChatMarkdown from "@/components/ChatMarkdown";

const SAMPLE = [
  "# GenAI vs. Machine Learning",
  "",
  "**Machine learning** finds patterns; *generative AI* creates content.",
  "",
  "- Predicts outcomes",
  "- Classifies data",
  "",
  "1. First",
  "2. Second",
  "",
  "| Aspect | ML | GenAI |",
  "|---|---|---|",
  "| Output | A label | New content |",
  "",
  "Use `predict()` or:",
  "",
  "```python",
  "print('hi')",
  "```",
  "",
  "[Docs](https://example.com)",
].join("\n");

describe("ChatMarkdown", () => {
  it("renders headings, emphasis, lists, tables and code without raw symbols", () => {
    const { container } = render(<ChatMarkdown content={SAMPLE} />);
    expect(container.querySelector("h1")?.textContent).toBe("GenAI vs. Machine Learning");
    expect(container.querySelector("strong")?.textContent).toBe("Machine learning");
    expect(container.querySelector("em")?.textContent).toBe("generative AI");
    expect(container.querySelectorAll("ul li")).toHaveLength(2);
    expect(container.querySelectorAll("ol li")).toHaveLength(2);
    expect(container.querySelectorAll("table td")).toHaveLength(3);
    expect(container.querySelector("code")?.textContent).toBe("predict()");
    expect(container.textContent).toContain("print('hi')");
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/(^|\n)#{1,6}\s/);
    expect(text).not.toContain("**");
    expect(text).not.toContain("|---|");
  });

  it("opens links in a new tab safely", () => {
    const { container } = render(<ChatMarkdown content={SAMPLE} />);
    const a = container.querySelector("a")!;
    expect(a.getAttribute("target")).toBe("_blank");
    expect(a.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("never turns HTML in an answer into elements", () => {
    const evil = 'Hi <script>window.__pwned = 1</script> <img src=x onerror="window.__pwned=1"> <b>bold?</b>';
    const { container } = render(<ChatMarkdown content={evil} />);
    expect(container.querySelector("script")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("b")).toBeNull();
    expect((window as any).__pwned).toBeUndefined();
  });
});
