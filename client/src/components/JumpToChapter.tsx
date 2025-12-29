import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookOpen } from "lucide-react";

interface Chapter {
  num: number;
  title: string;
  href: string;
}

interface JumpToChapterProps {
  chapters: Chapter[];
  label?: string;
}

export default function JumpToChapter({ chapters, label = "Jump to Chapter..." }: JumpToChapterProps) {
  const [, setLocation] = useLocation();

  const handleChapterSelect = (value: string) => {
    if (value) {
      setLocation(value);
    }
  };

  return (
    <div className="flex items-center gap-3" data-testid="jump-to-chapter">
      <BookOpen className="w-4 h-4 text-muted-foreground" />
      <Select onValueChange={handleChapterSelect}>
        <SelectTrigger className="w-[320px]" data-testid="select-chapter">
          <SelectValue placeholder={label} />
        </SelectTrigger>
        <SelectContent className="max-h-[300px]">
          {chapters.map((chapter) => (
            <SelectItem 
              key={chapter.num} 
              value={chapter.href}
              data-testid={`select-item-chapter-${chapter.num}`}
            >
              <span className="font-mono text-xs text-muted-foreground mr-2">Ch{chapter.num}</span>
              <span className="line-clamp-1">{chapter.title}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
