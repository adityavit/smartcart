import { ShoppingListItem } from "../ShoppingListItem";
import { useState } from "react";

export default function ShoppingListItemExample() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="p-4">
      <ShoppingListItem
        id="example-1"
        name="Milk"
        category="Dairy"
        checked={checked}
        onToggle={() => setChecked(!checked)}
        onRemove={() => console.log("Remove item")}
      />
    </div>
  );
}
