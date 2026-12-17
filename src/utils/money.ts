// Formats a number as money, e.g. 1850 + "MYR" -> "RM 1,850".

export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      // Both must be set: setting only the maximum to 0 crashes for
      // currencies that normally show 2 decimals (like MYR).
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    // Fallback if the currency code is invalid or Intl is unavailable.
    return `${currency} ${Math.round(amount).toLocaleString()}`;
  }
}
