import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const dailyData = [
  { name: "Mon", amount: 420 },
  { name: "Tue", amount: 380 },
  { name: "Wed", amount: 510 },
  { name: "Thu", amount: 290 },
  { name: "Fri", amount: 650 },
  { name: "Sat", amount: 420 },
  { name: "Sun", amount: 380 },
];

const weeklyData = [
  { name: "Week 1", amount: 2850 },
  { name: "Week 2", amount: 3120 },
  { name: "Week 3", amount: 2680 },
  { name: "Week 4", amount: 3450 },
];

const monthlyData = [
  { name: "Jan", amount: 4200 },
  { name: "Feb", amount: 3800 },
  { name: "Mar", amount: 5100 },
  { name: "Apr", amount: 4500 },
  { name: "May", amount: 6200 },
  { name: "Jun", amount: 5800 },
];

type Period = "daily" | "weekly" | "monthly";

export function ExpenseOverview() {
  const [period, setPeriod] = useState<Period>("monthly");
  const [chartType, setChartType] = useState<"line" | "bar">("line");

  const getData = () => {
    switch (period) {
      case "daily":
        return dailyData;
      case "weekly":
        return weeklyData;
      case "monthly":
        return monthlyData;
    }
  };

  return (
    <Card className="p-6 border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg mb-1">Expense Overview</h3>
          <p className="text-sm text-muted-foreground">Monthly spending trend</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={period === "daily" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setPeriod("daily")}
              className="rounded-md"
            >
              Daily
            </Button>
            <Button
              variant={period === "weekly" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setPeriod("weekly")}
              className="rounded-md"
            >
              Weekly
            </Button>
            <Button
              variant={period === "monthly" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setPeriod("monthly")}
              className="rounded-md"
            >
              Monthly
            </Button>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        {chartType === "line" ? (
          <LineChart data={getData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: "#10b981", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        ) : (
          <BarChart data={getData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </Card>
  );
}
