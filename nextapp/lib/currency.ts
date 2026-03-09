/**
 * currency.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Dual-currency formatting for LiberiaMarket.
 *
 * HOW TO UPDATE THE RATE:
 *   Change the LRD_PER_USD constant below. That's the only place to touch.
 *   In production you'd fetch this from the Central Bank of Liberia API or
 *   a forex service and cache it in Redis / revalidate every 24 h.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Approximate exchange rate: 1 USD = 200 LRD (update as needed) */
export const LRD_PER_USD = 200;

/** Format a USD price into both currencies */
export function formatDualCurrency(priceUSD: number): { usd: string; lrd: string } {
  if (priceUSD === 0) return { usd: "Free", lrd: "Free" };

  const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(priceUSD);

  const lrdAmount = Math.round(priceUSD * LRD_PER_USD);
  const lrd = `LRD ${new Intl.NumberFormat("en-LR").format(lrdAmount)}`;

  return { usd, lrd };
}

/** Convert LRD to USD */
export function lrdToUsd(priceInLRD: number): number {
  return Math.round(priceInLRD / LRD_PER_USD);
}
