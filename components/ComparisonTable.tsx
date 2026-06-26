"use client";

import React from "react";

interface ComparisonRow {
  feature: string;
  axiom: string;
  scripts: string;
  competitors: string;
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Schema Mutation Handlers",
    axiom: "Self-healing in-flight (0ms drop)",
    scripts: "Pipeline breaks (manual fix)",
    competitors: "Quarantine record (alert delay)",
  },
  {
    feature: "Ingestion Sync Latency",
    axiom: "Sub-second (< 8ms streaming)",
    scripts: "Batch interval (hours/days)",
    competitors: "15-minute polling minimum",
  },
  {
    feature: "Edge Transformations",
    axiom: "V8-powered Custom JS/TS scripts",
    scripts: "Custom Python containers",
    competitors: "Drag-and-drop block builders",
  },
  {
    feature: "Resource Scaling Cost",
    axiom: "Dynamic Serverless (pay-per-run)",
    scripts: "High idle cluster overhead",
    competitors: "Fixed seat + capacity license",
  },
  {
    feature: "Regional Data PPP pricing",
    axiom: "Dynamic PPP adjust (INR/EUR/USD)",
    scripts: "N/A (Developer labor hours)",
    competitors: "Flat global pricing models",
  },
];

export default function ComparisonTable() {

  return (
    <section
      id="comparison"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="comparison-heading"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-teal-dark/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-16">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          ARCHITECTURE MATRIX
        </span>
        <h2
          id="comparison-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light mb-4"
        >
          Engineered for modern performance.
        </h2>
        <p className="text-sm text-card-light/75">
          See how Axiom compares to legacy pipeline builders and hand-crafted batch scripts.
        </p>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="w-full overflow-x-auto border border-card-light/15 rounded-xl bg-oceanic-noir/50 backdrop-blur-sm">
        <table className="w-full border-collapse text-left min-w-[700px]">
          
          {/* Table Head */}
          <thead>
            <tr className="border-b border-card-light/10 font-mono text-xs tracking-wider uppercase text-card-light/45">
              <th className="p-6">Feature Capability</th>
              <th className="p-6 bg-accent-orange/[0.02] border-x border-card-light/5 text-accent-orange font-bold">
                Axiom.ai (Autonomous)
              </th>
              <th className="p-6">Custom scripts</th>
              <th className="p-6">Legacy SaaS Suites</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-card-light/10 font-mono text-xs text-card-light/80">
            {comparisonData.map((row, idx) => (
              <tr key={idx} className="hover:bg-card-light/[0.01] transition-colors">
                <td className="p-6 font-bold text-bg-light">{row.feature}</td>
                <td className="p-6 bg-accent-orange/[0.01] border-x border-card-light/5 text-bg-light font-semibold">
                  <span className="text-accent-orange mr-2">✓</span>
                  {row.axiom}
                </td>
                <td className="p-6">{row.scripts}</td>
                <td className="p-6">{row.competitors}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </section>
  );
}
