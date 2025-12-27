import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { SignupDialog } from "./SignupDialog";

export function CTA() {
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);

  return (
    <>
      <div className="py-20 bg-gradient-to-br from-blue-500 via-blue-400 to-green-400">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl mb-6">
              Join thousands managing their money smarter
            </h2>
            <p className="text-lg mb-8 opacity-95">
              Start your journey to financial freedom today with SpendWise
            </p>
            <Button
              size="lg"
              onClick={() => setShowSignup(true)}
              className="rounded-full px-10 bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Sign Up Free
            </Button>
          </div>
        </div>
      </div>

      <SignupDialog open={showSignup} onOpenChange={setShowSignup} />
    </>
  );
}