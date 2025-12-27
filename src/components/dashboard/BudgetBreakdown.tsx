import { Card } from "../ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const budgetData = [
  { name: "Food", value: 850, color: "#ef4444" },
  { name: "Rent", value: 1500, color: "#10b981" },
  { name: "Travel", value: 320, color: "#3b82f6" },
  { name: "Shopping", value: 450, color: "#8b5cf6" },
  { name: "Other", value: 280, color: "#f59e0b" },
];

const COLORS = budgetData.map((item) => item.color);

export function BudgetBreakdown() {
  return (
    <Card className="p-6 border-border h-full">
      <div className="mb-6">
        <h3 className="text-lg mb-1">Budget Breakdown</h3>
        <p className="text-sm text-muted-foreground">Spending by category</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={budgetData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
          >
            {budgetData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-6 space-y-3">
        {budgetData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="size-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm">{item.name}</span>
            </div>
            <span className="text-sm">${item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
