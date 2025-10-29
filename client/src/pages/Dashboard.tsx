import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Database, TrendingUp, Plus, List } from "lucide-react";
import { AddItemDialog } from "@/components/AddItemDialog";
import { CreateListDialog } from "@/components/CreateListDialog";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/api";
import type { ShoppingList, Item, Category } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { toast } = useToast();

  const { data: lists = [] } = useQuery<ShoppingList[]>({
    queryKey: ['/api/shopping-lists'],
  });

  const { data: items = [] } = useQuery<Item[]>({
    queryKey: ['/api/items'],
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
    onError: (error: Error) => {
      toast({ 
        title: "Failed to create category", 
        description: error.message,
        variant: "destructive" 
      });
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
    onError: (error: Error) => {
      toast({
        title: "Failed to create item",
        description: error.message,
        variant: "destructive"
      });
    },
  });

  const createListMutation = useMutation({
    mutationFn: (name: string) =>
      apiRequest('/api/shopping-lists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shopping-lists'] });
      toast({ title: "Shopping list created successfully" });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to create shopping list",
        description: error.message,
        variant: "destructive"
      });
    },
  });

  const handleAddItem = async (name: string, categoryName: string) => {
    const category = categories.find(c => c.name === categoryName);
    if (!category) {
      toast({
        title: "Category not found",
        description: "Please select a valid category",
        variant: "destructive"
      });
      return;
    }
    createItemMutation.mutate({ name, categoryId: category.id });
  };

  const handleCreateCategory = (name: string) => {
    createCategoryMutation.mutate(name);
  };

  const handleCreateList = (name: string) => {
    createListMutation.mutate(name);
  };

  // Calculate total items in all lists
  const totalListItems = lists.reduce((sum, list) => sum + (list as any).itemCount || 0, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back! Here's your shopping overview.
          </p>
        </div>
        <div className="flex gap-2">
          <CreateListDialog onCreateList={handleCreateList} />
          <AddItemDialog 
            onAdd={handleAddItem}
            categories={categories.map(c => c.name)}
            onCreateCategory={handleCreateCategory}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Shopping Lists</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-active-lists">
                {lists.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">active lists</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <List className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Items</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-active-items">
                {totalListItems}
              </p>
              <p className="text-xs text-muted-foreground mt-1">to buy</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-accent-foreground" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">In Database</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-total-items">
                {items.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">unique items</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Database className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Categories</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-categories">
                {categories.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">available</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="outline" className="justify-start h-auto py-4" asChild data-testid="button-view-list">
            <a href="/shopping-list">
              <ShoppingCart className="h-5 w-5 mr-3" />
              <div className="text-left">
                <p className="font-medium">Manage Shopping Lists</p>
                <p className="text-xs text-muted-foreground">
                  View and edit your active shopping lists
                </p>
              </div>
            </a>
          </Button>
          <Button variant="outline" className="justify-start h-auto py-4" asChild data-testid="button-browse-items">
            <a href="/items">
              <Database className="h-5 w-5 mr-3" />
              <div className="text-left">
                <p className="font-medium">Browse Items</p>
                <p className="text-xs text-muted-foreground">
                  Search and manage your item database
                </p>
              </div>
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
}
