import { Card } from "@/components/ui/card";
import { TrendingUp, Calendar, DollarSign } from "lucide-react";

export default function Analytics() {
  //todo: remove mock functionality
  const topItems = [
    { name: "Milk", purchases: 24, trend: "+12%" },
    { name: "Eggs", purchases: 22, trend: "+8%" },
    { name: "Bread", purchases: 20, trend: "+5%" },
    { name: "Apples", purchases: 18, trend: "-2%" },
    { name: "Chicken", purchases: 15, trend: "+15%" },
  ];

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
              <p className="text-sm text-muted-foreground">Avg. Weekly Spend</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-weekly-spend">$127</p>
              <p className="text-xs text-muted-foreground mt-1">+8% from last month</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Shopping Trips</p>
              <p className="text-3xl font-semibold mt-2" data-testid="text-shopping-trips">3.2</p>
              <p className="text-xs text-muted-foreground mt-1">per week average</p>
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
              <p className="text-3xl font-semibold mt-2" data-testid="text-most-frequent">Dairy</p>
              <p className="text-xs text-muted-foreground mt-1">category purchased</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </Card>
      </div>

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
              <span className={`text-sm font-medium ${item.trend.startsWith('+') ? 'text-primary' : 'text-destructive'}`}>
                {item.trend}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Purchase Frequency</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Daily</span>
              <span className="font-medium">3 items</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "15%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Weekly</span>
              <span className="font-medium">28 items</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "70%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Bi-weekly</span>
              <span className="font-medium">12 items</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "35%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Monthly</span>
              <span className="font-medium">5 items</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: "10%" }} />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
