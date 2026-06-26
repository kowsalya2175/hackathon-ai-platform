import { PricingConfig } from "@/types/pricing";

export const PRICING_CONFIG: PricingConfig = {
  plans: [
    {
      id: "starter",
      name: "Starter",
      description: "Essential data pipelines for developers and growing teams.",
      basePriceUSD: 29,
      features: [
        "Up to 5 data pipelines",
        "100,000 runs per month",
        "5-minute synchronization interval",
        "Standard webhook integrations",
        "Community & Discord support",
      ],
      ctaText: "Start Free Trial",
    },
    {
      id: "professional",
      name: "Professional",
      description: "Advanced automation, unlimited scale, and fine-grained control.",
      basePriceUSD: 99,
      features: [
        "Unlimited data pipelines",
        "1,000,000 runs per month",
        "Real-time streaming integrations",
        "Advanced pipeline filtering & transforms",
        "Email & Chat support (under 2 hours)",
        "Priority infrastructure routing",
      ],
      ctaText: "Upgrade to Pro",
      isPopular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Custom compliance, dedicated capacity, and bespoke integrations.",
      basePriceUSD: 299,
      features: [
        "Dedicated infrastructure cluster",
        "Unlimited runs and bandwidth",
        "Custom enterprise API connector builds",
        "SAML SSO & advanced audit logs",
        "99.99% SLA guarantee",
        "Dedicated Account Manager",
      ],
      ctaText: "Contact Sales",
    },
  ],
  currencySymbols: {
    USD: "$",
    INR: "₹",
    EUR: "€",
  },
  exchangeRates: {
    USD: 1.0,
    INR: 83.5,
    EUR: 0.92,
  },
  regionalMultipliers: {
    USD: 1.0,
    INR: 0.45, // PPP multiplier: lower pricing for Indian market
    EUR: 0.95, // PPP multiplier: slightly adjusted for European market
  },
  annualDiscountMultiplier: 0.8, // 20% discount
};
