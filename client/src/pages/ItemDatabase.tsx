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
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/api";
import type { ItemWithCategory, ShoppingList, Category } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function ItemDatabase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const { toast } = useToast();

  const { data: items = [], isLoading: itemsLoading } = useQuery<ItemWithCategory[]>({
    queryKey: ['/api/items'],
  });

  const { data: lists = [] } = useQuery<ShoppingList[]>({
    queryKey: ['/api/shopping-lists'],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const createCategoryMutation = useMutation({
    mutationFn: (name: string) => 
      apiRequest('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/categories'] });
      toast({ title: "Category created successfully" });
    },
  });

  const createItemMutation = useMutation({
    mutationFn: async ({ name, categoryId }: { name: string; categoryId: string }) =>
      apiRequest('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, categoryId }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/items'] });
      toast({ title: "Item created successfully" });
    },
  });

  const addToListMutation = useMutation({
    mutationFn: ({ listId, itemId }: { listId: string; itemId: string }) =>
      apiRequest(`/api/shopping-lists/${listId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists'] });
      toast({ title: "Item added to list" });
    },
    onError: (error: Error) => {
      if (error.message.includes("already in")) {
        toast({ title: "Item already in this list", variant: "destructive" });
      } else {
        toast({ title: "Failed to add item", variant: "destructive" });
      }
    },
  });

  const removeFromListMutation = useMutation({
    mutationFn: ({ listId, itemId }: { listId: string; itemId: string }) =>
      apiRequest(`/api/shopping-lists/${listId}/items/${itemId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists'] });
      toast({ title: "Item removed from list" });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: (itemId: string) =>
      apiRequest(`/api/items/${itemId}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/items'] });
      toast({ title: "Item deleted successfully" });
    },
  });

  // Get lists for each item
  const { data: itemListsMap = {} } = useQuery({
    queryKey: ['/api/items/lists', items.map(i => i.id)],
    queryFn: async () => {
      const map: Record<string, string[]> = {};
      await Promise.all(
        items.map(async (item) => {
          const listIds = await apiRequest<string[]>(`/api/items/${item.id}/lists`);
          map[item.id] = listIds;
        })
      );
      return map;
    },
    enabled: items.length > 0,
  });

  const handleAddItem = async (name: string, categoryName: string) => {
    const category = categories.find(c => c.name === categoryName);
    if (!category) {
      toast({
        title: "Category not found",
        variant: "destructive"
      });
      return;
    }
    createItemMutation.mutate({ name, categoryId: category.id });
  };

  const handleCreateCategory = (name: string) => {
    createCategoryMutation.mutate(name);
  };

  const handleAddToList = (itemId: string, listId: string) => {
    addToListMutation.mutate({ listId, itemId });
  };

  const handleRemoveFromList = (itemId: string, listId: string) => {
    removeFromListMutation.mutate({ listId, itemId });
  };

  const handleDelete = (itemId: string) => {
    deleteItemMutation.mutate(itemId);
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category.name === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = Array.from(new Set(items.map(item => item.category.name)));
  const categoryOptions = ["all", ...uniqueCategories];

  // Calculate purchase frequency
  const getFrequency = (item: ItemWithCategory) => {
    if (!item.lastPurchased || item.purchaseCount === 0) return "New";
    const daysSinceFirst = Math.max(1, Math.floor((Date.now() - new Date(item.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
    const purchasesPerWeek = (item.purchaseCount / daysSinceFirst) * 7;
    
    if (purchasesPerWeek >= 1) return "Daily";
    if (purchasesPerWeek >= 0.5) return "Weekly";
    if (purchasesPerWeek >= 0.25) return "Bi-weekly";
    return "Monthly";
  };

  const getLastPurchased = (item: ItemWithCategory) => {
    if (!item.lastPurchased) return "Never";
    const days = Math.floor((Date.now() - new Date(item.lastPurchased).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  if (itemsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Item Database</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your frequently purchased items
          </p>
        </div>
        <AddItemDialog 
          onAdd={handleAddItem} 
          categories={categories.map(c => c.name)}
          onCreateCategory={handleCreateCategory}
        />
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
            {categoryOptions.map((cat) => (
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
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              name={item.name}
              category={item.category.name}
              frequency={getFrequency(item)}
              lastPurchased={getLastPurchased(item)}
              inLists={itemListsMap[item.id] || []}
              availableLists={lists.map(l => ({ id: l.id, name: l.name }))}
              onAddToList={(listId) => handleAddToList(item.id, listId)}
              onRemoveFromList={(listId) => handleRemoveFromList(item.id, listId)}
              onEdit={() => console.log("Edit", item.id)}
              onDelete={() => handleDelete(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
