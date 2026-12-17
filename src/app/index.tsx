// The dashboard: the first screen users see.
// In Expo Router, app/index.tsx is the home route ("/").

import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BudgetCard from '../components/BudgetCard';
import ItineraryPreview from '../components/ItineraryPreview';
import QuickActions from '../components/QuickActions';
import TripPassCard from '../components/TripPassCard';
import { colors, spacing } from '../constants/theme';
import { sampleExpenses, sampleItinerary, sampleTrip } from '../data/sampleData';
import { getGreeting } from '../utils/dates';

export default function DashboardScreen() {
  return (
    // SafeAreaView keeps content away from the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.greeting}>{getGreeting()}</Text>
        <Text style={styles.heading}>Your next trip</Text>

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
  greeting: {
    fontSize: 15,
    color: colors.muted,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.md,
  },
});
