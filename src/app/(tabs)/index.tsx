// Home: the first screen. One big card for your current or next trip, quick actions,
// today's plans and the budget, then your other upcoming trips.
// It lives in app/(tabs)/index.tsx: the "(tabs)" folder groups the four tab screens,
// and index is the Home tab ("/").

import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BouncyPressable from '../../components/BouncyPressable';
import BudgetCard from '../../components/BudgetCard';
import EmptyTripCard from '../../components/EmptyTripCard';
import ItineraryPreview from '../../components/ItineraryPreview';
import QuickActions from '../../components/QuickActions';
import SectionTitle from '../../components/SectionTitle';
import TripCard from '../../components/TripCard';
import TripHero from '../../components/TripHero';
import { ISLAND_CLEARANCE, spacing, Theme } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { useItinerary } from '../../context/ItineraryContext';
import { useProfile } from '../../context/ProfileContext';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { useTrips } from '../../context/TripsContext';
import { getExpensesForTrip } from '../../utils/budget';
import { getGreeting } from '../../utils/dates';
import { getCurrentDayNumber, getItemsForDay } from '../../utils/itinerary';
import { getDailyTagline } from '../../utils/taglines';
import { getFeaturedTrip, getTripStatus, sortByStartDate } from '../../utils/trips';

export default function HomeScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { profile } = useProfile();
  const { trips, isLoading } = useTrips();
  const { items } = useItinerary();
  const { expenses } = useExpenses();

  const featuredTrip = getFeaturedTrip(trips);
  const others = sortByStartDate(trips).filter(
    (trip) => trip.id !== featuredTrip?.id && getTripStatus(trip) !== 'past',
  );
  const day = featuredTrip ? getCurrentDayNumber(featuredTrip) : 1;
  const isOngoing = featuredTrip ? getTripStatus(featuredTrip) === 'ongoing' : false;

  const openTrip = (id: string) => router.push({ pathname: '/trips/[id]', params: { id } });

  return (
    // SafeAreaView keeps content away from the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting} numberOfLines={1}>
              {profile.name === '' ? getGreeting() : `${getGreeting()}, ${profile.name}`}
            </Text>
            <Text style={styles.tagline}>{getDailyTagline()}</Text>
          </View>
          <BouncyPressable
            onPress={() => router.push('/profile')}
            accessibilityRole="button"
            accessibilityLabel="Open your profile"
            style={styles.avatar}
          >
            <Text style={styles.avatarEmoji}>{profile.avatar}</Text>
          </BouncyPressable>
        </View>

        {isLoading ? (
          <ActivityIndicator color={colors.accent} style={styles.loader} />
        ) : featuredTrip ? (
          <>
            {/* Tapping the big card opens the trip page. */}
            <BouncyPressable
              onPress={() => openTrip(featuredTrip.id)}
              accessibilityRole="button"
              accessibilityLabel={`Open ${featuredTrip.name}`}
            >
              <TripHero trip={featuredTrip} />
            </BouncyPressable>

            <QuickActions
              onAddExpense={() => router.push({ pathname: '/trips/[id]/budget', params: { id: featuredTrip.id } })}
              onAddPlan={() =>
                router.push({ pathname: '/trips/[id]/plan', params: { id: featuredTrip.id, day: String(day) } })
              }
            />

            <SectionTitle title={isOngoing ? 'Today' : 'Day 1'} actionLabel="Full plan" onAction={() => openTrip(featuredTrip.id)} />
            <ItineraryPreview dayNumber={day} items={getItemsForDay(items, featuredTrip.id, day)} />

            <SectionTitle title="Budget" actionLabel="Open" onAction={() =>
              router.push({ pathname: '/trips/[id]/budget', params: { id: featuredTrip.id } })
            } />
            <BudgetCard trip={featuredTrip} expenses={getExpensesForTrip(expenses, featuredTrip.id)} />

            {others.length > 0 && (
              <>
                <SectionTitle title="Also coming up" actionLabel={`All trips (${trips.length})`} onAction={() => router.push('/trips')} />
                {others.slice(0, 2).map((trip) => (
                  <TripCard key={trip.id} trip={trip} onPress={() => openTrip(trip.id)} />
                ))}
              </>
            )}
          </>
        ) : (
          <EmptyTripCard
            title={trips.length === 0 ? 'No trips yet' : 'No upcoming trips'}
            subtitle={
              trips.length === 0
                ? 'Plan your first getaway. A weekend in Penang counts too.'
                : 'Your past adventures are saved under Trips. Ready for another?'
            }
            onPlanTrip={() => router.push('/trips/new')}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: ISLAND_CLEARANCE },
  loader: { marginTop: spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  headerText: { flex: 1 },
  greeting: { fontSize: 26, fontWeight: '800', color: colors.ink, letterSpacing: -0.6 },
  tagline: { fontSize: 14, fontWeight: '500', color: colors.muted, marginTop: 2 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  avatarEmoji: { fontSize: 24 },
});
