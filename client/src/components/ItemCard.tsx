import { MoreVertical, Plus, ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

interface ItemCardProps {
  name: string;
  category: string;
  frequency?: string;
  lastPurchased?: string;
  inLists?: string[];
  availableLists?: { id: string; name: string }[];
  onAddToList?: (listId: string) => void;
  onRemoveFromList?: (listId: string) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ItemCard({
  name,
  category,
  frequency,
  lastPurchased,
  inLists = [],
  availableLists = [],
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
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
            {frequency && (
              <Badge variant="outline" className="text-xs">
                {frequency}
              </Badge>
            )}
            {inLists.length > 0 && (
              <Badge variant="outline" className="text-xs">
                In {inLists.length} list{inLists.length > 1 ? 's' : ''}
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                data-testid="button-add-to-list"
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Add to List</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {availableLists.map((list) => (
                    <DropdownMenuItem
                      key={list.id}
                      onClick={() => onAddToList?.(list.id)}
                      disabled={inLists.includes(list.id)}
                      data-testid={`menu-add-to-${list.name.toLowerCase()}`}
                    >
                      {list.name} {inLists.includes(list.id) && "✓"}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              {inLists.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Remove from List</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      {availableLists
                        .filter((list) => inLists.includes(list.id))
                        .map((list) => (
                          <DropdownMenuItem
                            key={list.id}
                            onClick={() => onRemoveFromList?.(list.id)}
                            data-testid={`menu-remove-from-${list.name.toLowerCase()}`}
                          >
                            {list.name}
                          </DropdownMenuItem>
                        ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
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
