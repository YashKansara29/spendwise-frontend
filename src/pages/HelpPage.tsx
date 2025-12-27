import { useState } from "react";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  HelpCircle,
  Mail,
  Send,
  Book,
  MessageCircle,
  Phone,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

const faqs = [
  {
    question: "How do I add a new transaction?",
    answer:
      "To add a new transaction, navigate to the Transactions page and click the 'Add Transaction' button. Fill in the required details including amount, category, type (expense/income), date, and payment method. Click 'Save' to record the transaction.",
  },
  {
    question: "Can I set budget limits for different categories?",
    answer:
      "Yes! Go to the Budgets page and click 'Set New Budget'. Select a category and enter your monthly spending limit. The system will track your spending against this limit and alert you when you're approaching or exceeding it.",
  },
  {
    question: "How do I create a financial goal?",
    answer:
      "Visit the Goals page and click 'Add New Goal'. Enter your goal title, target amount, current savings amount, and deadline. SpendWise will track your progress and provide motivational updates as you work toward achieving your goal.",
  },
  {
    question: "What reports can I generate?",
    answer:
      "The Reports page offers comprehensive financial analysis including income vs expense trends, category breakdowns, savings analysis, and detailed monthly summaries. You can filter by date range and category, and download reports in PDF or CSV format.",
  },
  {
    question: "How do I change my currency preference?",
    answer:
      "Go to Profile & Settings, click on the 'Preferences' tab, and select your preferred currency from the dropdown menu. Your currency choice will be applied across all financial data in the app.",
  },
  {
    question: "Can I export my transaction data?",
    answer:
      "Yes! On the Transactions page, you can use the 'Export CSV' button to download all your transactions. You can also download comprehensive reports from the Reports page in both PDF and CSV formats.",
  },
  {
    question: "How secure is my financial data?",
    answer:
      "SpendWise takes security seriously. All your data is encrypted both in transit and at rest. We use industry-standard security practices and never share your personal financial information with third parties.",
  },
  {
    question: "How do I delete a transaction?",
    answer:
      "Navigate to the Transactions page, find the transaction you want to delete, and click the trash icon in the Actions column. Confirm the deletion when prompted. Note that this action cannot be undone.",
  },
  {
    question: "What are the notification options?",
    answer:
      "In Profile & Settings under the Notifications tab, you can customize email notifications, budget alerts, goal reminders, weekly reports, and transaction alerts. Toggle each option on or off based on your preferences.",
  },
  {
    question: "How can I track my savings rate?",
    answer:
      "Your savings rate is automatically calculated on the Analytics and Reports pages. It shows the percentage of your income that you're saving. The Dashboard also displays summary cards with your current savings information.",
  },
];

export function HelpPage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setContactForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center size-16 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="size-8 text-primary" />
          </div>
          <h1 className="mb-2">Need Help?</h1>
          <p className="text-muted-foreground">
            Find answers to common questions or get in touch with our support team
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-blue-100 rounded-lg mb-3">
                <Book className="size-6 text-blue-600" />
              </div>
              <h3 className="mb-2">Documentation</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Comprehensive guides and tutorials
              </p>
              <Button variant="link" className="p-0">
                View Docs
                <ExternalLink className="size-3 ml-1" />
              </Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-green-100 rounded-lg mb-3">
                <MessageCircle className="size-6 text-green-600" />
              </div>
              <h3 className="mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Chat with our support team
              </p>
              <Button variant="link" className="p-0">
                Start Chat
                <ExternalLink className="size-3 ml-1" />
              </Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-purple-100 rounded-lg mb-3">
                <Phone className="size-6 text-purple-600" />
              </div>
              <h3 className="mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Available Mon-Fri, 9am-5pm
              </p>
              <Button variant="link" className="p-0">
                Call Us
                <ExternalLink className="size-3 ml-1" />
              </Button>
            </div>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card className="p-6 mb-12">
          <h2 className="mb-6">Frequently Asked Questions</h2>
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
        </Card>

        {/* Contact Form */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="mb-2">Still need help?</h2>
            <p className="text-muted-foreground">
              Send us a message and we'll get back to you as soon as possible
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="What is this about?"
                value={contactForm.subject}
                onChange={(e) =>
                  setContactForm({ ...contactForm, subject: e.target.value })
                }
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="message">
                Message <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="message"
                placeholder="Describe your question or issue..."
                rows={6}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                required
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit">
                <Send className="size-4 mr-2" />
                Send Message
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setContactForm({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                  })
                }
              >
                Clear
              </Button>
            </div>
          </form>
        </Card>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Mail className="size-4" />
            <span>Email us directly at</span>
            <a
              href="mailto:support@spendwise.com"
              className="text-primary hover:underline"
            >
              support@spendwise.com
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
