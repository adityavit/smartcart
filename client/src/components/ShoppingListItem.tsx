import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface ShoppingListItemProps {
  id: string;
  name: string;
  category: string;
  checked: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

export function ShoppingListItem({ id, name, category, checked, onToggle, onRemove }: ShoppingListItemProps) {
  return (
    <div
      className="flex items-center gap-3 p-3 border-b last:border-b-0 hover-elevate"
      data-testid={`item-${id}`}
    >
      <Checkbox
        checked={checked}
        onCheckedChange={onToggle}
        data-testid={`checkbox-${id}`}
      />
      <div className="flex-1 min-w-0">
        <p className={`font-medium truncate ${checked ? 'line-through text-muted-foreground' : ''}`}>
          {name}
        </p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
      <Button
        size="icon"
        variant="ghost"
        onClick={onRemove}
        data-testid={`button-remove-${id}`}
      >
        <Trash2 className="h-4 w-4 text-muted-foreground" />
      </Button>
    </div>
  );
}
