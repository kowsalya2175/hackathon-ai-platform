"use client";

import React, { useState } from "react";
import { cn } from "@/utils/cn";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How does the self-healing schema mapping work?",
    answer: "Axiom scans incoming JSON payload keys and values at the ingestion gate. If a mutation or drift occurs (e.g. an API starts sending a string instead of an integer), our LLM-driven parser dynamically matches types, applies sanitization shields, and alerts your team without dropping the raw event.",
  },
  {
    question: "What is the purchasing power parity adjustment?",
    answer: "We believe data engineering tools should be globally accessible. When you select INR or EUR, our pricing engine applies a regional purchasing power multiplier. Changing the currency automatically updates your checkout price, ensuring regional affordability.",
  },
  {
    question: "Can I run inline TypeScript scripts on the edge?",
    answer: "Yes. Axiom features built-in support for V8-powered Edge Transformations. You can write custom mapping logic, filters, or enrichment scripts directly in TypeScript. Scripts execute in-flight with less than 0.5ms overhead.",
  },
  {
    question: "Do you support HIPAA and SOC2 compliance?",
    answer: "Absolutely. Our Enterprise tier offers dedicated cluster routing with local encryption. Our PII Sanitization Shields automatically scan and mask credit card numbers, email fields, and health-related parameters before writing to any target warehouse.",
  },
  {
    question: "Is there a pipeline throughput limit?",
    answer: "Our Starter and Pro tiers feature rolling monthly caps. Our Enterprise tier offers dedicated cluster nodes with unlimited throughput scaling, custom SLA guarantees, and priority routing.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 max-w-4xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="faq-heading"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent-orange/5 blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          TELEMETRY HELPDESK
        </span>
        <h2
          id="faq-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light"
        >
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-4">
        {faqData.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border border-card-light/10 bg-[#172B36]/40 backdrop-blur-sm rounded-lg overflow-hidden transition-all duration-300"
            >
              <h3>
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-6 flex justify-between items-center font-mono text-sm sm:text-base font-bold text-bg-light hover:text-accent-orange transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-orange"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${idx}`}
                >
                  <span>{item.question}</span>
                  <span className="text-xs text-card-light/45 transform transition-transform duration-300 ml-4 shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>

              {/* Collapsible Panel */}
              <div
                id={`faq-content-${idx}`}
                role="region"
                aria-labelledby={`faq-btn-${idx}`}
                className={cn(
                  "transition-all duration-300 ease-in-out overflow-hidden px-6 bg-card-light/[0.015]",
                  isOpen ? "max-h-[300px] pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="text-xs sm:text-sm text-card-light/75 leading-relaxed pt-2">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
