// The currencies you can pick from, shown like "Malaysia (MYR)".
// One shared list, so every screen offers the same choices.
// To add one, add a line: [code, name shown to the user].

const LIST: [code: string, label: string][] = [
  ['MYR', 'Malaysia'], ['SGD', 'Singapore'], ['THB', 'Thailand'], ['IDR', 'Indonesia'],
  ['VND', 'Vietnam'], ['PHP', 'Philippines'], ['KHR', 'Cambodia'], ['LAK', 'Laos'],
  ['MMK', 'Myanmar'], ['BND', 'Brunei'], ['JPY', 'Japan'], ['KRW', 'South Korea'],
  ['CNY', 'China'], ['HKD', 'Hong Kong'], ['TWD', 'Taiwan'], ['MOP', 'Macau'],
  ['INR', 'India'], ['LKR', 'Sri Lanka'], ['MVR', 'Maldives'], ['NPR', 'Nepal'],
  ['BDT', 'Bangladesh'], ['PKR', 'Pakistan'], ['AED', 'United Arab Emirates'], ['SAR', 'Saudi Arabia'],
  ['QAR', 'Qatar'], ['JOD', 'Jordan'], ['ILS', 'Israel'], ['TRY', 'Turkey'],
  ['EUR', 'Eurozone'], ['GBP', 'United Kingdom'], ['CHF', 'Switzerland'], ['NOK', 'Norway'],
  ['SEK', 'Sweden'], ['DKK', 'Denmark'], ['ISK', 'Iceland'], ['CZK', 'Czechia'],
  ['PLN', 'Poland'], ['HUF', 'Hungary'], ['RON', 'Romania'], ['USD', 'United States'],
  ['CAD', 'Canada'], ['MXN', 'Mexico'], ['BRL', 'Brazil'], ['ARS', 'Argentina'],
  ['CLP', 'Chile'], ['COP', 'Colombia'], ['PEN', 'Peru'], ['ZAR', 'South Africa'],
  ['EGP', 'Egypt'], ['MAD', 'Morocco'], ['KES', 'Kenya'], ['TZS', 'Tanzania'],
  ['AUD', 'Australia'], ['NZD', 'New Zealand'], ['FJD', 'Fiji'],
];

export interface CurrencyOption {
  code: string;
  label: string; // "Malaysia (MYR)"
  country: string;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = LIST.map(([code, country]) => ({
  code,
  country,
  label: `${country} (${code})`,
}));

// The short row of quick choices (chips). The full list is in the dropdown.
export const CURRENCIES = ['MYR', 'SGD', 'THB', 'IDR', 'JPY', 'KRW', 'USD', 'EUR', 'GBP', 'AUD'];

// "MYR" -> "Malaysia (MYR)". Unknown codes are shown as they are.
export function getCurrencyLabel(code: string): string {
  return CURRENCY_OPTIONS.find((option) => option.code === code)?.label ?? code;
}
