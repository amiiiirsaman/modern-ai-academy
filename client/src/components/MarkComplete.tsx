import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useMarkComplete, useUnmarkComplete, useAllProgress } from "@/hooks/useProgress";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Circle, Loader2 } from "lucide-react";

interface MarkCompleteProps {
  slug: string;
  className?: string;
  variant?: "default" | "compact" | "banner";
}

export default function MarkComplete({ slug, className = "", variant = "default" }: MarkCompleteProps) {
  const { isAuthenticated } = useAuth();
  const { data: progressData } = useAllProgress();
  const markComplete = useMarkComplete();
  const unmarkComplete = useUnmarkComplete();
  const { toast } = useToast();

  if (!isAuthenticated) return null;

  const allProgress = progressData?.progress || [];
  const isCompleted = allProgress.some(
    (p: any) => p.module?.slug === slug && p.completedAt
  );
  const isPending = markComplete.isPending || unmarkComplete.isPending;

  const handleToggle = async () => {
    try {
      if (isCompleted) {
        await unmarkComplete.mutateAsync({ slug });
        toast({ title: "Module unmarked", description: "Progress updated." });
      } else {
        await markComplete.mutateAsync({ slug });
        toast({ title: "Module completed! 🎉", description: "Great work! Keep learning." });
      }
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  if (variant === "banner") {
    return (
      <div className={`rounded-lg border p-4 flex items-center justify-between ${isCompleted ? "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800" : "bg-muted/50 border-border"} ${className}`}>
        <div className="flex items-center gap-3">
          {isCompleted ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5 text-muted-foreground" />
          )}
          <span className={`text-sm font-medium ${isCompleted ? "text-green-700 dark:text-green-400" : "text-foreground"}`}>
            {isCompleted ? "You've completed this module" : "Mark this module as complete when you're done"}
          </span>
        </div>
        <Button
          size="sm"
          variant={isCompleted ? "outline" : "default"}
          onClick={handleToggle}
          disabled={isPending}
          className={isCompleted ? "border-green-300 text-green-700 hover:bg-green-100" : ""}
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : isCompleted ? (
            <>
              <CheckCircle className="w-4 h-4 mr-1" />
              Completed
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 mr-1" />
              Mark Complete
            </>
          )}
        </Button>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <Button
        size="sm"
        variant={isCompleted ? "outline" : "ghost"}
        onClick={handleToggle}
        disabled={isPending}
        className={`${isCompleted ? "text-green-600 border-green-200 hover:bg-green-50" : "text-muted-foreground"} ${className}`}
      >
        {isPending ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : isCompleted ? (
          <CheckCircle className="w-3.5 h-3.5" />
        ) : (
          <Circle className="w-3.5 h-3.5" />
        )}
      </Button>
    );
  }

  // default variant
  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      variant={isCompleted ? "outline" : "default"}
      className={`${isCompleted ? "border-green-300 text-green-700 hover:bg-green-100" : ""} ${className}`}
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : isCompleted ? (
        <>
          <CheckCircle className="w-4 h-4 mr-2" />
          Completed
        </>
      ) : (
        <>
          <Circle className="w-4 h-4 mr-2" />
          Mark Complete
        </>
      )}
    </Button>
  );
}
