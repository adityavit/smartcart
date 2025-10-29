import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Database, TrendingUp, Plus, List } from "lucide-react";
import { AddItemDialog } from "@/components/AddItemDialog";
import { CreateListDialog } from "@/components/CreateListDialog";
import { useState } from "react";

export default function Dashboard() {
  //todo: remove mock functionality
  const [stats] = useState({
    activeItems: 12,
    totalItems: 48,
    weeklyPurchases: 8,
    activeLists: 3,
  });

  const [customCategories, setCustomCategories] = useState<string[]>([]);

  const handleAddItem = (name: string, category: string) => {
    console.log("Adding item:", name, category);
  };

  const handleCreateCategory = (name: string) => {
    setCustomCategories([...customCategories, name]);
  };

  const handleCreateList = (name: string) => {
    console.log("Creating list:", name);
  };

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
            categories={customCategories}
            onCreateCategory={handleCreateCategory}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Lists</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-active-lists">
                {stats.activeLists}
              </p>
              <p className="text-xs text-muted-foreground mt-1">shopping lists</p>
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
                {stats.activeItems}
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
                {stats.totalItems}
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
              <p className="text-sm text-muted-foreground">This Week</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-weekly-purchases">
                {stats.weeklyPurchases}
              </p>
              <p className="text-xs text-muted-foreground mt-1">purchased</p>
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

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {/*todo: remove mock functionality*/}
          {[
            { item: "Milk", action: "purchased from Costco", time: "2 hours ago" },
            { item: "Bread", action: "purchased from Safeway", time: "5 hours ago" },
            { item: "Eggs", action: "added to Costco list", time: "1 day ago" },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0">
              <div>
                <p className="font-medium text-sm">{activity.item}</p>
                <p className="text-xs text-muted-foreground">{activity.action}</p>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
