"use client";

import React, { useRef } from "react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Axiom completely eliminated our pipeline maintenance debt. We no longer write custom extraction scripts or alert loops. Schema drifts are auto-resolved in-flight.",
    author: "Marc L'Estrange",
    role: "VP of Engineering",
    company: "Snowflake Inc",
    avatar: "M",
  },
  {
    quote: "Ingestion bottlenecking was standard before Axiom. We sync 1.2 billion metrics a day at under 8ms latency. The PPP pricing adjust makes it extremely affordable.",
    author: "Elena Rostova",
    role: "Lead Performance Engineer",
    company: "Stripe",
    avatar: "E",
  },
  {
    quote: "The LLM-driven schema engine is magic. When Salesforce altered its inbound objects, Axiom caught it, mapped the types, and kept our pipeline running without drops.",
    author: "Jameson Miller",
    role: "Director of Data Systems",
    company: "Retool",
    avatar: "J",
  },
  {
    quote: "We replaced three custom streaming clusters with a single Axiom agent hub. Our monthly infrastructure bill dropped by 65% with zero performance lag.",
    author: "Siddharth Nair",
    role: "Principal Architect",
    company: "Swiggy",
    avatar: "S",
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section
      id="testimonials"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 overflow-hidden animate-fade-in-up"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent-orange/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="max-w-2xl">
          <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
            VERIFICATION
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light"
          >
            Reviewed by engineering leaders.
          </h2>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={scrollLeft}
            className="w-10 h-10 border border-card-light/15 bg-card-light/5 hover:border-accent-orange hover:text-accent-orange rounded flex items-center justify-center text-lg text-bg-light transition-all focus:outline-none"
            aria-label="Scroll testimonials left"
          >
            ‹
          </button>
          <button
            onClick={scrollRight}
            className="w-10 h-10 border border-card-light/15 bg-card-light/5 hover:border-accent-orange hover:text-accent-orange rounded flex items-center justify-center text-lg text-bg-light transition-all focus:outline-none"
            aria-label="Scroll testimonials right"
          >
            ›
          </button>
        </div>
      </div>

      {/* Slider list */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4"
        style={{ scrollbarWidth: "none" }}
      >
        {testimonials.map((test, idx) => (
          <div
            key={idx}
            className="snap-start shrink-0 w-[300px] sm:w-[350px] glow-card p-6 rounded-xl flex flex-col justify-between"
          >
            <p className="text-sm text-card-light/80 italic leading-relaxed mb-8">
              "{test.quote}"
            </p>

            <div className="flex items-center gap-3.5 pt-4 border-t border-card-light/10">
              <div className="w-10 h-10 rounded-full bg-accent-orange/10 border border-accent-orange/30 flex items-center justify-center font-mono font-bold text-accent-orange">
                {test.avatar}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono font-bold text-bg-light">{test.author}</span>
                <span className="text-[10px] font-mono text-card-light/45">
                  {test.role}, <span className="text-accent-orange">{test.company}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
