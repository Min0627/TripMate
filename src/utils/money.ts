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

// Like formatMoney, but keeps cents when there are any: 12.5 -> "RM 12.50", 12 -> "RM 12".
// Used for single expenses, where rounding 12.50 up to 13 would look wrong.
export function formatExactMoney(amount: number, currency: string): string {
  const hasCents = Math.abs(amount - Math.round(amount)) > 0.001;
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: hasCents ? 2 : 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  }
}
