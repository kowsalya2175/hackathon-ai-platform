"use client";

import React, { useState, useMemo } from "react";
import { PRICING_CONFIG } from "@/constants/pricing";
import { calculatePrice, formatPrice } from "@/pricing-engine/engine";
import { BillingInterval, CurrencyCode, PricingPlan } from "@/types/pricing";
import { cn } from "@/utils/cn";

// Isolated Plan Card component to optimize rendering
const PlanCard = React.memo(({
  plan,
  priceFormatted,
  interval,
  currency,
}: {
  plan: PricingPlan;
  priceFormatted: string;
  interval: BillingInterval;
  currency: CurrencyCode;
}) => {
  return (
    <div
      className={cn(
        "glow-card p-8 rounded-xl flex flex-col justify-between relative transition-all duration-300",
        plan.isPopular
          ? "border-accent-orange/40 bg-accent-orange/[0.01] shadow-[0_0_25px_rgba(255,153,50,0.04)]"
          : "border-card-light/10 bg-[#172B36]/50"
      )}
    >
      {plan.isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-orange text-oceanic-noir font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded">
          RECOMMENDED
        </span>
      )}

      <div>
        {/* Tier Header */}
        <h3 className="font-mono text-lg font-bold text-bg-light mb-2">{plan.name}</h3>
        <p className="text-xs text-card-light/60 min-h-[36px] leading-relaxed mb-6">
          {plan.description}
        </p>

        {/* Dynamic Pricing Text */}
        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-4xl font-mono font-bold text-bg-light tracking-tight">
            {priceFormatted}
          </span>
          <span className="text-xs font-mono text-card-light/45">
            / {interval === "monthly" ? "mo" : "mo billing annual"}
          </span>
        </div>

        {/* Features List */}
        <div className="border-t border-card-light/10 pt-6 mb-8">
          <span className="text-[10px] font-mono text-card-light/40 uppercase tracking-widest block mb-4">
            INCLUDED CAPABILITIES:
          </span>
          <ul className="space-y-3.5 text-xs text-card-light/80">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-accent-orange font-bold font-mono">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action CTA */}
      <button
        className={cn(
          "w-full py-3 font-mono text-xs font-bold tracking-wider rounded transition-all focus:outline-none",
          plan.isPopular
            ? "bg-accent-orange text-oceanic-noir hover:bg-accent-orange/90"
            : "border border-card-light/15 bg-card-light/5 text-bg-light hover:bg-card-light/10 hover:border-card-light/30"
        )}
      >
        {plan.ctaText}
      </button>
    </div>
  );
});

PlanCard.displayName = "PlanCard";

export default function Pricing() {
  const [interval, setIntervalState] = useState<BillingInterval>("monthly");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  // Pre-calculate prices memoized based on interval + currency select
  const calculatedPrices = useMemo(() => {
    return PRICING_CONFIG.plans.reduce((acc, plan) => {
      const price = calculatePrice(plan, currency, interval);
      acc[plan.id] = formatPrice(price, currency);
      return acc;
    }, {} as Record<string, string>);
  }, [currency, interval]);

  return (
    <section
      id="pricing"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="pricing-heading"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-teal-dark/15 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-16 text-center mx-auto">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          MEMBERSHIP OPTIONS
        </span>
        <h2
          id="pricing-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light mb-4"
        >
          Scale dynamically with your requirements.
        </h2>
        <p className="text-sm text-card-light/75 max-w-xl mx-auto">
          Start for free, then upgrade as your cluster and throughput needs grow. No setup fees, no lock-in.
        </p>

        {/* Currency & Billing selectors bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
          {/* Billing interval Toggle */}
          <div className="flex items-center gap-1.5 p-1 border border-card-light/10 bg-[#172B36]/60 rounded">
            <button
              onClick={() => setIntervalState("monthly")}
              className={cn(
                "px-4 py-1.5 font-mono text-xs transition-colors rounded focus:outline-none",
                interval === "monthly" ? "bg-accent-orange text-oceanic-noir" : "text-card-light/60 hover:text-bg-light"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIntervalState("annual")}
              className={cn(
                "px-4 py-1.5 font-mono text-xs transition-colors rounded relative focus:outline-none",
                interval === "annual" ? "bg-accent-orange text-oceanic-noir" : "text-card-light/60 hover:text-bg-light"
              )}
            >
              Annual
              <span className="absolute -top-4 -right-2 px-1.5 py-0.5 bg-[#4ade80]/15 text-[#4ade80] font-mono text-[8px] border border-[#4ade80]/30 rounded">
                -20%
              </span>
            </button>
          </div>

          {/* Currency Select */}
          <div className="flex items-center gap-1.5 p-1 border border-card-light/10 bg-[#172B36]/60 rounded">
            {(["USD", "INR", "EUR"] as CurrencyCode[]).map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={cn(
                  "px-3 py-1.5 font-mono text-xs transition-colors rounded focus:outline-none",
                  currency === cur ? "bg-accent-orange text-oceanic-noir" : "text-card-light/60 hover:text-bg-light"
                )}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PRICING_CONFIG.plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            priceFormatted={calculatedPrices[plan.id]}
            interval={interval}
            currency={currency}
          />
        ))}
      </div>

      {/* Regional PPP Note */}
      <p className="text-center font-mono text-[9px] text-card-light/35 mt-10">
        * Regional adjustments automatically calculated at checkout according to local purchasing power parity rules.
      </p>
    </section>
  );
}
