"use client";

import React, { useState } from "react";
import { cn } from "@/utils/cn";

interface WorkflowStep {
  id: number;
  label: string;
  shortDesc: string;
  description: string;
  highlightNodes: string[]; // nodes to highlight in the SVG
}

const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    label: "Autonomous Ingestion",
    shortDesc: "Agent-managed data extraction",
    description: "Axiom's micro-agents connect directly to transactional databases, SaaS products, and Webhooks. No polling code is needed; extraction is fully event-driven.",
    highlightNodes: ["src-db", "src-api", "src-web", "line-src"],
  },
  {
    id: 2,
    label: "LLM-Driven Schemas",
    shortDesc: "Real-time structure adjustment",
    description: "Our LLM processor parses raw data streams on the fly, auto-detects structural mutations, maps types, and sanitizes sensitive fields in milliseconds.",
    highlightNodes: ["processor", "pulse-ring"],
  },
  {
    id: 3,
    label: "Optimized Regional Delivery",
    shortDesc: "Sub-second database syncing",
    description: "Data is delivered to target data lakes, search indices, or warehouses. Axiom handles caching, automatic retries, backpressure, and upsert logic.",
    highlightNodes: ["dst-dw", "dst-cache", "dst-search", "line-dst"],
  },
];

export default function AISolution() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const currentStep = workflowSteps.find((s) => s.id === activeStep) || workflowSteps[0];

  return (
    <section
      id="pipeline"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="solution-heading"
    >
      <div className="absolute inset-0 engineering-grid pointer-events-none opacity-20" />
      
      {/* Background glow behind diagram */}
      <div className="absolute right-12 top-1/3 w-96 h-96 rounded-full bg-teal-dark/15 blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Pipeline Step Toggles */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
              THE PIPELINE
            </span>
            <h2
              id="solution-heading"
              className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light"
            >
              Self-Healing Data Flows
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {workflowSteps.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={cn(
                    "text-left p-5 border rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-orange",
                    isActive
                      ? "border-accent-orange/40 bg-accent-orange/[0.03] shadow-[0_0_15px_rgba(255,153,50,0.03)]"
                      : "border-card-light/10 bg-[#172B36]/30 hover:border-card-light/25"
                  )}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold px-2 py-0.5 rounded border",
                        isActive
                          ? "text-accent-orange border-accent-orange/30 bg-accent-orange/5"
                          : "text-card-light/40 border-card-light/10"
                      )}
                    >
                      Step 0{step.id}
                    </span>
                    <span className="font-mono text-sm font-bold text-bg-light">
                      {step.label}
                    </span>
                  </div>
                  <p className="text-xs text-card-light/65 leading-relaxed mt-2 pl-1">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive SVG Architecture Diagram */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="w-full border border-card-light/10 bg-[#172B36]/40 rounded-xl p-8 backdrop-blur-sm relative">
            
            {/* Panel details */}
            <div className="absolute top-4 left-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
              <span className="text-[10px] font-mono text-card-light/45 uppercase tracking-widest">
                Active Architecture Stream
              </span>
            </div>

            {/* Interactive SVG */}
            <svg
              className="w-full h-auto max-h-[360px]"
              viewBox="0 0 600 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* --- Grid background lines in SVG --- */}
              <defs>
                <pattern id="svg-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(217,232,226,0.015)" strokeWidth="1" />
                </pattern>
                
                {/* Glow filter */}
                <filter id="svg-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <rect width="600" height="300" fill="url(#svg-grid)" rx="8" />

              {/* --- FLOW LINES --- */}
              {/* Sources to central node */}
              <path
                id="line-src"
                d="M 120 70 Q 200 70 300 150 M 120 150 H 300 M 120 230 Q 200 230 300 150"
                stroke={currentStep.highlightNodes.includes("line-src") ? "#FF9932" : "rgba(217, 232, 226, 0.15)"}
                strokeWidth={currentStep.highlightNodes.includes("line-src") ? "2" : "1.5"}
                strokeDasharray="6 4"
                className={cn("transition-colors duration-500", {
                  "animate-[marquee_2s_linear_infinite]": currentStep.id === 1,
                })}
              />

              {/* Central node to destinations */}
              <path
                id="line-dst"
                d="M 300 150 Q 400 70 480 70 M 300 150 H 480 M 300 150 Q 400 230 480 230"
                stroke={currentStep.highlightNodes.includes("line-dst") ? "#FF9932" : "rgba(217, 232, 226, 0.15)"}
                strokeWidth={currentStep.highlightNodes.includes("line-dst") ? "2" : "1.5"}
                strokeDasharray="6 4"
                className={cn("transition-colors duration-500", {
                  "animate-[marquee_2s_linear_infinite]": currentStep.id === 3,
                })}
              />

              {/* --- SOURCES --- */}
              {/* DB Node */}
              <g id="src-db">
                <rect x="30" y="45" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("src-db") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="75" y="69" fill={currentStep.highlightNodes.includes("src-db") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL</text>
              </g>

              {/* API Node */}
              <g id="src-api">
                <rect x="30" y="130" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("src-api") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="75" y="154" fill={currentStep.highlightNodes.includes("src-api") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">Stripe API</text>
              </g>

              {/* Web Node */}
              <g id="src-web">
                <rect x="30" y="210" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("src-web") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="75" y="234" fill={currentStep.highlightNodes.includes("src-web") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">Webhook</text>
              </g>

              {/* --- CENTRAL PROCESSOR (AXIOM AI CORE) --- */}
              <g id="processor">
                {/* Glow ring */}
                <circle
                  cx="300"
                  cy="150"
                  r={currentStep.id === 2 ? "32" : "28"}
                  fill="none"
                  stroke="#FF9932"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  className={cn("transition-all duration-500", {
                    "animate-spin": currentStep.id === 2,
                    "opacity-0": currentStep.id !== 2,
                  })}
                  filter="url(#svg-glow)"
                />
                
                {/* Center Core */}
                <circle
                  cx="300"
                  cy="150"
                  r="24"
                  fill="#114C5A"
                  stroke={currentStep.highlightNodes.includes("processor") ? "#FF9932" : "rgba(217,232,226,0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
                <text x="300" y="153" fill="#F1F6F4" fontFamily="var(--font-mono)" fontSize="9" fontWeight="bold" textAnchor="middle">AI Core</text>
              </g>

              {/* --- DESTINATIONS --- */}
              {/* DW Node */}
              <g id="dst-dw">
                <rect x="480" y="45" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("dst-dw") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="525" y="69" fill={currentStep.highlightNodes.includes("dst-dw") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">BigQuery</text>
              </g>

              {/* Cache Node */}
              <g id="dst-cache">
                <rect x="480" y="130" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("dst-cache") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="525" y="154" fill={currentStep.highlightNodes.includes("dst-cache") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">Redis DB</text>
              </g>

              {/* Search Node */}
              <g id="dst-search">
                <rect x="480" y="210" width="90" height="40" rx="4" fill="#172B36" stroke={currentStep.highlightNodes.includes("dst-search") ? "#FF9932" : "rgba(217,232,226,0.15)"} strokeWidth="1.5" className="transition-all duration-300" />
                <text x="525" y="234" fill={currentStep.highlightNodes.includes("dst-search") ? "#FF9932" : "#F1F6F4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">Elastic</text>
              </g>
            </svg>

            {/* Metrics footer inside container */}
            <div className="flex justify-between items-center border-t border-card-light/10 pt-4 mt-4 text-[10px] font-mono text-card-light/40">
              <span className="flex items-center gap-1">
                <span>Active Status:</span>
                <span className="text-[#4ade80]">HEALTHY</span>
              </span>
              <span>Processing Latency: 4.8ms</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
