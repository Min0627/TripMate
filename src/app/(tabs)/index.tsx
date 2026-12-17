// The dashboard: the first screen users see.
// It lives in app/(tabs)/index.tsx: the "(tabs)" folder groups the four island-bar screens,
// and index is the Home tab ("/").

import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Backdrop from '../../components/Backdrop';
import BouncyPressable from '../../components/BouncyPressable';
import BudgetCard from '../../components/BudgetCard';
import EmptyTripCard from '../../components/EmptyTripCard';
import ItineraryPreview from '../../components/ItineraryPreview';
import PrimaryButton from '../../components/PrimaryButton';
import QuickActions from '../../components/QuickActions';
import TripPassCard from '../../components/TripPassCard';
import { ISLAND_CLEARANCE, spacing, Theme } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { useItinerary } from '../../context/ItineraryContext';
import { useProfile } from '../../context/ProfileContext';
import { useTrips } from '../../context/TripsContext';
import { getGreeting } from '../../utils/dates';
import { getExpensesForTrip } from '../../utils/budget';
import { getCurrentDayNumber, getItemsForDay } from '../../utils/itinerary';
import { getDailyTagline } from '../../utils/taglines';
import { getFeaturedTrip, getTripStatus } from '../../utils/trips';
import { useStyles, useTheme } from '../../context/ThemeContext';

export default function DashboardScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { profile } = useProfile();
  const { trips, isLoading } = useTrips();
  const { items } = useItinerary();
  const { expenses } = useExpenses();

  const greeting = profile.name === '' ? getGreeting() : `${getGreeting()}, ${profile.name}`;
  const featuredTrip = getFeaturedTrip(trips);

  let heading = 'Your next trip';
  if (!featuredTrip) heading = 'Where to next?';
  else if (getTripStatus(featuredTrip) === 'ongoing') heading = 'Your current trip';

  const openTrip = (id: string) => {
    router.push({ pathname: '/trips/[id]', params: { id } });
  };

  return (
    // SafeAreaView keeps content away from the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Backdrop />
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.greeting} numberOfLines={1}>{greeting}</Text>
          <Text style={styles.heading}>{heading}</Text>
          <Text style={styles.tagline}>{getDailyTagline()}</Text>
        </View>

        {isLoading ? (
          <ActivityIndicator color={colors.accent} style={styles.loader} />
        ) : featuredTrip ? (
          <>
            {/* Tapping the boarding pass opens the trip page. */}
            <BouncyPressable
              onPress={() => openTrip(featuredTrip.id)}
              accessibilityRole="button"
              accessibilityLabel={`Open ${featuredTrip.name}`}
            >
              <TripPassCard trip={featuredTrip} />
            </BouncyPressable>
            <QuickActions
              onAddExpense={() =>
                router.push({ pathname: '/trips/[id]/budget', params: { id: featuredTrip.id } })
              }
              onAddPlan={() =>
                router.push({
                  pathname: '/trips/[id]/plan',
                  params: { id: featuredTrip.id, day: String(getCurrentDayNumber(featuredTrip)) },
                })
              }
            />
            {/* Tap the budget to open the full budget screen, where you log expenses. */}
            <BouncyPressable
              onPress={() => router.push({ pathname: '/trips/[id]/budget', params: { id: featuredTrip.id } })}
              accessibilityRole="button"
              accessibilityLabel="Open the budget"
            >
              <BudgetCard trip={featuredTrip} expenses={getExpensesForTrip(expenses, featuredTrip.id)} />
            </BouncyPressable>
            {/* Today's plans during the trip, or Day 1 before it starts. Tap to open the trip page. */}
            <BouncyPressable
              onPress={() => openTrip(featuredTrip.id)}
              accessibilityRole="button"
              accessibilityLabel="Open the full itinerary"
            >
              <ItineraryPreview
                dayNumber={getCurrentDayNumber(featuredTrip)}
                items={getItemsForDay(items, featuredTrip.id, getCurrentDayNumber(featuredTrip))}
              />
            </BouncyPressable>
          </>
        ) : (
          <EmptyTripCard
            title={trips.length === 0 ? 'No trips yet' : 'No upcoming trips'}
            subtitle={
              trips.length === 0
                ? 'Plan your first getaway. A weekend in Penang counts too.'
                : 'Your past adventures are saved under All trips. Ready for another?'
            }
            onPlanTrip={() => router.push('/trips/new')}
          />
        )}

        {trips.length > 0 && (
          <PrimaryButton
            variant="secondary"
            label={`See all trips (${trips.length})`}
            onPress={() => router.push('/trips')}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: ISLAND_CLEARANCE, // keeps the last card clear of the floating island bar
  },
  loader: {
    marginVertical: spacing.xl,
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
});
