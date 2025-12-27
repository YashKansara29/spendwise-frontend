import { Linkedin, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-50/30 to-green-50/30 py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">💸</span>
            <span className="text-xl tracking-tight">SpendWise</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#privacy" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <span>·</span>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
            <span>·</span>
            <a href="#terms" className="hover:text-foreground transition-colors">
              Terms
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#linkedin"
              className="p-2 rounded-full bg-white border border-border hover:bg-blue-50 hover:border-blue-300 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5 text-blue-600" />
            </a>
            <a
              href="#instagram"
              className="p-2 rounded-full bg-white border border-border hover:bg-pink-50 hover:border-pink-300 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="size-5 text-pink-600" />
            </a>
            <a
              href="#twitter"
              className="p-2 rounded-full bg-white border border-border hover:bg-blue-50 hover:border-blue-300 transition-all"
              aria-label="Twitter"
            >
              <Twitter className="size-5 text-blue-500" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2025 SpendWise. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
