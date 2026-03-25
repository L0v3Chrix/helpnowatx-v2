"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Heart } from "lucide-react";

const categories = [
  { name: "Crisis", href: "/crisis", color: "text-red-400" },
  { name: "Food", href: "/food", color: "text-emerald-400" },
  { name: "Housing", href: "/housing", color: "text-indigo-400" },
  { name: "Healthcare", href: "/healthcare", color: "text-sky-400" },
  { name: "Recovery", href: "/recovery", color: "text-purple-400" },
  { name: "Legal", href: "/legal", color: "text-gray-400" },
  { name: "Employment", href: "/employment", color: "text-fuchsia-400" },
  { name: "Transportation", href: "/transportation", color: "text-teal-400" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <header className="bg-hf-elevated border-b border-[var(--hf-glass-border)] sticky top-[44px] z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="text-xl sm:text-2xl font-heading font-semibold text-cream">
              Help Now ATX
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/crisis"
              className="text-red-400 font-medium hover:text-red-300 transition-colors"
            >
              Crisis Help
            </Link>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onClick={() => setResourcesOpen(!resourcesOpen)}
                className="flex items-center gap-1 text-cream hover:text-[var(--hf-accent)] transition-colors"
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
              </button>
              
              {resourcesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-hf-surface rounded-xl shadow-xl border border-[var(--hf-glass-border)] py-2 animate-fade-in">
                  {categories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className={`block px-4 py-2 hover:bg-[var(--hf-glass)] ${cat.color}`}
                      onClick={() => setResourcesOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/quiz"
              className="text-cream hover:text-[var(--hf-accent)] transition-colors"
            >
              Get Matched
            </Link>

            <Link
              href="/about"
              className="text-cream hover:text-[var(--hf-accent)] transition-colors"
            >
              About
            </Link>

            {/* HFF Badge */}
            <Link
              href="https://heartforwardfoundation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--hf-text-muted)] hover:text-[var(--hf-plum-light)] text-sm transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span className="hidden lg:inline">Powered by HFF</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-cream hover:bg-[var(--hf-glass)] rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--hf-glass-border)] animate-slide-up">
            <Link
              href="/crisis"
              className="block py-3 text-red-400 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              🚨 Crisis Help
            </Link>
            
            <div className="py-2">
              <p className="text-[var(--hf-text-muted)] text-sm mb-2">Resources</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className={`py-2 px-3 rounded-lg bg-[var(--hf-glass)] ${cat.color} text-sm`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/quiz"
              className="block py-3 text-cream border-t border-[var(--hf-glass-border)] mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              📋 Get Matched
            </Link>

            <Link
              href="/about"
              className="block py-3 text-cream"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>

            <Link
              href="https://heartforwardfoundation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 py-3 text-[var(--hf-plum-light)] border-t border-[var(--hf-glass-border)] mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Heart className="w-4 h-4 fill-current" />
              Powered by Heart Forward Foundation
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
