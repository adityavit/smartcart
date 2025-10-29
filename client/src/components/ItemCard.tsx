import { MoreVertical, Plus, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ItemCardProps {
  name: string;
  category: string;
  frequency?: string;
  lastPurchased?: string;
  inList?: boolean;
  onAddToList?: () => void;
  onRemoveFromList?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ItemCard({
  name,
  category,
  frequency,
  lastPurchased,
  inList,
  onAddToList,
  onRemoveFromList,
  onEdit,
  onDelete,
}: ItemCardProps) {
  return (
    <Card className="p-4 hover-elevate" data-testid={`card-item-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium truncate">{name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
            {frequency && (
              <Badge variant="outline" className="text-xs">
                {frequency}
              </Badge>
            )}
          </div>
          {lastPurchased && (
            <p className="text-xs text-muted-foreground mt-2">
              Last purchased: {lastPurchased}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          {inList ? (
            <Button
              size="icon"
              variant="ghost"
              onClick={onRemoveFromList}
              data-testid="button-remove-from-list"
            >
              <Check className="h-4 w-4 text-primary" />
            </Button>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              onClick={onAddToList}
              data-testid="button-add-to-list"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
          {(onEdit || onDelete) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost" data-testid="button-item-menu">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onEdit && (
                  <DropdownMenuItem onClick={onEdit} data-testid="menu-edit">
                    Edit
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem onClick={onDelete} className="text-destructive" data-testid="menu-delete">
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </Card>
  );
}
