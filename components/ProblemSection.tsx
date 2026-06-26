"use client";

import React from "react";

interface PainPoint {
  step: string;
  title: string;
  metric: string;
  description: string;
  consequence: string;
}

const painPoints: PainPoint[] = [
  {
    step: "01",
    title: "Brittle Schema Sprawl",
    metric: "40% dev time wasted",
    description: "Traditional scripts break the moment upstream databases alter their schemas. Custom glue code decays quickly and requires constant developer maintenance.",
    consequence: "Results in silent failures, corrupted analytical models, and emergency weekend hotfixes.",
  },
  {
    step: "02",
    title: "Ingestion Synchronization Lags",
    metric: "Average lag > 15 mins",
    description: "Standard batch ingestion processes are too slow for modern product requirements. Event-driven synchronization setups require expensive, complex streaming clusters.",
    consequence: "Users view outdated state, causing desynchronized transactions and support ticket spikes.",
  },
  {
    step: "03",
    title: "Astronomical Compute Waste",
    metric: "$15K+ idle spending",
    description: "To prevent ingestion backlogs, clusters are over-provisioned to handle peak traffic. They sit idling at 90% capacity during quiet periods, draining engineering budgets.",
    consequence: "High database bills, wasted resources, and complex autoscaling rules that fail when needed.",
  },
];

export default function ProblemSection() {

  return (
    <section
      id="problems"
      className="py-24 max-w-7xl mx-auto px-6 relative"
      aria-labelledby="problem-heading"
    >
      {/* Background Subtle Glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-accent-orange/5 blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-3xl mb-20 animate-fade-in-up">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          THE BOTTLENECK
        </span>
        <h2
          id="problem-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light mb-6"
        >
          Data engineering shouldn't feel like plumbing.
        </h2>
        <p className="text-base text-card-light/75 max-w-2xl">
          Writing, testing, and debugging custom ingestion scripts is a relic of the past. As data architectures grow, the plumbing approach collapses under its own complexity.
        </p>
      </div>

      {/* Timeline Pain Points Grid */}
      <div className="relative border-l border-card-light/10 ml-4 md:ml-8 pl-8 md:pl-16 space-y-12 animate-fade-in-up delay-200">
        
        {/* Active Line Glow */}
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-orange via-[#114C5A] to-transparent pointer-events-none" />

        {painPoints.map((item, idx) => (
          <div key={item.step} className="relative group">
            
            {/* Timeline dot */}
            <div className="absolute -left-[37px] md:-left-[69px] top-1.5 w-4 h-4 rounded-full bg-oceanic-noir border-2 border-card-light/30 group-hover:border-accent-orange transition-colors duration-300 z-10 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-card-light/10 group-hover:bg-accent-orange transition-colors duration-300" />
            </div>

            {/* Pain Point Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Step indicator and core description */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-mono text-xs text-accent-orange font-semibold">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-mono font-bold text-bg-light group-hover:text-accent-orange transition-colors duration-200">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-card-light/80 leading-relaxed mb-4 max-w-2xl">
                  {item.description}
                </p>
                <div className="text-[11px] font-mono text-card-light/45 flex items-center gap-1.5">
                  <span className="text-red-400">✗</span>
                  <span>{item.consequence}</span>
                </div>
              </div>

              {/* Metric Callout Card */}
              <div className="lg:col-span-4 glow-card p-5 rounded-lg border border-card-light/10 bg-[#172B36]/60 backdrop-blur-sm">
                <span className="font-mono text-xs text-card-light/50 uppercase tracking-wider block mb-1">
                  IMPACT METRIC
                </span>
                <span className="text-lg font-mono font-bold text-bg-light block">
                  {item.metric}
                </span>
                <div className="w-full bg-card-light/5 h-1 rounded mt-3 overflow-hidden">
                  <div
                    className="bg-red-400/70 h-full rounded"
                    style={{ width: idx === 0 ? "75%" : idx === 1 ? "90%" : "60%" }}
                  />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
