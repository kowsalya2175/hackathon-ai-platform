import { BillingInterval, CurrencyCode, PricingPlan } from "@/types/pricing";
import { PRICING_CONFIG } from "@/constants/pricing";

/**
 * Calculates the monthly price for a plan after exchange rate conversion,
 * regional adjustments (PPP), and annual billing discounts.
 */
export function calculatePrice(
  plan: PricingPlan,
  currency: CurrencyCode,
  interval: BillingInterval
): number {
  const base = plan.basePriceUSD;
  const exchangeRate = PRICING_CONFIG.exchangeRates[currency];
  const pppMultiplier = PRICING_CONFIG.regionalMultipliers[currency];
  
  // Convert and apply regional PPP
  let calculated = base * exchangeRate * pppMultiplier;
  
  // Apply annual discount if billing is annual
  if (interval === "annual") {
    calculated = calculated * PRICING_CONFIG.annualDiscountMultiplier;
  }
  
  // Round to nearest integer (or .99 if desired, let's keep it rounded nicely)
  // For higher currencies like INR, round to nearest 10 or 50, but standard Math.round works perfectly.
  return Math.round(calculated);
}

/**
 * Formats a numeric price into a currency string (e.g., $29, ₹1,200).
 */
export function formatPrice(price: number, currency: CurrencyCode): string {
  const symbol = PRICING_CONFIG.currencySymbols[currency];
  return `${symbol}${price.toLocaleString()}`;
}
