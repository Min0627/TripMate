// Helpers for expenses paid in another currency. No UI code here.

// Turns what someone typed into an exchange rate. Returns null if it isn't usable.
//   "0.031" -> 0.031     "3500" -> 3500     "0,031" -> null (a comma could mean thousands)     "0" -> null
export function parseRate(text: string): number | null {
  const cleaned = text.trim();
  if (cleaned === '' || !/^\d*\.?\d{0,8}$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0 || value > 10_000_000) return null;
  return value;
}

// A rate as text for the rate box: 0.0262 -> "0.0262", 4.23456789 -> "4.2346", 0.000289123 -> "0.00028912".
// Always something parseRate accepts (at most 8 decimals, no exponent like 1e-7).
export function rateToText(rate: number): string {
  const decimals = rate >= 1 ? 4 : 8;
  return rate.toFixed(decimals).replace(/0+$/, '').replace(/\.$/, '');
}

// 1500 JPY at a rate of 0.031 = 46.5 in the trip's currency, rounded to cents.
export function convertAmount(foreignAmount: number, rate: number): number {
  return Math.round(foreignAmount * rate * 100) / 100;
}

// "1 JPY = 0.031 MYR". Shows enough decimals that small rates are not shown as 0.
export function formatRate(rate: number, from: string, to: string): string {
  const shown = rate >= 1 ? Number(rate.toFixed(4)) : Number(rate.toPrecision(3));
  return `1 ${from} = ${shown} ${to}`;
}

export function foreignKey(from: string, to: string): string {
  return `${from}>${to}`;
}
