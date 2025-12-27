import { useState } from "react";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieChartIcon,
  BarChart3,
  Download,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

// Mock data for Monthly Spending Trend
const monthlyData = [
  { month: "Jan", amount: 2400 },
  { month: "Feb", amount: 2100 },
  { month: "Mar", amount: 2800 },
  { month: "Apr", amount: 2500 },
  { month: "May", amount: 3200 },
  { month: "Jun", amount: 2900 },
  { month: "Jul", amount: 3100 },
  { month: "Aug", amount: 2700 },
  { month: "Sep", amount: 3400 },
  { month: "Oct", amount: 3000 },
];

const weeklyData = [
  { week: "Week 1", amount: 650 },
  { week: "Week 2", amount: 720 },
  { week: "Week 3", amount: 580 },
  { week: "Week 4", amount: 810 },
];

const dailyData = [
  { day: "Mon", amount: 120 },
  { day: "Tue", amount: 150 },
  { day: "Wed", amount: 90 },
  { day: "Thu", amount: 180 },
  { day: "Fri", amount: 200 },
  { day: "Sat", amount: 160 },
  { day: "Sun", amount: 110 },
];

// Mock data for Category Breakdown
const categoryData = [
  { name: "Food & Dining", value: 850, percentage: 28 },
  { name: "Transportation", value: 450, percentage: 15 },
  { name: "Shopping", value: 650, percentage: 22 },
  { name: "Entertainment", value: 380, percentage: 13 },
  { name: "Utilities", value: 420, percentage: 14 },
  { name: "Health & Fitness", value: 250, percentage: 8 },
];

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"];

export function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [expenseType, setExpenseType] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [chartView, setChartView] = useState<"daily" | "weekly" | "monthly">("monthly");

  const getChartData = () => {
    switch (chartView) {
      case "daily":
        return dailyData;
      case "weekly":
        return weeklyData;
      case "monthly":
        return monthlyData;
    }
  };

  const getXAxisKey = () => {
    switch (chartView) {
      case "daily":
        return "day";
      case "weekly":
        return "week";
      case "monthly":
        return "month";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1>Analytics & Insights</h1>
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Download Report
          </Button>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="mb-2 block">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Last 7 Days">Last 7 Days</SelectItem>
                  <SelectItem value="Last 30 Days">Last 30 Days</SelectItem>
                  <SelectItem value="Last 3 Months">Last 3 Months</SelectItem>
                  <SelectItem value="Last Year">Last Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Expense Type</Label>
              <Select value={expenseType} onValueChange={setExpenseType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Expense">Expense Only</SelectItem>
                  <SelectItem value="Income">Income Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Category</Label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Categories">All Categories</SelectItem>
                  <SelectItem value="Food & Dining">Food & Dining</SelectItem>
                  <SelectItem value="Transportation">Transportation</SelectItem>
                  <SelectItem value="Shopping">Shopping</SelectItem>
                  <SelectItem value="Entertainment">Entertainment</SelectItem>
                  <SelectItem value="Utilities">Utilities</SelectItem>
                  <SelectItem value="Health & Fitness">Health & Fitness</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Monthly Spending Trend */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="mb-1">Spending Trend</h3>
                <p className="text-sm text-muted-foreground">
                  Track your expenses over time
                </p>
              </div>
              <Tabs value={chartView} onValueChange={(v) => setChartView(v as any)}>
                <TabsList>
                  <TabsTrigger value="daily">Daily</TabsTrigger>
                  <TabsTrigger value="weekly">Weekly</TabsTrigger>
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={getChartData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey={getXAxisKey()} stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`$${value}`, "Amount"]}
                />
                <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Expense by Category */}
          <Card className="p-6">
            <div className="mb-6">
              <h3 className="mb-1">Expense by Category</h3>
              <p className="text-sm text-muted-foreground">
                Category breakdown
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ percentage }) => `${percentage}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`$${value}`, "Amount"]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((cat, index) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="size-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-muted-foreground">{cat.name}</span>
                  </div>
                  <span>${cat.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* This Month vs Last Month */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="size-5 text-blue-600" />
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowDownRight className="size-4" />
                <span className="text-sm">12%</span>
              </div>
            </div>
            <h3 className="mb-1">This Month</h3>
            <div className="text-2xl mb-1">$3,000</div>
            <p className="text-sm text-muted-foreground">vs $3,400 last month</p>
          </Card>

          {/* Top Spending Category */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <PieChartIcon className="size-5 text-purple-600" />
              </div>
              <div className="flex items-center gap-1 text-red-600">
                <ArrowUpRight className="size-4" />
                <span className="text-sm">8%</span>
              </div>
            </div>
            <h3 className="mb-1">Top Category</h3>
            <div className="text-2xl mb-1">$850</div>
            <p className="text-sm text-muted-foreground">Food & Dining</p>
          </Card>

          {/* Average Daily Expense */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="size-5 text-green-600" />
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowDownRight className="size-4" />
                <span className="text-sm">5%</span>
              </div>
            </div>
            <h3 className="mb-1">Avg. Daily Expense</h3>
            <div className="text-2xl mb-1">$167</div>
            <p className="text-sm text-muted-foreground">vs $175 last month</p>
          </Card>

          {/* Income vs Expense Ratio */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="size-5 text-orange-600" />
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowUpRight className="size-4" />
                <span className="text-sm">15%</span>
              </div>
            </div>
            <h3 className="mb-1">Income/Expense</h3>
            <div className="text-2xl mb-1">1.95x</div>
            <p className="text-sm text-muted-foreground">$5,850 / $3,000</p>
          </Card>
        </div>

        {/* Additional Insights */}
        <Card className="p-6">
          <h3 className="mb-4">Financial Insights</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingDown className="size-5 text-green-600" />
                </div>
                <div>
                  <h4 className="mb-1">Great Job!</h4>
                  <p className="text-sm text-muted-foreground">
                    You've reduced your spending by 12% compared to last month. Keep up the
                    good work!
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <PieChartIcon className="size-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="mb-1">Category Alert</h4>
                  <p className="text-sm text-muted-foreground">
                    Your Food & Dining expenses are 28% of total spending. Consider setting
                    a budget.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <DollarSign className="size-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="mb-1">Savings Potential</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on your income, you could save an additional $500 this month.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <BarChart3 className="size-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="mb-1">Expense Pattern</h4>
                  <p className="text-sm text-muted-foreground">
                    You tend to spend more on weekends. Plan your budget accordingly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
