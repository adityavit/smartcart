import { CategorySection } from "../CategorySection";
import { ShoppingListItem } from "../ShoppingListItem";
import { useState } from "react";

export default function CategorySectionExample() {
  const [items, setItems] = useState([
    { id: "1", name: "Milk", category: "Dairy", checked: false },
    { id: "2", name: "Eggs", category: "Dairy", checked: true },
  ]);

  const handleToggle = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleRemove = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="p-4">
      <CategorySection category="Dairy" itemCount={items.length}>
        {items.map(item => (
          <ShoppingListItem
            key={item.id}
            id={item.id}
            name={item.name}
            category={item.category}
            checked={item.checked}
            onToggle={() => handleToggle(item.id)}
            onRemove={() => handleRemove(item.id)}
          />
        ))}
      </CategorySection>
    </div>
  );
}
