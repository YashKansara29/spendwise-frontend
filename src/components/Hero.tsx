import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Play } from "lucide-react";
import { SignupDialog } from "./SignupDialog";
import { BarChart3, CreditCard, Smartphone } from "lucide-react";

export function Hero() {
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGetStarted = () => {
    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-lg shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💸</span>
              <span className="text-xl tracking-tight">SpendWise</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#home"
                className="text-sm text-foreground/80 hover:text-foreground transition-colors"
              >
                Home
              </a>
              <a
                href="#features"
                className="text-sm text-foreground/80 hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-sm text-foreground/80 hover:text-foreground transition-colors"
              >
                Pricing
              </a>
              <a
                href="#about"
                className="text-sm text-foreground/80 hover:text-foreground transition-colors"
              >
                About
              </a>
            </div>
            <Button
              onClick={() => setShowSignup(true)}
              className="rounded-full px-6 shadow-md hover:shadow-lg transition-all"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div id="home" className="relative pt-32 pb-20 overflow-hidden scroll-mt-20">
        {/* Wave Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50 -z-10" />
        <div className="absolute inset-0 -z-10">
          <svg
            className="absolute bottom-0 w-full h-64 text-blue-50/50"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>

        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl leading-tight">
                Take Control of Your{" "}
                <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                  Finances
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                Track expenses, manage budgets, and save smarter with SpendWise.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={handleGetStarted}
                  className="rounded-full px-8 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all"
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 border-2"
                >
                  <Play className="size-4 mr-2" />
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Right Side - Dashboard Illustration */}
            <div className="relative">
              <div className="relative z-10">
                {/* Main Dashboard Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 border border-border">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg">Dashboard</h3>
                      <div className="flex gap-2">
                        <div className="size-3 rounded-full bg-red-400" />
                        <div className="size-3 rounded-full bg-yellow-400" />
                        <div className="size-3 rounded-full bg-green-400" />
                      </div>
                    </div>

                    {/* Balance Card */}
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                      <p className="text-sm opacity-90">Total Balance</p>
                      <p className="text-3xl mt-2">$12,548.00</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="bg-white/20 rounded-full px-3 py-1 text-xs">
                          +12.5%
                        </div>
                      </div>
                    </div>

                    {/* Mini Chart */}
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <BarChart3 className="size-5 text-green-600" />
                        <span className="text-sm">Expense Analytics</span>
                      </div>
                      <div className="flex items-end gap-1 h-20">
                        {[40, 60, 45, 80, 55, 70, 50].map((height, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-green-500 to-green-400 rounded-t"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Transaction Item */}
                    <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <CreditCard className="size-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Shopping</p>
                        <p className="text-xs text-muted-foreground">Today, 2:30 PM</p>
                      </div>
                      <p className="text-sm">-$45.00</p>
                    </div>
                  </div>
                </div>

                {/* Floating Mobile Mockup */}
                <div className="absolute -bottom-8 -right-8 bg-white rounded-3xl shadow-xl p-3 border border-border w-32 transform rotate-6 hover:rotate-0 transition-transform">
                  <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-2xl p-3 text-white">
                    <Smartphone className="size-6 mx-auto mb-2" />
                    <p className="text-xs text-center">Mobile App</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 size-32 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10" />
              <div className="absolute -bottom-8 -right-8 size-32 bg-green-200 rounded-full blur-3xl opacity-50 -z-10" />
            </div>
          </div>
        </div>
      </div>

      <SignupDialog open={showSignup} onOpenChange={setShowSignup} />
    </>
  );
}