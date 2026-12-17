// The dashboard: the first screen users see.
// In Expo Router, app/index.tsx is the home route ("/").

import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Backdrop from '../components/Backdrop';
import BouncyPressable from '../components/BouncyPressable';
import BudgetCard from '../components/BudgetCard';
import ItineraryPreview from '../components/ItineraryPreview';
import QuickActions from '../components/QuickActions';
import TripPassCard from '../components/TripPassCard';
import { colors, spacing } from '../constants/theme';
import { useProfile } from '../context/ProfileContext';
import { sampleExpenses, sampleItinerary, sampleTrip } from '../data/sampleData';
import { getGreeting } from '../utils/dates';
import { getDailyTagline } from '../utils/taglines';

export default function DashboardScreen() {
  const { profile } = useProfile();
  const greeting = profile.name === '' ? getGreeting() : `${getGreeting()}, ${profile.name}`;

  return (
    // SafeAreaView keeps content away from the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Backdrop />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.greeting} numberOfLines={1}>{greeting}</Text>
            <Text style={styles.heading}>Your next trip</Text>
            <Text style={styles.tagline}>{getDailyTagline()}</Text>
          </View>
          <BouncyPressable
            onPress={() => router.push('/profile')}
            style={styles.avatarButton}
            accessibilityRole="button"
            accessibilityLabel="Open your profile"
          >
            <Text style={styles.avatarEmoji}>{profile.avatar}</Text>
          </BouncyPressable>
        </View>

        <TripPassCard trip={sampleTrip} />
        <QuickActions />
        <BudgetCard trip={sampleTrip} expenses={sampleExpenses} />
        <ItineraryPreview dayNumber={1} items={sampleItinerary} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerText: {
    flex: 1, // takes the space left of the avatar, so long names don't push it off screen
  },
  greeting: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.muted,
  },
  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.8,
  },
  tagline: {
    fontSize: 15,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  avatarButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.lilac,
    borderWidth: 3,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 26,
  },
});
