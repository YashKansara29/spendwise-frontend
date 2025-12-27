import { useState } from "react";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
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
import { Textarea } from "../components/ui/textarea";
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
  Plus,
  Edit2,
  Trash2,
  Target,
  Trophy,
  Calendar,
  DollarSign,
  Laptop,
  Plane,
  Home,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
  icon: string;
  color: string;
}

const mockGoals: Goal[] = [
  {
    id: "1",
    title: "Buy a Laptop",
    targetAmount: 1500,
    savedAmount: 950,
    deadline: "2025-12-31",
    icon: "laptop",
    color: "blue",
  },
  {
    id: "2",
    title: "Vacation to Bali",
    targetAmount: 3000,
    savedAmount: 1200,
    deadline: "2026-06-30",
    icon: "plane",
    color: "purple",
  },
  {
    id: "3",
    title: "Emergency Fund",
    targetAmount: 10000,
    savedAmount: 6500,
    deadline: "2026-12-31",
    icon: "home",
    color: "green",
  },
  {
    id: "4",
    title: "Online Course",
    targetAmount: 500,
    savedAmount: 500,
    deadline: "2025-11-30",
    icon: "graduation",
    color: "orange",
  },
];

const iconMap: Record<string, any> = {
  laptop: Laptop,
  plane: Plane,
  home: Home,
  graduation: GraduationCap,
  target: Target,
};

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  green: "bg-green-100 text-green-600",
  orange: "bg-orange-100 text-orange-600",
  pink: "bg-pink-100 text-pink-600",
};

export function GoalsPage() {
  const [goals, setGoals] = useState(mockGoals);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [goalToDelete, setGoalToDelete] = useState<string | null>(null);
  const [newGoal, setNewGoal] = useState({
    title: "",
    targetAmount: "",
    savedAmount: "",
    deadline: "",
  });

  const completedGoals = goals.filter((g) => g.savedAmount >= g.targetAmount).length;
  const totalGoals = goals.length;
  const overallProgress = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  const getMotivationalMessage = (percentage: number) => {
    if (percentage >= 100) return "🎉 Goal Achieved!";
    if (percentage >= 75) return "Almost there! Keep going!";
    if (percentage >= 50) return "You're halfway there!";
    if (percentage >= 25) return "Great start! Keep it up!";
    return "Every step counts!";
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return "bg-green-500";
    if (percentage >= 75) return "bg-blue-500";
    if (percentage >= 50) return "bg-purple-500";
    return "bg-orange-500";
  };

  const handleAddGoal = () => {
    if (!newGoal.title || !newGoal.targetAmount || !newGoal.deadline) {
      toast.error("Please fill in all required fields");
      return;
    }

    const goal: Goal = {
      id: (goals.length + 1).toString(),
      title: newGoal.title,
      targetAmount: parseFloat(newGoal.targetAmount),
      savedAmount: parseFloat(newGoal.savedAmount) || 0,
      deadline: newGoal.deadline,
      icon: "target",
      color: "blue",
    };

    setGoals([...goals, goal]);
    toast.success("Goal created successfully");
    setAddDialogOpen(false);
    setNewGoal({
      title: "",
      targetAmount: "",
      savedAmount: "",
      deadline: "",
    });
  };

  const handleDeleteClick = (id: string) => {
    setGoalToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (goalToDelete) {
      setGoals(goals.filter((g) => g.id !== goalToDelete));
      toast.success("Goal deleted successfully");
      setDeleteDialogOpen(false);
      setGoalToDelete(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1>Your Financial Goals</h1>
            <p className="text-muted-foreground mt-1">
              Track your savings and achieve your dreams
            </p>
          </div>

          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="size-4 mr-2" />
                Add New Goal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Goal</DialogTitle>
                <DialogDescription>
                  Set a financial goal and track your progress.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Goal Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Buy a Laptop"
                    value={newGoal.title}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, title: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetAmount">Target Amount</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newGoal.targetAmount}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, targetAmount: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="savedAmount">Amount Saved (Optional)</Label>
                  <Input
                    id="savedAmount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newGoal.savedAmount}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, savedAmount: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, deadline: e.target.value })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGoal}>Create Goal</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Overall Progress Widget */}
        <Card className="p-6 mb-6 bg-gradient-to-r from-green-50 to-blue-50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-white rounded-full shadow-md">
                <Trophy className="size-8 text-yellow-500" />
              </div>
              <div>
                <h3 className="mb-1">Overall Progress</h3>
                <p className="text-muted-foreground">
                  {completedGoals} of {totalGoals} goals completed
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative size-24">
                <svg className="size-24 -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#10b981"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${
                      2 * Math.PI * 40 * (1 - overallProgress / 100)
                    }`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl">{overallProgress.toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Goals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => {
            const percentage = (goal.savedAmount / goal.targetAmount) * 100;
            const Icon = iconMap[goal.icon] || Target;
            const daysRemaining = getDaysRemaining(goal.deadline);
            const isCompleted = percentage >= 100;

            return (
              <Card
                key={goal.id}
                className={`p-6 ${isCompleted ? "border-green-300 bg-green-50/50" : ""}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${colorMap[goal.color]}`}>
                    <Icon className="size-6" />
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="size-8">
                      <Edit2 className="size-4 text-muted-foreground" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      onClick={() => handleDeleteClick(goal.id)}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                <h3 className="mb-2">{goal.title}</h3>

                <div className="space-y-4 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Saved</span>
                    <span className="text-green-600">
                      ${goal.savedAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Target</span>
                    <span>${goal.targetAmount.toFixed(2)}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${getProgressColor(
                          percentage
                        )}`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{percentage.toFixed(0)}% completed</span>
                      <span>
                        ${(goal.targetAmount - goal.savedAmount).toFixed(2)} to go
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="size-4" />
                    <span>{formatDate(goal.deadline)}</span>
                    {!isCompleted && daysRemaining > 0 && (
                      <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {daysRemaining} days left
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-sm text-center py-2 rounded-lg ${
                      isCompleted
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {getMotivationalMessage(percentage)}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {goals.length === 0 && (
          <Card className="p-12">
            <div className="text-center">
              <Target className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No goals yet</h3>
              <p className="text-muted-foreground mb-4">
                Start by creating your first financial goal
              </p>
              <Button onClick={() => setAddDialogOpen(true)}>
                <Plus className="size-4 mr-2" />
                Add Your First Goal
              </Button>
            </div>
          </Card>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Goal?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this goal.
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
