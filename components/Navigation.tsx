"use client";

import React, { useState } from "react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/utils/cn";

interface NavLink {
  label: string;
  href: string;
  id: string;
}

const navLinks: NavLink[] = [
  { label: "Features", href: "#features", id: "features" },
  { label: "AI Pipeline", href: "#pipeline", id: "pipeline" },
  { label: "Dashboard", href: "#dashboard", id: "dashboard" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const activeSection = useActiveSection(navLinks.map((link) => link.id));

  const isScrolled = scrollPosition > 20;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      // Update hash in URL
      window.history.pushState(null, "", href);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-oceanic-noir/70 backdrop-blur-md border-card-light/10 py-3"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between" aria-label="Global navigation">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group focus:outline-none"
          onClick={(e) => handleLinkClick(e, "#")}
          aria-label="Axiom AI Home"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg
              className="w-full h-full text-accent-orange transform transition-transform duration-500 group-hover:rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
              <polyline points="12 22 12 12" />
              <polyline points="12 12 22 8.5" />
              <polyline points="12 12 2 8.5" />
            </svg>
            <div className="absolute inset-0 bg-accent-orange/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-mono text-lg font-bold tracking-wider text-bg-light">
            AXIOM<span className="text-accent-orange">.AI</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  "font-mono text-sm tracking-wide transition-colors relative py-1 focus:outline-none focus-visible:outline-none",
                  isActive ? "text-accent-orange" : "text-card-light/70 hover:text-bg-light"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-accent-orange" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#pricing"
            onClick={(e) => handleLinkClick(e, "#pricing")}
            className="text-sm font-mono text-card-light/70 hover:text-bg-light transition-colors py-2 px-3 focus:outline-none"
          >
            Sign In
          </a>
          <a
            href="#pricing"
            onClick={(e) => handleLinkClick(e, "#pricing")}
            className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-mono tracking-wider font-semibold border border-accent-orange/30 text-accent-orange bg-accent-orange/5 hover:bg-accent-orange hover:text-oceanic-noir transition-all duration-200 rounded focus:outline-none"
          >
            Launch Terminal
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 border border-card-light/10 text-bg-light hover:text-accent-orange focus:outline-none"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[60px] bottom-0 z-40 bg-oceanic-noir border-t border-card-light/10 p-6 md:hidden flex flex-col justify-between transition-all duration-300 ease-in-out",
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={cn(
                "font-mono text-lg tracking-wide border-b border-card-light/5 pb-2 focus:outline-none",
                activeSection === link.id ? "text-accent-orange" : "text-card-light/70"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4 mt-8">
          <a
            href="#pricing"
            onClick={(e) => handleLinkClick(e, "#pricing")}
            className="w-full text-center py-3 border border-card-light/10 rounded font-mono text-sm text-card-light hover:text-bg-light transition-colors focus:outline-none"
          >
            Sign In
          </a>
          <a
            href="#pricing"
            onClick={(e) => handleLinkClick(e, "#pricing")}
            className="w-full text-center py-3 bg-accent-orange text-oceanic-noir rounded font-mono font-semibold text-sm hover:bg-accent-orange/90 transition-all focus:outline-none"
          >
            Launch Terminal
          </a>
        </div>
      </div>
    </header>
  );
}
