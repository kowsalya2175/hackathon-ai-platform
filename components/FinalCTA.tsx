"use client";

import React from "react";

export default function FinalCTA() {

  return (
    <section
      className="py-24 max-w-7xl mx-auto px-6 relative overflow-hidden animate-fade-in-up"
      aria-labelledby="cta-heading"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 engineering-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-accent-orange/10 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <div className="border border-card-light/15 bg-gradient-to-br from-[#172B36] to-[#114C5A]/40 rounded-2xl p-12 text-center relative z-10 flex flex-col items-center gap-6 shadow-2xl">
        
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold">
          GET STARTED
        </span>
        
        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold tracking-tight text-bg-light max-w-2xl leading-[1.15]"
        >
          Automate your data pipeline operations today.
        </h2>
        
        <p className="text-sm sm:text-base text-card-light/75 max-w-lg leading-relaxed">
          Initialize your first data replication node in under 3 minutes. Zero credit card required to start trial.
        </p>

        {/* Action button */}
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <a
            href="#pricing"
            className="px-8 py-3.5 bg-accent-orange text-oceanic-noir font-mono text-sm font-bold tracking-wider rounded hover:bg-accent-orange/95 transition-all shadow-[0_0_30px_rgba(255,153,50,0.15)] focus:outline-none"
          >
            Launch Console Free
          </a>
          <a
            href="#pricing"
            className="px-8 py-3.5 border border-card-light/15 bg-card-light/5 text-bg-light hover:bg-card-light/10 font-mono text-sm tracking-wide rounded transition-all focus:outline-none"
          >
            Contact System Architect
          </a>
        </div>
      </div>
    </section>
  );
}
