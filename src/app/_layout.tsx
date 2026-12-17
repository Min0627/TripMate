// The root layout wraps every screen in the app.
// Expo Router reads this file automatically.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ItineraryProvider } from '../context/ItineraryContext';
import { ProfileProvider } from '../context/ProfileContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { TripsProvider } from '../context/TripsContext';

// This part is split out because it needs the theme, and the theme only exists
// INSIDE <ThemeProvider>.
function ThemedStack() {
  const { theme, colors } = useTheme();

  // The look shared by every screen that shows a header bar with a back button.
  const screenHeader = {
    headerShown: true,
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.accent,
    headerTitleStyle: { color: colors.ink },
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
  };

  return (
    <>
      {/* Light status bar icons on a dark theme, dark icons on a light theme */}
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      {/* Headers are hidden by default. The four main screens live in "(tabs)" and show the
          island bar. The trip page, plan form, New trip and Edit trip sit on top of them
          with a normal back button.
          contentStyle paints every screen's background, so there's no white flash between them. */}
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="trips/new" options={{ ...screenHeader, title: 'New trip' }} />
        <Stack.Screen name="trips/[id]/index" options={{ ...screenHeader, title: 'Trip' }} />
        <Stack.Screen name="trips/[id]/plan" options={{ ...screenHeader, title: 'Add plan' }} />
        <Stack.Screen name="trips/[id]/edit" options={{ ...screenHeader, title: 'Edit trip' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    // These providers make the theme, profile and trips available to every screen below them.
    <ThemeProvider>
      <ProfileProvider>
        <TripsProvider>
          <ItineraryProvider>
            <ThemedStack />
          </ItineraryProvider>
        </TripsProvider>
      </ProfileProvider>
    </ThemeProvider>
  );
}
