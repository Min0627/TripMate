// The root layout wraps every screen in the app.
// Expo Router reads this file automatically.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../constants/theme';
import { ProfileProvider } from '../context/ProfileContext';

export default function RootLayout() {
  return (
    // ProfileProvider makes the user's profile available to every screen below it.
    <ProfileProvider>
      {/* Dark status bar icons, because our background is light */}
      <StatusBar style="dark" />
      {/* Headers are hidden by default; the dashboard draws its own heading */}
      <Stack screenOptions={{ headerShown: false }}>
        {/* "Home" is the back-button text on iOS. */}
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        {/* The Profile screen shows a normal header with a back button. */}
        <Stack.Screen
          name="profile"
          options={{
            headerShown: true,
            title: 'Profile',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.dusk,
            headerTitleStyle: { color: colors.ink },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
      </Stack>
    </ProfileProvider>
  );
}
