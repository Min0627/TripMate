// Builds the web address that opens a place in the phone's maps app. No UI code here.
// On iPhone it opens Apple Maps, elsewhere Google Maps (which opens its app if installed).

import { Platform } from 'react-native';

// What to search for. "Senso-ji Temple" + trip to "Tokyo, Japan" becomes
// "Senso-ji Temple, Tokyo, Japan", so the map finds the right one. If the place
// already mentions the city, the city is not added twice.
export function getMapQuery(location: string, destination: string): string {
  const place = location.trim();
  const city = destination.split(',')[0].trim();
  if (place === '') return '';
  if (city === '' || place.toLowerCase().includes(city.toLowerCase())) return place;
  return `${place}, ${destination.trim()}`;
}

export function getMapUrl(query: string, os: string = Platform.OS): string {
  const encoded = encodeURIComponent(query);
  return os === 'ios' ? `https://maps.apple.com/?q=${encoded}` : `https://www.google.com/maps/search/?api=1&query=${encoded}`;
}
