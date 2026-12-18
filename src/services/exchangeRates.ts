// Gets today's exchange rate from the internet. This is the ONLY file that talks to the rate service.
//
// The service is Frankfurter (frankfurter.dev): free, no sign-up, and it publishes the
// European Central Bank's daily reference rates. These update once per working day, so they
// are close to the real rate but not identical to what your bank or card will charge.
//
// Every failure (no internet, slow connection, a currency it doesn't know) returns null
// instead of crashing, and the screen then falls back to your last saved rate.

export interface LiveRate {
  rate: number; // how many `to` units one `from` unit is worth
  date: string; // the day the rate was published, "YYYY-MM-DD"
}

// Reads the service's answer, which looks like:
//   { "amount": 1, "base": "JPY", "date": "2026-12-17", "rates": { "MYR": 0.0262 } }
// Returns null if anything is missing or not a sensible number.
export function parseRateResponse(data: unknown, to: string): LiveRate | null {
  if (typeof data !== 'object' || data === null) return null;
  const body = data as Record<string, unknown>;
  const rates = body.rates;
  if (typeof rates !== 'object' || rates === null) return null;
  const rate = (rates as Record<string, unknown>)[to];
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0 || rate > 10_000_000) return null;
  return { rate, date: typeof body.date === 'string' ? body.date : '' };
}

export async function fetchLiveRate(
  from: string,
  to: string,
  timeoutMs = 8000,
  fetchFn: typeof fetch = fetch,
): Promise<LiveRate | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs); // don't wait forever on a bad connection
  try {
    const url = `https://api.frankfurter.dev/v1/latest?base=${encodeURIComponent(from)}&symbols=${encodeURIComponent(to)}`;
    const response = await fetchFn(url, { signal: controller.signal });
    if (!response.ok) return null;
    return parseRateResponse(await response.json(), to);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
