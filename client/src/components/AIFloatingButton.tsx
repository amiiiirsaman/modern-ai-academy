import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, MessageCircle, Maximize2, X } from "lucide-react";

interface AIFloatingButtonProps {
  onOpenSidebar: () => void;
}

export default function AIFloatingButton({ onOpenSidebar }: AIFloatingButtonProps) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Hide on AI Assistant page since it already has full chat
  if (location === "/assistant") {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Popup Menu */}
      {isOpen && (
        <div className="mb-2 bg-card border border-border rounded-xl shadow-xl p-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex flex-col gap-1 min-w-[180px]">
            <button
              onClick={() => {
                onOpenSidebar();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left"
            >
              <MessageCircle className="w-5 h-5 text-purple-500" />
              <div>
                <div className="text-sm font-medium">Quick Chat</div>
                <div className="text-xs text-muted-foreground">Chat in sidebar</div>
              </div>
            </button>
            <Link href="/assistant">
              <button
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left w-full"
              >
                <Maximize2 className="w-5 h-5 text-blue-500" />
                <div>
                  <div className="text-sm font-medium">Full Assistant</div>
                  <div className="text-xs text-muted-foreground">Open full page</div>
                </div>
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-700 hover:via-blue-700 hover:to-cyan-600 text-white transition-all duration-300 ${isOpen ? 'rotate-0' : 'hover:scale-110'}`}
        size="icon"
        data-testid="button-ai-floating"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Sparkles className="w-6 h-6" />
        )}
      </Button>
      
      {/* Label */}
      {!isOpen && (
        <span className="absolute -left-12 bottom-4 text-xs font-medium text-muted-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Sage AI
        </span>
      )}
    </div>
  );
}
