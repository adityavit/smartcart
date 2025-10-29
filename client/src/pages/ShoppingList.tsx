import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { CategorySection } from "@/components/CategorySection";
import { ShoppingListItem } from "@/components/ShoppingListItem";
import { EmptyState } from "@/components/EmptyState";
import { AddItemDialog } from "@/components/AddItemDialog";
import { Progress } from "@/components/ui/progress";

interface ListItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

export default function ShoppingList() {
  //todo: remove mock functionality
  const [items, setItems] = useState<ListItem[]>([
    { id: "1", name: "Milk", category: "Dairy", checked: false },
    { id: "2", name: "Eggs", category: "Dairy", checked: true },
    { id: "3", name: "Apples", category: "Produce", checked: false },
    { id: "4", name: "Bananas", category: "Produce", checked: false },
    { id: "5", name: "Chicken Breast", category: "Meat", checked: false },
    { id: "6", name: "Bread", category: "Bakery", checked: true },
  ]);

  const handleToggle = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleRemove = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleClearCompleted = () => {
    setItems(items.filter(item => !item.checked));
  };

  const handleAddItem = (name: string, category: string) => {
    const newItem: ListItem = {
      id: Date.now().toString(),
      name,
      category,
      checked: false,
    };
    setItems([...items, newItem]);
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ListItem[]>);

  const completedCount = items.filter(item => item.checked).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  if (items.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Shopping List</h1>
          <AddItemDialog onAdd={handleAddItem} />
        </div>
        <EmptyState
          icon={Plus}
          title="No items in your list"
          description="Start by adding items to your shopping list. You can add items from your database or create new ones."
          actionLabel="Add First Item"
          onAction={() => console.log("Open add dialog")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Shopping List</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {completedCount} of {totalCount} items completed
          </p>
        </div>
        <div className="flex gap-2">
          {completedCount > 0 && (
            <Button
              variant="outline"
              onClick={handleClearCompleted}
              data-testid="button-clear-completed"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Completed
            </Button>
          )}
          <AddItemDialog onAdd={handleAddItem} />
        </div>
      </div>

      <Card className="p-4">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} data-testid="progress-shopping-list" />
        </div>
      </Card>

      <div className="space-y-4">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <Card key={category}>
            <CategorySection category={category} itemCount={categoryItems.length}>
              {categoryItems.map(item => (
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
          </Card>
        ))}
      </div>
    </div>
  );
}
