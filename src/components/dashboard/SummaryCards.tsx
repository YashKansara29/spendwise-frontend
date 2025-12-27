import { Wallet, TrendingDown, PiggyBank, Receipt } from "lucide-react";
import { Card } from "../ui/card";

const summaryData = [
  {
    title: "Total Balance",
    value: "$12,548.00",
    change: "+12.5%",
    isPositive: true,
    icon: Wallet,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Total Spend This Month",
    value: "$3,247.85",
    change: "+8.2%",
    isPositive: false,
    icon: TrendingDown,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    title: "Budget Remaining",
    value: "$1,752.15",
    change: "35% left",
    isPositive: true,
    icon: PiggyBank,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Upcoming Bills",
    value: "$892.00",
    change: "3 pending",
    isPositive: false,
    icon: Receipt,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {summaryData.map((item, index) => (
        <Card
          key={index}
          className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-border"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl ${item.bgColor}`}>
              <item.icon className={`size-6 ${item.color}`} />
            </div>
            <div
              className={`text-xs px-2 py-1 rounded-full ${
                item.isPositive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {item.change}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">{item.title}</p>
          <p className="text-2xl">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}
