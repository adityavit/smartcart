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
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/api";
import type { ShoppingList, ShoppingListWithItems, Category } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function ShoppingList() {
  const { toast } = useToast();
  const [selectedListId, setSelectedListId] = useState<string>("");

  const { data: lists = [], isLoading: listsLoading } = useQuery<ShoppingList[]>({
    queryKey: ['/api/shopping-lists'],
  });

  // Auto-select first list when lists load
  if (lists.length > 0 && !selectedListId) {
    setSelectedListId(lists[0].id);
  }

  const { data: selectedList, isLoading: listLoading } = useQuery<ShoppingListWithItems>({
    queryKey: ['/api/shopping-lists', selectedListId],
    enabled: !!selectedListId,
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const createListMutation = useMutation({
    mutationFn: (name: string) =>
      apiRequest<ShoppingList>('/api/shopping-lists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      }),
    onSuccess: (newList) => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists'] });
      setSelectedListId(newList.id);
      toast({ title: "Shopping list created successfully" });
    },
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
    },
  });

  const addItemToListMutation = useMutation({
    mutationFn: ({ listId, itemId }: { listId: string; itemId: string }) =>
      apiRequest(`/api/shopping-lists/${listId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists', selectedListId] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: ({ listId, itemId }: { listId: string; itemId: string }) =>
      apiRequest(`/api/shopping-lists/${listId}/items/${itemId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists', selectedListId] });
      toast({ title: "Item removed from list" });
    },
  });

  const toggleItemMutation = useMutation({
    mutationFn: ({ listId, itemId }: { listId: string; itemId: string }) =>
      apiRequest(`/api/shopping-lists/${listId}/items/${itemId}/toggle`, {
        method: 'PUT',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists', selectedListId] });
    },
  });

  const clearCompletedMutation = useMutation({
    mutationFn: (listId: string) =>
      apiRequest(`/api/shopping-lists/${listId}/clear-completed`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists', selectedListId] });
      toast({ title: "Completed items cleared" });
    },
  });

  const handleCreateList = (name: string) => {
    createListMutation.mutate(name);
  };

  const handleCreateCategory = (name: string) => {
    createCategoryMutation.mutate(name);
  };

  const handleAddItem = async (name: string, categoryName: string) => {
    if (!selectedListId) return;
    
    const category = categories.find(c => c.name === categoryName);
    if (!category) {
      toast({ title: "Category not found", variant: "destructive" });
      return;
    }

    // Create the item first
    const newItem = await createItemMutation.mutateAsync({ name, categoryId: category.id });
    
    // Then add it to the list
    if (newItem) {
      addItemToListMutation.mutate({ 
        listId: selectedListId, 
        itemId: (newItem as any).id 
      });
    }
  };

  const handleToggle = (itemId: string) => {
    if (!selectedListId) return;
    toggleItemMutation.mutate({ listId: selectedListId, itemId });
  };

  const handleRemove = (itemId: string) => {
    if (!selectedListId) return;
    removeItemMutation.mutate({ listId: selectedListId, itemId });
  };

  const handleClearCompleted = () => {
    if (!selectedListId) return;
    clearCompletedMutation.mutate(selectedListId);
  };

  if (listsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  if (lists.length === 0) {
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
        />
      </div>
    );
  }

  const items = selectedList?.items || [];
  const groupedItems = items.reduce((acc, listItem) => {
    const category = listItem.item.category.name;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(listItem);
    return acc;
  }, {} as Record<string, typeof items>);

  const completedCount = items.filter(item => item.checked).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const shareLink = selectedList 
    ? `${window.location.origin}/shared/${selectedList.shareToken}`
    : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Shopping Lists</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {completedCount} of {totalCount} items completed
          </p>
        </div>
        <div className="flex gap-2">
          <CreateListDialog onCreateList={handleCreateList} />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <ListSelector
          lists={lists.map(l => ({ id: l.id, name: l.name }))}
          selectedListId={selectedListId}
          onSelectList={setSelectedListId}
        />
        {selectedList && (
          <ShareListDialog listName={selectedList.name} shareLink={shareLink} />
        )}
      </div>

      {listLoading ? (
        <div className="flex items-center justify-center h-64">Loading list...</div>
      ) : items.length === 0 ? (
        <>
          <EmptyState
            icon={Plus}
            title="No items in this list"
            description="Start by adding items to your shopping list. You can add items from your database or create new ones."
          />
          <AddItemDialog 
            onAdd={handleAddItem} 
            categories={categories.map(c => c.name)}
            onCreateCategory={handleCreateCategory}
          />
        </>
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
              categories={categories.map(c => c.name)}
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
                  {categoryItems.map((listItem) => (
                    <ShoppingListItem
                      key={listItem.id}
                      id={listItem.id}
                      name={listItem.item.name}
                      category={listItem.item.category.name}
                      checked={listItem.checked}
                      onToggle={() => handleToggle(listItem.itemId)}
                      onRemove={() => handleRemove(listItem.itemId)}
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
