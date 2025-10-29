import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { AddItemDialog } from "@/components/AddItemDialog";
import { ItemCard } from "@/components/ItemCard";
import { EmptyState } from "@/components/EmptyState";
import { Database } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Item {
  id: string;
  name: string;
  category: string;
  frequency: string;
  lastPurchased: string;
  inList: boolean;
}

export default function ItemDatabase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  //todo: remove mock functionality
  const [items, setItems] = useState<Item[]>([
    { id: "1", name: "Milk", category: "Dairy", frequency: "Weekly", lastPurchased: "2 days ago", inList: true },
    { id: "2", name: "Eggs", category: "Dairy", frequency: "Weekly", lastPurchased: "1 day ago", inList: true },
    { id: "3", name: "Apples", category: "Produce", frequency: "Weekly", lastPurchased: "3 days ago", inList: false },
    { id: "4", name: "Chicken Breast", category: "Meat", frequency: "Bi-weekly", lastPurchased: "1 week ago", inList: false },
    { id: "5", name: "Bread", category: "Bakery", frequency: "Weekly", lastPurchased: "2 days ago", inList: false },
    { id: "6", name: "Yogurt", category: "Dairy", frequency: "Weekly", lastPurchased: "5 days ago", inList: false },
    { id: "7", name: "Bananas", category: "Produce", frequency: "Weekly", lastPurchased: "1 day ago", inList: true },
    { id: "8", name: "Pasta", category: "Pantry", frequency: "Monthly", lastPurchased: "2 weeks ago", inList: false },
  ]);

  const handleAddItem = (name: string, category: string) => {
    const newItem: Item = {
      id: Date.now().toString(),
      name,
      category,
      frequency: "New",
      lastPurchased: "Never",
      inList: false,
    };
    setItems([...items, newItem]);
  };

  const handleToggleList = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, inList: !item.inList } : item
    ));
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", ...Array.from(new Set(items.map(item => item.category)))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Item Database</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your frequently purchased items
          </p>
        </div>
        <AddItemDialog onAdd={handleAddItem} />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search items..."
        />
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-category-filter">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>
                {cat === "all" ? "All categories" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          icon={Database}
          title={searchQuery ? "No items found" : "No items yet"}
          description={
            searchQuery
              ? "Try adjusting your search or filters"
              : "Start building your item database by adding your frequently purchased items."
          }
          actionLabel={searchQuery ? undefined : "Add First Item"}
          onAction={searchQuery ? undefined : () => console.log("Open add dialog")}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map(item => (
            <ItemCard
              key={item.id}
              name={item.name}
              category={item.category}
              frequency={item.frequency}
              lastPurchased={item.lastPurchased}
              inList={item.inList}
              onAddToList={() => handleToggleList(item.id)}
              onRemoveFromList={() => handleToggleList(item.id)}
              onEdit={() => console.log("Edit", item.id)}
              onDelete={() => handleDelete(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
