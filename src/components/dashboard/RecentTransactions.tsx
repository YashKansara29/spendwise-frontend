import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { ShoppingBag, Coffee, Car, Home, Utensils, ArrowRight } from "lucide-react";

const transactions = [
  {
    id: 1,
    name: "Amazon Shopping",
    category: "Shopping",
    date: "Today, 2:30 PM",
    amount: -125.5,
    icon: ShoppingBag,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    id: 2,
    name: "Starbucks Coffee",
    category: "Food & Drink",
    date: "Today, 9:15 AM",
    amount: -8.5,
    icon: Coffee,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    id: 3,
    name: "Uber Ride",
    category: "Transport",
    date: "Yesterday, 6:45 PM",
    amount: -24.0,
    icon: Car,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    id: 4,
    name: "Rent Payment",
    category: "Housing",
    date: "Oct 1, 2025",
    amount: -1500.0,
    icon: Home,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 5,
    name: "Restaurant Dinner",
    category: "Food & Drink",
    date: "Sep 30, 2025",
    amount: -65.0,
    icon: Utensils,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
];

export function RecentTransactions() {
  return (
    <Card className="p-6 border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg mb-1">Recent Transactions</h3>
          <p className="text-sm text-muted-foreground">Latest activity</p>
        </div>
      </div>

      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
          >
            <div className={`p-3 rounded-xl ${transaction.bgColor}`}>
              <transaction.icon className={`size-5 ${transaction.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm mb-1 truncate">{transaction.name}</p>
              <p className="text-xs text-muted-foreground">{transaction.date}</p>
            </div>
            <div className="text-right">
              <p
                className={`text-sm ${
                  transaction.amount < 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                {transaction.amount < 0 ? "-" : "+"}$
                {Math.abs(transaction.amount).toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">{transaction.category}</p>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full mt-6 rounded-xl">
        View All Transactions
        <ArrowRight className="size-4 ml-2" />
      </Button>
    </Card>
  );
}
