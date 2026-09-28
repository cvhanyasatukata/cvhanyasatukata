"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight,
  ShieldCheck,
  Zap
} from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Fitur", href: "#fitur" },
    { label: "Solusi", href: "#solusi" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Harga", href: "#harga" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-all">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-foreground group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Zap className="h-5 w-5" />
          </div>
          <span className="bg-gradient-to-r from-neutral-900 via-indigo-950 to-neutral-700 bg-clip-text text-transparent dark:from-white dark:to-neutral-300 font-extrabold text-2xl">
                      CV Hanya Satu Kata
                    </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onOpenDemo} className="font-medium">
            Masuk
          </Button>
          <Button 
            size="sm" 
            onClick={onOpenDemo}
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 gap-1.5 font-medium transition-all hover:scale-[1.02]"
          >
            Coba Gratis
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden flex p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-border flex flex-col gap-2.5">
            <Button variant="outline" onClick={() => { setIsOpen(false); onOpenDemo(); }} className="w-full justify-center">
              Masuk Akun
            </Button>
            <Button onClick={() => { setIsOpen(false); onOpenDemo(); }} className="w-full justify-center bg-indigo-600 hover:bg-indigo-700 text-white">
              Coba Gratis Sekarang
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};