"use client";

import React, { useState } from "react";
import { cn } from "@/utils/cn";

interface FeatureItem {
  id: number;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  stats: string;
  spanClass: string; // Tailwind grid span for desktop bento layout
}

const featuresList: FeatureItem[] = [
  {
    id: 0,
    title: "Automated Type Parsing",
    shortDesc: "Instant schema type inference",
    longDesc: "Axiom scans raw JSON, floats, dates, and structural nodes in-flight. It structures and casts un-typed streams to strict DB structures dynamically.",
    icon: "⚡",
    stats: "0.2ms resolution",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: 1,
    title: "Drift Telemetry",
    shortDesc: "Real-time schema changes detection",
    longDesc: "When external APIs update their payload formats, Axiom detects the drift instantly. It caches the schema variation and creates alerts.",
    icon: "👁",
    stats: "Zero drops",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: 2,
    title: "PII Sanitization Shields",
    shortDesc: "Automatic mask sensitive fields",
    longDesc: "Adheres to GDPR/CCPA. In-line processor identifies and masks names, email patterns, and credit card structures at the ingestion edge.",
    icon: "🛡",
    stats: "100% compliance",
    spanClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: 3,
    title: "Edge Transform Engines",
    shortDesc: "V8-powered inline script execution",
    longDesc: "Inject customized typescript transformations directly into the ingestion node. Processes mutations at 20,000 requests per CPU second.",
    icon: "⚙",
    stats: "20k ops/sec",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    title: "Regional Edge Caching",
    shortDesc: "Near-zero remote read overhead",
    longDesc: "We store hot records on local flash nodes near target destinations, slashing database reads by 80% and mitigating rate-limiting errors.",
    icon: "📁",
    stats: "82% Cache Hit",
    spanClass: "md:col-span-1 md:row-span-1",
  },
];

export default function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      id="features"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="features-heading"
    >
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-orange/5 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          CAPABILITIES
        </span>
        <h2
          id="features-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light mb-4"
        >
          Fine-tuned for ingestion excellence.
        </h2>
        <p className="text-sm text-card-light/70 max-w-xl">
          Everything you need to automate corporate data flows at scale, with built-in speed checks and absolute compliance.
        </p>
      </div>

      {/* --- DESKTOP VIEW: INTERACTIVE BENTO GRID --- */}
      <div className="hidden md:grid grid-cols-3 gap-6" role="tablist" aria-label="Platform features bento grid">
        {featuresList.map((feat) => {
          const isActive = activeIndex === feat.id;
          return (
            <div
              key={feat.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`feature-panel-${feat.id}`}
              tabIndex={0}
              onClick={() => setActiveIndex(feat.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setActiveIndex(feat.id);
                }
              }}
              className={cn(
                "glow-card p-8 rounded-xl cursor-pointer transition-all duration-300 relative flex flex-col justify-between group",
                feat.spanClass,
                isActive
                  ? "border-accent-orange/50 bg-accent-orange/[0.02] shadow-[0_0_20px_rgba(255,153,50,0.05)]"
                  : "border-card-light/10"
              )}
            >
              {/* Card top elements */}
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 rounded bg-[#114C5A]/25 border border-card-light/15 flex items-center justify-center text-lg text-accent-orange">
                    {feat.icon}
                  </div>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-card-light/40 group-hover:text-accent-orange/80 transition-colors">
                    {feat.stats}
                  </span>
                </div>
                <h3 className="font-mono text-base font-bold text-bg-light mb-2 group-hover:text-accent-orange transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-card-light/70 leading-relaxed">
                  {feat.longDesc}
                </p>
              </div>

              {/* Selection Dot */}
              <div className="mt-8 flex items-center justify-end">
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-transform duration-300",
                    isActive ? "bg-accent-orange scale-125" : "bg-card-light/20 scale-100"
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* --- MOBILE VIEW: RESPONSIVE ACCORDION --- */}
      <div className="block md:hidden border border-card-light/10 rounded-xl divide-y divide-card-light/10 bg-[#172B36]/40 overflow-hidden">
        {featuresList.map((feat) => {
          const isOpen = activeIndex === feat.id;
          return (
            <div key={feat.id} className="w-full">
              {/* Accordion Header */}
              <button
                onClick={() => toggleAccordion(feat.id)}
                className="w-full text-left p-5 flex items-center justify-between font-mono text-sm font-bold text-bg-light hover:text-accent-orange transition-colors focus:outline-none"
                aria-expanded={isOpen}
                aria-controls={`feature-content-${feat.id}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-accent-orange">{feat.icon}</span>
                  <span>{feat.title}</span>
                </div>
                <span className="text-xs text-card-light/45 transition-transform duration-300">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {/* Accordion Content Panel */}
              <div
                id={`feature-content-${feat.id}`}
                className={cn(
                  "transition-all duration-300 ease-in-out overflow-hidden px-5 bg-card-light/[0.02]",
                  isOpen ? "max-h-[220px] pb-6 pt-2 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="text-xs text-card-light/75 leading-relaxed mb-4">
                  {feat.longDesc}
                </p>
                <div className="flex justify-between items-center text-[10px] font-mono text-card-light/40">
                  <span>METRIC: {feat.stats}</span>
                  <span className="text-accent-orange uppercase font-semibold">Active</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
