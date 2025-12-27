import { useState } from "react";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  icon: string;
}

const mockBudgets: Budget[] = [
  { id: "1", category: "Food & Dining", limit: 800, spent: 850, icon: "🍔" },
  { id: "2", category: "Transportation", limit: 300, spent: 220, icon: "🚗" },
  { id: "3", category: "Shopping", limit: 500, spent: 380, icon: "🛍️" },
  { id: "4", category: "Entertainment", limit: 200, spent: 150, icon: "🎬" },
  { id: "5", category: "Utilities", limit: 400, spent: 395, icon: "⚡" },
  { id: "6", category: "Health & Fitness", limit: 250, spent: 180, icon: "💪" },
];

const categories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Utilities",
  "Health & Fitness",
  "Education",
  "Travel",
];

export function BudgetsPage() {
  const [budgets, setBudgets] = useState(mockBudgets);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [budgetToDelete, setBudgetToDelete] = useState<string | null>(null);
  const [newBudget, setNewBudget] = useState({
    category: "",
    limit: "",
  });

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overBudgetCategories = budgets.filter((b) => b.spent > b.limit);

  const chartData = [
    {
      name: "Budget vs Spent",
      Budget: totalBudget,
      Spent: totalSpent,
    },
  ];

  const getProgressColor = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return "bg-red-500";
    if (percentage >= 80) return "bg-orange-500";
    return "bg-green-500";
  };

  const handleAddBudget = () => {
    if (!newBudget.category || !newBudget.limit) {
      toast.error("Please fill in all fields");
      return;
    }

    const budget: Budget = {
      id: (budgets.length + 1).toString(),
      category: newBudget.category,
      limit: parseFloat(newBudget.limit),
      spent: 0,
      icon: "💰",
    };

    setBudgets([...budgets, budget]);
    toast.success("Budget created successfully");
    setAddDialogOpen(false);
    setNewBudget({ category: "", limit: "" });
  };

  const handleDeleteClick = (id: string) => {
    setBudgetToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (budgetToDelete) {
      setBudgets(budgets.filter((b) => b.id !== budgetToDelete));
      toast.success("Budget deleted successfully");
      setDeleteDialogOpen(false);
      setBudgetToDelete(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1>Budgets</h1>

          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="size-4 mr-2" />
                Set New Budget
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Set New Budget</DialogTitle>
                <DialogDescription>
                  Create a spending limit for a category.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newBudget.category}
                    onValueChange={(value) =>
                      setNewBudget({ ...newBudget, category: value })
                    }
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="limit">Monthly Limit</Label>
                  <Input
                    id="limit"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newBudget.limit}
                    onChange={(e) =>
                      setNewBudget({ ...newBudget, limit: e.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddBudget}>Create Budget</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Alert for Over Budget */}
        {overBudgetCategories.length > 0 && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertTriangle className="size-5 text-red-600" />
            <AlertTitle className="text-red-900">Budget Alert!</AlertTitle>
            <AlertDescription className="text-red-700">
              You've exceeded your budget in{" "}
              {overBudgetCategories.map((b) => b.category).join(", ")}. Consider
              adjusting your spending.
            </AlertDescription>
          </Alert>
        )}

        {/* Summary Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="size-5 text-blue-600" />
              </div>
            </div>
            <h3 className="mb-1">Total Budget</h3>
            <div className="text-2xl mb-1">${totalBudget.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">Monthly limit set</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="size-5 text-green-600" />
              </div>
            </div>
            <h3 className="mb-1">Total Spent</h3>
            <div className="text-2xl mb-1">${totalSpent.toFixed(2)}</div>
            <p className="text-sm text-muted-foreground">
              {((totalSpent / totalBudget) * 100).toFixed(1)}% of budget
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="size-5 text-purple-600" />
              </div>
            </div>
            <h3 className="mb-1">Remaining</h3>
            <div className="text-2xl mb-1">
              ${Math.max(0, totalBudget - totalSpent).toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground">Available to spend</p>
          </Card>
        </div>

        {/* Budget vs Spent Chart */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4">Budget Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="Budget" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Spent" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Budget Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets.map((budget) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = budget.spent > budget.limit;

            return (
              <Card key={budget.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{budget.icon}</span>
                    <div>
                      <h3 className="mb-1">{budget.category}</h3>
                      <p className="text-sm text-muted-foreground">
                        Monthly Budget
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="size-8">
                      <Edit2 className="size-4 text-muted-foreground" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      onClick={() => handleDeleteClick(budget.id)}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Spent</span>
                    <span
                      className={isOverBudget ? "text-red-600" : "text-foreground"}
                    >
                      ${budget.spent.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Limit</span>
                    <span>${budget.limit.toFixed(2)}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${getProgressColor(
                          budget.spent,
                          budget.limit
                        )}`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span
                        className={
                          isOverBudget ? "text-red-600" : "text-muted-foreground"
                        }
                      >
                        {percentage.toFixed(0)}% used
                      </span>
                      <span className="text-muted-foreground">
                        ${(budget.limit - budget.spent).toFixed(2)} left
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Budget?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this budget
              category.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
