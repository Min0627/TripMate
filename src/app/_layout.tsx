// The root layout wraps every screen in the app.
// Expo Router reads this file automatically.

import { router, Stack } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ExpensesProvider } from '../context/ExpensesContext';
import { BookingsProvider } from '../context/BookingsContext';
import { ItineraryProvider } from '../context/ItineraryContext';
import { JournalProvider } from '../context/JournalContext';
import { PackingProvider } from '../context/PackingContext';
import { ProfileProvider } from '../context/ProfileContext';
import { RemindersProvider } from '../context/RemindersContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { TripsProvider } from '../context/TripsContext';
import { setUpNotifications, useTappedAlert } from '../services/notifications';

// Tells the phone how to show alerts. Runs once when the app starts.
setUpNotifications();

// This part is split out because it needs the theme, and the theme only exists
// INSIDE <ThemeProvider>.
function ThemedStack() {
  const { theme, colors } = useTheme();

  // Tapping an alert opens that trip's page.
  const tappedAlert = useTappedAlert();
  useEffect(() => {
    if (tappedAlert) {
      router.push({ pathname: '/trips/[id]', params: { id: tappedAlert.tripId } });
    }
  }, [tappedAlert]);

  // The look shared by every screen that shows a header bar with a back button.
  const screenHeader = {
    headerShown: true,
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.accent,
    headerTitleStyle: { color: colors.ink, fontWeight: '700' as const },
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
        <Stack.Screen name="settings" options={{ ...screenHeader, title: 'Settings' }} />
        <Stack.Screen name="discover/[id]" options={{ ...screenHeader, title: 'Idea' }} />
        <Stack.Screen name="trips/new" options={{ ...screenHeader, title: 'New trip' }} />
        <Stack.Screen name="trips/[id]/index" options={{ ...screenHeader, title: 'Trip' }} />
        <Stack.Screen name="trips/[id]/plan" options={{ ...screenHeader, title: 'Add plan' }} />
        <Stack.Screen name="trips/[id]/budget" options={{ ...screenHeader, title: 'Budget' }} />
        <Stack.Screen name="trips/[id]/expense" options={{ ...screenHeader, title: 'Edit expense' }} />
        <Stack.Screen name="trips/[id]/packing" options={{ ...screenHeader, title: 'Packing list' }} />
        <Stack.Screen name="trips/[id]/bookings" options={{ ...screenHeader, title: 'Bookings' }} />
        <Stack.Screen name="trips/[id]/journal" options={{ ...screenHeader, title: 'Journal' }} />
        <Stack.Screen name="trips/[id]/reminders" options={{ ...screenHeader, title: 'Reminders' }} />
        <Stack.Screen name="trips/[id]/reminder" options={{ ...screenHeader, title: 'Add reminder' }} />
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
            <ExpensesProvider>
              <RemindersProvider>
                <PackingProvider>
                  <JournalProvider>
                    <BookingsProvider>
                      <ThemedStack />
                    </BookingsProvider>
                  </JournalProvider>
                </PackingProvider>
              </RemindersProvider>
            </ExpensesProvider>
          </ItineraryProvider>
        </TripsProvider>
      </ProfileProvider>
    </ThemeProvider>
  );
}
