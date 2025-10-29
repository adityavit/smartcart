import { EmptyState } from "../EmptyState";
import { ShoppingCart } from "lucide-react";

export default function EmptyStateExample() {
  return (
    <EmptyState
      icon={ShoppingCart}
      title="No items in your list"
      description="Start by adding items to your shopping list. You can add items from your database or create new ones."
      actionLabel="Add First Item"
      onAction={() => console.log("Add item clicked")}
    />
  );
}
