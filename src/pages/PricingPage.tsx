import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Footer } from "../components/Footer";
import {
  Check,
  X,
  Sparkles,
  Building2,
  Zap,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with expense tracking",
    icon: Zap,
    popular: false,
    features: [
      { text: "Basic expense tracking", included: true },
      { text: "Monthly reports", included: true },
      { text: "Up to 100 transactions/month", included: true },
      { text: "Mobile app access", included: true },
      { text: "Email support", included: true },
      { text: "Custom categories", included: false },
      { text: "AI insights", included: false },
      { text: "Priority support", included: false },
      { text: "Team collaboration", included: false },
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "per month",
    description: "Advanced features for serious savers",
    icon: Sparkles,
    popular: true,
    features: [
      { text: "Everything in Free", included: true },
      { text: "Unlimited transactions", included: true },
      { text: "Custom categories & tags", included: true },
      { text: "AI-powered insights", included: true },
      { text: "Budget forecasting", included: true },
      { text: "Priority email support", included: true },
      { text: "Export to CSV/PDF", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Team collaboration", included: false },
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Business",
    price: "$29.99",
    period: "per month",
    description: "Complete solution for teams and businesses",
    icon: Building2,
    popular: false,
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Team dashboard (up to 10 users)", included: true },
      { text: "Advanced team analytics", included: true },
      { text: "Custom integrations (Zapier, API)", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "24/7 priority support", included: true },
      { text: "Custom branding", included: true },
      { text: "SSO & advanced security", included: true },
      { text: "Onboarding & training", included: true },
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const faqs = [
  {
    question: "Can I change my plan later?",
    answer:
      "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges or credits.",
  },
  {
    question: "Is there a free trial for paid plans?",
    answer:
      "Yes! We offer a 14-day free trial for both Pro and Business plans. No credit card required to start your trial.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. There are no cancellation fees, and you'll retain access until the end of your billing period.",
  },
  {
    question: "Do you offer discounts for annual subscriptions?",
    answer:
      "Yes! Save 20% when you choose annual billing instead of monthly. That's 2 months free every year!",
  },
  {
    question: "Is my financial data secure?",
    answer:
      "Absolutely. We use bank-level 256-bit SSL encryption for all data transmission and storage. Your data is backed up daily and we never share it with third parties.",
  },
];

const comparisonFeatures = [
  { feature: "Monthly transactions", free: "100", pro: "Unlimited", business: "Unlimited" },
  { feature: "Budget tracking", free: "3 budgets", pro: "Unlimited", business: "Unlimited" },
  { feature: "Financial goals", free: "2 goals", pro: "Unlimited", business: "Unlimited" },
  { feature: "Reports & analytics", free: "Basic", pro: "Advanced", business: "Enterprise" },
  { feature: "AI insights", free: "—", pro: "✓", business: "✓" },
  { feature: "Team members", free: "1", pro: "1", business: "Up to 10" },
  { feature: "Priority support", free: "—", pro: "Email", business: "24/7 Phone & Email" },
  { feature: "API access", free: "—", pro: "—", business: "✓" },
];

export function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const handlePlanSelect = (planName: string) => {
    if (planName === "Free") {
      toast.success("Redirecting to sign up...");
    } else if (planName === "Business") {
      toast.info("Redirecting to contact form...");
    } else {
      toast.success("Starting your free trial...");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">💸</span>
              <span className="text-xl tracking-tight">SpendWise</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground">
                About
              </Link>
              <Link to="/pricing" className="text-sm text-foreground">
                Pricing
              </Link>
              <Link to="/dashboard/help" className="text-sm text-muted-foreground hover:text-foreground">
                Help
              </Link>
              <Link to="/dashboard">
                <Button size="sm">Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Choose Your Plan
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Flexible options for every kind of saver. Start free and upgrade as you grow.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-3 bg-white rounded-full p-1 shadow-sm">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full text-sm transition-all ${
                  billingCycle === "monthly"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-6 py-2 rounded-full text-sm transition-all ${
                  billingCycle === "annual"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Annual
                <Badge className="ml-2 bg-green-500 hover:bg-green-500">Save 20%</Badge>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const annualPrice = plan.name === "Free" 
                ? "$0" 
                : plan.name === "Pro" 
                ? "$7.99" 
                : "$23.99";

              return (
                <Card
                  key={index}
                  className={`relative p-8 ${
                    plan.highlight
                      ? "border-2 border-primary shadow-xl scale-105"
                      : "border border-border"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${
                      plan.highlight ? "bg-primary/10" : "bg-muted"
                    }`}>
                      <Icon className={`size-6 ${
                        plan.highlight ? "text-primary" : "text-muted-foreground"
                      }`} />
                    </div>
                    <h3>{plan.name}</h3>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl">
                        {billingCycle === "monthly" ? plan.price : annualPrice}
                      </span>
                      {plan.price !== "$0" && (
                        <span className="text-muted-foreground">/{billingCycle === "monthly" ? "mo" : "mo"}</span>
                      )}
                    </div>
                    {billingCycle === "annual" && plan.price !== "$0" && (
                      <p className="text-sm text-muted-foreground">
                        Billed annually (${plan.name === "Pro" ? "95.88" : "287.88"}/year)
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground mt-2">
                      {plan.description}
                    </p>
                  </div>

                  <Button
                    className={`w-full mb-6 ${
                      plan.highlight
                        ? "bg-primary hover:bg-primary/90"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                    onClick={() => handlePlanSelect(plan.name)}
                  >
                    {plan.cta}
                    <ArrowRight className="size-4 ml-2" />
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm"
                      >
                        {feature.included ? (
                          <Check className="size-5 text-green-600 shrink-0 mt-0.5" />
                        ) : (
                          <X className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feature.included ? "" : "text-muted-foreground"
                          }
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl mb-4">Feature Comparison</h2>
              <p className="text-lg text-muted-foreground">
                See what's included in each plan
              </p>
            </div>

            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4">Feature</th>
                      <th className="text-center p-4">Free</th>
                      <th className="text-center p-4 bg-primary/5">Pro</th>
                      <th className="text-center p-4">Business</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((item, index) => (
                      <tr key={index} className="border-t">
                        <td className="p-4 text-sm">{item.feature}</td>
                        <td className="p-4 text-center text-sm text-muted-foreground">
                          {item.free}
                        </td>
                        <td className="p-4 text-center text-sm bg-primary/5">
                          {item.pro}
                        </td>
                        <td className="p-4 text-center text-sm text-muted-foreground">
                          {item.business}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <HelpCircle className="size-4" />
                <span className="text-sm">FAQ</span>
              </div>
              <h2 className="text-3xl md:text-4xl mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about our pricing
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12 text-center p-8 bg-muted/30 rounded-lg">
              <h3 className="mb-2">Still have questions?</h3>
              <p className="text-muted-foreground mb-4">
                Our support team is here to help you find the perfect plan.
              </p>
              <Link to="/dashboard/help">
                <Button variant="outline">
                  Contact Support
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-blue-50 to-green-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-4">
              Ready to Take Control of Your Finances?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users who are already tracking smarter with SpendWise.
              Start free today — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
