import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface CategorySectionProps {
  category: string;
  itemCount: number;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export function CategorySection({ category, itemCount, children, defaultExpanded = true }: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="space-y-2">
      <Button
        variant="ghost"
        className="w-full justify-between px-4 py-2 h-auto hover-elevate"
        onClick={() => setIsExpanded(!isExpanded)}
        data-testid={`button-category-${category.toLowerCase()}`}
      >
        <div className="flex items-center gap-2">
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
          <span className="font-medium">{category}</span>
          <span className="text-sm text-muted-foreground">({itemCount})</span>
        </div>
      </Button>
      {isExpanded && (
        <div className="space-y-2 px-2">
          {children}
        </div>
      )}
    </div>
  );
}
