"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-card-light/10 bg-[#172B36]/80 py-16" aria-label="Axiom AI Site Footer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Branding & Newsletter column */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <svg
              className="w-6 h-6 text-accent-orange"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
            </svg>
            <span className="font-mono text-base font-bold tracking-wider text-bg-light">
              AXIOM<span className="text-accent-orange">.AI</span>
            </span>
          </div>
          <p className="text-xs text-card-light/65 leading-relaxed max-w-sm">
            Autonomous ingestion agents, LLM type resolution, and self-healing telemetry. Engineered for scaling corporate data infrastructure.
          </p>

          {/* Newsletter Form */}
          <div className="mt-2">
            <span className="font-mono text-[10px] text-card-light/45 uppercase tracking-widest block mb-2">
              System status & updates newsletter
            </span>
            {subscribed ? (
              <div className="text-xs font-mono text-accent-orange">
                ✓ Connection established. Check inbox.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                <input
                  type="email"
                  required
                  placeholder="sysadmin@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 py-2 bg-oceanic-noir border border-card-light/15 text-bg-light font-mono text-xs rounded focus:outline-none focus:border-accent-orange"
                  aria-label="Email address for updates"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-card-light/10 hover:bg-accent-orange hover:text-oceanic-noir text-bg-light font-mono text-xs font-bold rounded transition-colors focus:outline-none"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Resources Columns */}
        <div className="md:col-span-7 grid grid-cols-3 gap-8">
          
          {/* Column 1: Resources */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] text-card-light/40 uppercase tracking-widest font-bold">
              Resources
            </span>
            <ul className="flex flex-col gap-2.5 text-xs text-card-light/70 font-mono">
              <li><a href="#" className="hover:text-accent-orange transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Rust SDKs</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Status Console</a></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] text-card-light/40 uppercase tracking-widest font-bold">
              Company
            </span>
            <ul className="flex flex-col gap-2.5 text-xs text-card-light/70 font-mono">
              <li><a href="#" className="hover:text-accent-orange transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Security audit</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Pricing Matrix</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] text-card-light/40 uppercase tracking-widest font-bold">
              Legal
            </span>
            <ul className="flex flex-col gap-2.5 text-xs text-card-light/70 font-mono">
              <li><a href="#" className="hover:text-accent-orange transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">SLA Agreement</a></li>
              <li><a href="#" className="hover:text-accent-orange transition-colors">DPA Data</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer base metadata */}
      <div className="max-w-7xl mx-auto px-6 border-t border-card-light/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-card-light/35">
        <span>© 2026 Axiom AI, Inc. All rights reserved.</span>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-accent-orange transition-colors" aria-label="Axiom AI Twitter Profile">Twitter/X</a>
          <a href="#" className="hover:text-accent-orange transition-colors" aria-label="Axiom AI GitHub Organization">GitHub</a>
          <a href="#" className="hover:text-accent-orange transition-colors" aria-label="Axiom AI Discord Community">Discord Server</a>
        </div>
      </div>
    </footer>
  );
}
