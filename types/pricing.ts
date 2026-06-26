export type CurrencyCode = "USD" | "INR" | "EUR";
export type BillingInterval = "monthly" | "annual";

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  basePriceUSD: number; // base monthly price in USD
  features: string[];
  ctaText: string;
  isPopular?: boolean;
}

export interface PricingConfig {
  plans: PricingPlan[];
  currencySymbols: Record<CurrencyCode, string>;
  exchangeRates: Record<CurrencyCode, number>;
  regionalMultipliers: Record<CurrencyCode, number>; // PPP adjustment factor
  annualDiscountMultiplier: number; // e.g. 0.8 for 20% discount
}
