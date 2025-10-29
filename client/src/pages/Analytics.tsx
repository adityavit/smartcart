import { Card } from "@/components/ui/card";
import { TrendingUp, Calendar, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ItemWithCategory } from "@shared/schema";

export default function Analytics() {
  const { data: items = [] } = useQuery<ItemWithCategory[]>({
    queryKey: ['/api/items'],
  });

  // Calculate frequency distribution
  const getFrequency = (item: ItemWithCategory) => {
    if (!item.lastPurchased || item.purchaseCount === 0) return "New";
    const daysSinceFirst = Math.max(1, Math.floor((Date.now() - new Date(item.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
    const purchasesPerWeek = (item.purchaseCount / daysSinceFirst) * 7;
    
    if (purchasesPerWeek >= 1) return "Daily";
    if (purchasesPerWeek >= 0.5) return "Weekly";
    if (purchasesPerWeek >= 0.25) return "Bi-weekly";
    return "Monthly";
  };

  const frequencyDistribution = items.reduce((acc, item) => {
    const freq = getFrequency(item);
    acc[freq] = (acc[freq] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Get top purchased items
  const topItems = items
    .filter(item => item.purchaseCount > 0)
    .sort((a, b) => b.purchaseCount - a.purchaseCount)
    .slice(0, 5)
    .map(item => ({
      name: item.name,
      purchases: item.purchaseCount,
      trend: "+0%", // Could calculate trend if we had historical data
    }));

  // Get most frequent category
  const categoryPurchases = items.reduce((acc, item) => {
    const category = item.category.name;
    acc[category] = (acc[category] || 0) + item.purchaseCount;
    return acc;
  }, {} as Record<string, number>);

  const mostFrequentCategory = Object.entries(categoryPurchases)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || "None";

  const totalPurchases = items.reduce((sum, item) => sum + item.purchaseCount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your shopping patterns and trends
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Purchases</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-weekly-spend">{totalPurchases}</p>
              <p className="text-xs text-muted-foreground mt-1">items purchased</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tracked Items</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-shopping-trips">{items.length}</p>
              <p className="text-xs text-muted-foreground mt-1">in database</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
              <Calendar className="h-6 w-6 text-accent-foreground" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Most Frequent</p>
              <p className="text-xl font-semibold mt-2" data-testid="text-most-frequent">{mostFrequentCategory}</p>
              <p className="text-xs text-muted-foreground mt-1">category purchased</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </Card>
      </div>

      {topItems.length > 0 && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Top Purchased Items</h2>
          <div className="space-y-3">
            {topItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.purchases} purchases</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {item.trend}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Purchase Frequency Distribution</h2>
        <div className="space-y-4">
          {['Daily', 'Weekly', 'Bi-weekly', 'Monthly'].map((freq) => {
            const count = frequencyDistribution[freq] || 0;
            const maxCount = Math.max(...Object.values(frequencyDistribution), 1);
            const percentage = (count / maxCount) * 100;

            return (
              <div key={freq}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{freq}</span>
                  <span className="font-medium">{count} items</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
