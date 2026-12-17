// The root layout wraps every screen in the app.
// Expo Router reads this file automatically.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../constants/theme';
import { ProfileProvider } from '../context/ProfileContext';
import { TripsProvider } from '../context/TripsContext';

// The look shared by every screen that shows a header bar with a back button.
const screenHeader = {
  headerShown: true,
  headerStyle: { backgroundColor: colors.background },
  headerTintColor: colors.dusk,
  headerTitleStyle: { color: colors.ink },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
};

export default function RootLayout() {
  return (
    // These providers make the profile and the trips available to every screen below them.
    <ProfileProvider>
      <TripsProvider>
        {/* Dark status bar icons, because our background is light */}
        <StatusBar style="dark" />
        {/* Headers are hidden by default. The four main screens live in "(tabs)" and show the
            island bar. New trip and Edit trip sit on top of them with a normal back button. */}
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="trips/new" options={{ ...screenHeader, title: 'New trip' }} />
          <Stack.Screen name="trips/[id]/edit" options={{ ...screenHeader, title: 'Edit trip' }} />
        </Stack>
      </TripsProvider>
    </ProfileProvider>
  );
}
