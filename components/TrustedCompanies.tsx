"use client";

import React from "react";

interface CompanyLogo {
  name: string;
  svg: React.ReactNode;
}

const companies: CompanyLogo[] = [
  {
    name: "Snowflake",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="currentColor">
        <text x="0" y="22" fontFamily="var(--font-mono)" fontSize="18" fontWeight="bold" letterSpacing="1">SNOWFLAKE</text>
      </svg>
    ),
  },
  {
    name: "Datadog",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="currentColor">
        <text x="0" y="22" fontFamily="var(--font-mono)" fontSize="18" fontWeight="bold" letterSpacing="1">DATADOG</text>
      </svg>
    ),
  },
  {
    name: "Supabase",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="currentColor">
        <text x="0" y="22" fontFamily="var(--font-mono)" fontSize="18" fontWeight="bold" letterSpacing="1">SUPABASE</text>
      </svg>
    ),
  },
  {
    name: "Vercel",
    svg: (
      <svg className="h-5 w-auto animate-pulse" viewBox="0 0 100 25" fill="currentColor">
        <polygon points="10,0 20,18 0,18" />
        <text x="28" y="16" fontFamily="var(--font-mono)" fontSize="16" fontWeight="bold" letterSpacing="1.5">VERCEL</text>
      </svg>
    ),
  },
  {
    name: "HashiCorp",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="currentColor">
        <text x="0" y="22" fontFamily="var(--font-mono)" fontSize="18" fontWeight="bold" letterSpacing="1">HASHICORP</text>
      </svg>
    ),
  },
  {
    name: "MongoDB",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="currentColor">
        <text x="0" y="22" fontFamily="var(--font-mono)" fontSize="18" fontWeight="bold" letterSpacing="1">MONGODB</text>
      </svg>
    ),
  },
];

export default function TrustedCompanies() {
  return (
    <section className="py-12 border-y border-card-light/10 bg-[#172B36]/40 overflow-hidden relative" aria-label="Trusted by engineering teams">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-oceanic-noir to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-oceanic-noir to-transparent z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <h2 className="text-[10px] font-mono tracking-widest text-card-light/40 uppercase text-center font-semibold">
          TRUSTED IN PRODUCTION BY MODERN ENGINEERING TEAMS
        </h2>
      </div>

      {/* Marquee Outer Container */}
      <div className="w-full flex overflow-hidden select-none">
        
        {/* Track 1 */}
        <div className="flex gap-16 items-center min-w-full justify-around animate-marquee shrink-0 hover:[animation-play-state:paused] cursor-pointer">
          {companies.map((company, idx) => (
            <div
              key={`${company.name}-${idx}`}
              className="text-card-light/35 hover:text-accent-orange transition-colors duration-300 py-2"
              title={company.name}
            >
              {company.svg}
            </div>
          ))}
        </div>

        {/* Track 2 (Cloned for seamless infinite scroll loops) */}
        <div className="flex gap-16 items-center min-w-full justify-around animate-marquee shrink-0 hover:[animation-play-state:paused] cursor-pointer" aria-hidden="true">
          {companies.map((company, idx) => (
            <div
              key={`${company.name}-clone-${idx}`}
              className="text-card-light/35 hover:text-accent-orange transition-colors duration-300 py-2"
            >
              {company.svg}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
