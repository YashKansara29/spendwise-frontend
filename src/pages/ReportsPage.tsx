import { useState } from "react";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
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
  LineChart,
  Line,
} from "recharts";
import {
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

const monthlyData = [
  { month: "Jan", income: 5000, expense: 2400, savings: 2600 },
  { month: "Feb", income: 5200, expense: 2100, savings: 3100 },
  { month: "Mar", income: 4800, expense: 2800, savings: 2000 },
  { month: "Apr", income: 5500, expense: 2500, savings: 3000 },
  { month: "May", income: 5300, expense: 3200, savings: 2100 },
  { month: "Jun", income: 5600, expense: 2900, savings: 2700 },
];

const categoryData = [
  { name: "Food & Dining", value: 850 },
  { name: "Transportation", value: 450 },
  { name: "Shopping", value: 650 },
  { name: "Entertainment", value: 380 },
  { name: "Utilities", value: 420 },
  { name: "Health & Fitness", value: 250 },
];

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"];

export function ReportsPage() {
  const [dateRange, setDateRange] = useState("Last 6 Months");
  const [category, setCategory] = useState("All Categories");
  const [reportType, setReportType] = useState("comprehensive");

  const totalIncome = monthlyData.reduce((sum, m) => sum + m.income, 0);
  const totalExpense = monthlyData.reduce((sum, m) => sum + m.expense, 0);
  const totalSavings = totalIncome - totalExpense;
  const savingsPercentage = ((totalSavings / totalIncome) * 100).toFixed(1);

  const handleDownloadPDF = () => {
    toast.success("Downloading PDF report...");
  };

  const handleDownloadCSV = () => {
    toast.success("Downloading CSV report...");
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1>Reports & Insights</h1>
            <p className="text-muted-foreground mt-1">
              Comprehensive financial analysis and reports
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleDownloadCSV}>
              <Download className="size-4 mr-2" />
              Download CSV
            </Button>
            <Button onClick={handleDownloadPDF}>
              <FileText className="size-4 mr-2" />
              Download PDF
            </Button>
          </div>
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
                  <SelectItem value="Last 30 Days">Last 30 Days</SelectItem>
                  <SelectItem value="Last 3 Months">Last 3 Months</SelectItem>
                  <SelectItem value="Last 6 Months">Last 6 Months</SelectItem>
                  <SelectItem value="Last Year">Last Year</SelectItem>
                  <SelectItem value="All Time">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Category</Label>
              <Select value={category} onValueChange={setCategory}>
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

            <div>
              <Label className="mb-2 block">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comprehensive">Comprehensive</SelectItem>
                  <SelectItem value="income">Income Only</SelectItem>
                  <SelectItem value="expense">Expense Only</SelectItem>
                  <SelectItem value="savings">Savings Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="size-5 text-green-600" />
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowUpRight className="size-4" />
                <span className="text-sm">12%</span>
              </div>
            </div>
            <h3 className="mb-1">Total Income</h3>
            <div className="text-2xl mb-1">${totalIncome.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">{dateRange}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <TrendingDown className="size-5 text-red-600" />
              </div>
              <div className="flex items-center gap-1 text-red-600">
                <ArrowUpRight className="size-4" />
                <span className="text-sm">8%</span>
              </div>
            </div>
            <h3 className="mb-1">Total Expense</h3>
            <div className="text-2xl mb-1">${totalExpense.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">{dateRange}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="size-5 text-blue-600" />
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <ArrowUpRight className="size-4" />
                <span className="text-sm">15%</span>
              </div>
            </div>
            <h3 className="mb-1">Total Savings</h3>
            <div className="text-2xl mb-1">${totalSavings.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">{dateRange}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="size-5 text-purple-600" />
              </div>
            </div>
            <h3 className="mb-1">Savings Rate</h3>
            <div className="text-2xl mb-1">{savingsPercentage}%</div>
            <p className="text-sm text-muted-foreground">Of total income</p>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Income vs Expense Trend */}
          <Card className="lg:col-span-2 p-6">
            <h3 className="mb-4">Income vs Expense Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: "#ef4444", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Distribution */}
          <Card className="p-6">
            <h3 className="mb-4">Expense by Category</h3>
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
                  label={({ name, percent }) =>
                    `${(percent * 100).toFixed(0)}%`
                  }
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

        {/* Monthly Breakdown */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4">Monthly Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
              <Bar dataKey="savings" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Text Summary */}
        <Card className="p-6">
          <h3 className="mb-4">Financial Summary</h3>
          <div className="prose max-w-none">
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="mb-2 flex items-center gap-2">
                  <TrendingUp className="size-5 text-blue-600" />
                  Income Analysis
                </h4>
                <p className="text-sm text-muted-foreground">
                  Your total income for the selected period is ${totalIncome.toFixed(2)}.
                  This represents a 12% increase compared to the previous period. Your
                  primary income sources remain stable, with consistent monthly inflows.
                </p>
              </div>

              <div className="p-4 bg-red-50 rounded-lg">
                <h4 className="mb-2 flex items-center gap-2">
                  <TrendingDown className="size-5 text-red-600" />
                  Expense Analysis
                </h4>
                <p className="text-sm text-muted-foreground">
                  Total expenses amount to ${totalExpense.toFixed(2)} for the period. Your
                  highest spending category is Food & Dining at $850, followed by Shopping
                  at $650. Consider reviewing discretionary spending to optimize your
                  budget.
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="mb-2 flex items-center gap-2">
                  <DollarSign className="size-5 text-green-600" />
                  Savings Performance
                </h4>
                <p className="text-sm text-muted-foreground">
                  You've saved ${totalSavings.toFixed(2)}, which is {savingsPercentage}%
                  of your total income. This is an excellent savings rate! Your financial
                  discipline is helping you build a strong foundation for future goals.
                  Keep up the great work!
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="mb-2 flex items-center gap-2">
                  <Calendar className="size-5 text-purple-600" />
                  Recommendations
                </h4>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>
                    Consider setting up automatic savings to maintain your {savingsPercentage}%
                    savings rate
                  </li>
                  <li>
                    Review your Food & Dining expenses - potential savings opportunity of
                    $150-200/month
                  </li>
                  <li>
                    Your income trend is positive - consider increasing retirement
                    contributions
                  </li>
                  <li>
                    Continue monitoring Entertainment expenses to stay within budget limits
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
