import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { CategorySection } from "@/components/CategorySection";
import { ShoppingListItem } from "@/components/ShoppingListItem";
import { EmptyState } from "@/components/EmptyState";
import { AddItemDialog } from "@/components/AddItemDialog";
import { CreateListDialog } from "@/components/CreateListDialog";
import { ListSelector } from "@/components/ListSelector";
import { ShareListDialog } from "@/components/ShareListDialog";
import { Progress } from "@/components/ui/progress";

interface ListItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

interface ShoppingListType {
  id: string;
  name: string;
  items: ListItem[];
}

export default function ShoppingList() {
  //todo: remove mock functionality
  const [lists, setLists] = useState<ShoppingListType[]>([
    {
      id: "1",
      name: "Costco",
      items: [
        { id: "1", name: "Milk (Gallon)", category: "Dairy", checked: false },
        { id: "2", name: "Eggs (2 dozen)", category: "Dairy", checked: true },
        { id: "3", name: "Chicken Breast (5lb)", category: "Meat", checked: false },
      ],
    },
    {
      id: "2",
      name: "Safeway",
      items: [
        { id: "4", name: "Apples", category: "Produce", checked: false },
        { id: "5", name: "Bananas", category: "Produce", checked: false },
        { id: "6", name: "Bread", category: "Bakery", checked: true },
      ],
    },
    {
      id: "3",
      name: "Weekly Groceries",
      items: [],
    },
  ]);

  const [selectedListId, setSelectedListId] = useState(lists[0]?.id || "");
  const [customCategories, setCustomCategories] = useState<string[]>([]);

  const selectedList = lists.find((list) => list.id === selectedListId);
  const items = selectedList?.items || [];

  const handleCreateList = (name: string) => {
    const newList: ShoppingListType = {
      id: Date.now().toString(),
      name,
      items: [],
    };
    setLists([...lists, newList]);
    setSelectedListId(newList.id);
  };

  const handleCreateCategory = (name: string) => {
    setCustomCategories([...customCategories, name]);
  };

  const handleToggle = (id: string) => {
    setLists(
      lists.map((list) =>
        list.id === selectedListId
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === id ? { ...item, checked: !item.checked } : item
              ),
            }
          : list
      )
    );
  };

  const handleRemove = (id: string) => {
    setLists(
      lists.map((list) =>
        list.id === selectedListId
          ? {
              ...list,
              items: list.items.filter((item) => item.id !== id),
            }
          : list
      )
    );
  };

  const handleClearCompleted = () => {
    setLists(
      lists.map((list) =>
        list.id === selectedListId
          ? {
              ...list,
              items: list.items.filter((item) => !item.checked),
            }
          : list
      )
    );
  };

  const handleAddItem = (name: string, category: string) => {
    const newItem: ListItem = {
      id: Date.now().toString(),
      name,
      category,
      checked: false,
    };
    setLists(
      lists.map((list) =>
        list.id === selectedListId
          ? {
              ...list,
              items: [...list.items, newItem],
            }
          : list
      )
    );
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ListItem[]>);

  const completedCount = items.filter((item) => item.checked).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const shareLink = `${window.location.origin}/shared/${selectedListId}`;

  if (!selectedList) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Shopping Lists</h1>
          <CreateListDialog onCreateList={handleCreateList} />
        </div>
        <EmptyState
          icon={Plus}
          title="No shopping lists"
          description="Create your first shopping list to get started organizing your groceries."
          actionLabel="Create First List"
          onAction={() => console.log("Create list")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Shopping Lists</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {completedCount} of {totalCount} items completed
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <CreateListDialog onCreateList={handleCreateList} />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <ListSelector
          lists={lists}
          selectedListId={selectedListId}
          onSelectList={setSelectedListId}
        />
        <ShareListDialog listName={selectedList.name} shareLink={shareLink} />
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Plus}
          title="No items in this list"
          description="Start by adding items to your shopping list. You can add items from your database or create new ones."
          actionLabel="Add First Item"
          onAction={() => console.log("Add item")}
        />
      ) : (
        <>
          <Card className="p-4">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} data-testid="progress-shopping-list" />
            </div>
          </Card>

          <div className="flex gap-2 flex-wrap">
            <AddItemDialog 
              onAdd={handleAddItem} 
              categories={customCategories}
              onCreateCategory={handleCreateCategory}
            />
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
          </div>

          <div className="space-y-4">
            {Object.entries(groupedItems).map(([category, categoryItems]) => (
              <Card key={category}>
                <CategorySection category={category} itemCount={categoryItems.length}>
                  {categoryItems.map((item) => (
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
        </>
      )}
    </div>
  );
}
