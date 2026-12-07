import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { LEARNING_SECTIONS } from "@/components/Navigation";
import { cn } from "@/lib/utils";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

/** Ctrl+K / Cmd+K palette that jumps to any learning page by name, plus its trigger button for the top bar. */
export default function QuickSearch({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (route: string) => {
    setOpen(false);
    setLocation(route);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search pages"
        data-testid="button-quick-search"
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        <Search className="h-4 w-4" />
        <span className="hidden lg:inline">Search pages</span>
        <kbd className="pointer-events-none hidden select-none rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium lg:inline">
          {isMac ? "⌘" : "Ctrl"} K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search 110 learning pages..." data-testid="input-quick-search" />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>No page matches. Try a shorter word.</CommandEmpty>
          {LEARNING_SECTIONS.map((section) => (
            <CommandGroup key={section.key} heading={section.label}>
              {section.pages.map((page) => (
                <CommandItem
                  key={page.route}
                  value={`${page.label} ${page.group} ${section.label} ${page.route}`}
                  onSelect={() => go(page.route)}
                  data-testid="quick-search-item"
                >
                  <span className="truncate">{page.label}</span>
                  <span className="ml-auto truncate pl-3 text-xs text-muted-foreground">{page.group.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
