const features = [
  {
    emoji: "📊",
    title: "Expense Analytics",
    description: "Visualize your spending patterns with detailed charts and insights."
  },
  {
    emoji: "💼",
    title: "Budget Planner",
    description: "Create and manage budgets that help you achieve your financial goals."
  },
  {
    emoji: "🤖",
    title: "AI Insights",
    description: "Get personalized recommendations powered by artificial intelligence."
  },
  {
    emoji: "🏦",
    title: "Savings Tracker",
    description: "Monitor your savings progress and reach your targets faster."
  }
];

export function Features() {
  return (
    <div id="features" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">
            Everything You Need to Manage Money
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to simplify your financial life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-blue-50/50 to-green-50/50 rounded-2xl p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {feature.emoji}
              </div>
              <h3 className="text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}