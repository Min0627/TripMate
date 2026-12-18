// Remembers the last exchange rate you typed for each pair, like "JPY>MYR" -> 0.031,
// so next time the rate box is already filled in.

import AsyncStorage from '@react-native-async-storage/async-storage';

const RATES_KEY = 'tripmate:rates:v1';

export type RateMap = Record<string, number>;

// Returns the saved rates, an empty map on first launch,
// or null if reading failed (so the caller knows NOT to overwrite saved data).
export async function loadRates(): Promise<RateMap | null> {
  try {
    const json = await AsyncStorage.getItem(RATES_KEY);
    if (json === null) return {};
    const data: unknown = JSON.parse(json);
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {};
    const rates: RateMap = {};
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) rates[key] = value;
    }
    return rates;
  } catch (error) {
    console.warn('Could not load exchange rates:', error);
    return null;
  }
}

export async function saveRates(rates: RateMap): Promise<void> {
  try {
    await AsyncStorage.setItem(RATES_KEY, JSON.stringify(rates));
  } catch (error) {
    console.warn('Could not save exchange rates:', error);
  }
}
