import { DashboardNav } from "../components/dashboard/DashboardNav";
import { WelcomeHeader } from "../components/dashboard/WelcomeHeader";
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { ExpenseOverview } from "../components/dashboard/ExpenseOverview";
import { RecentTransactions } from "../components/dashboard/RecentTransactions";
import { BudgetBreakdown } from "../components/dashboard/BudgetBreakdown";
import { AddExpenseButton } from "../components/dashboard/AddExpenseButton";

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      
      <main className="container mx-auto px-6 py-8 max-w-7xl">
        <WelcomeHeader userName="Alex" />
        
        <SummaryCards />
        
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <ExpenseOverview />
          </div>
          <div>
            <BudgetBreakdown />
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentTransactions />
          </div>
          <div className="flex items-end">
            <AddExpenseButton />
          </div>
        </div>
      </main>
    </div>
  );
}
