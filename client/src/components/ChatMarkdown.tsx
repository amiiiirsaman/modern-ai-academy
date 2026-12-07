import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "@/components/CodeBlock";
import { cn } from "@/lib/utils";

// Renders an assistant answer written in markdown. react-markdown never inserts raw HTML
// from the text (no rehype-raw), so model output cannot inject markup or scripts.
const components: Components = {
  a: ({ node: _n, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
  table: ({ node: _n, ...props }) => (
    <div className="my-2 overflow-x-auto">
      <table {...props} className="my-0" />
    </div>
  ),
  pre: ({ children }) => <>{children}</>,
  code: ({ node: _n, className, children, ...props }) => {
    const lang = /language-(\w+)/.exec(className || "")?.[1];
    const text = String(children ?? "");
    if (lang || text.includes("\n")) {
      return <CodeBlock code={text.replace(/\n$/, "")} language={lang || "text"} />;
    }
    return <code {...props} className="rounded bg-black/10 px-1 py-0.5 text-[0.85em] dark:bg-white/10">{children}</code>;
  },
};

export default function ChatMarkdown({ content, className }: { content: string; className?: string }) {
  return (
    <div
      data-chat-markdown
      className={cn(
        "prose prose-sm dark:prose-invert max-w-none break-words text-inherit",
        "prose-headings:mt-3 prose-headings:mb-1 prose-headings:font-semibold prose-h1:text-base prose-h2:text-base prose-h3:text-sm prose-h4:text-sm",
        "prose-p:my-1.5 prose-ul:my-1.5 prose-ol:my-1.5 prose-li:my-0.5 prose-hr:my-3",
        "prose-th:px-2 prose-th:py-1 prose-td:px-2 prose-td:py-1 prose-table:text-xs",
        "prose-code:before:content-none prose-code:after:content-none",
        "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
