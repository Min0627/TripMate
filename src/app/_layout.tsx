// The root layout wraps every screen in the app.
// Expo Router reads this file automatically.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      {/* Dark status bar icons, because our background is light */}
      <StatusBar style="dark" />
      {/* Hide the default header; the dashboard draws its own heading */}
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
