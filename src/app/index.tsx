// The dashboard: the first screen users see.
// In Expo Router, app/index.tsx is the home route ("/").

import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Backdrop from '../components/Backdrop';
import BouncyPressable from '../components/BouncyPressable';
import BudgetCard from '../components/BudgetCard';
import EmptyTripCard from '../components/EmptyTripCard';
import ItineraryPreview from '../components/ItineraryPreview';
import PrimaryButton from '../components/PrimaryButton';
import QuickActions from '../components/QuickActions';
import TripPassCard from '../components/TripPassCard';
import { colors, spacing } from '../constants/theme';
import { useProfile } from '../context/ProfileContext';
import { useTrips } from '../context/TripsContext';
import { getGreeting } from '../utils/dates';
import { getDailyTagline } from '../utils/taglines';
import { getFeaturedTrip, getTripStatus } from '../utils/trips';

export default function DashboardScreen() {
  const { profile } = useProfile();
  const { trips, isLoading } = useTrips();

  const greeting = profile.name === '' ? getGreeting() : `${getGreeting()}, ${profile.name}`;
  const featuredTrip = getFeaturedTrip(trips);

  let heading = 'Your next trip';
  if (!featuredTrip) heading = 'Where to next?';
  else if (getTripStatus(featuredTrip) === 'ongoing') heading = 'Your current trip';

  const openTrip = (id: string) => {
    router.push({ pathname: '/trips/[id]/edit', params: { id } });
  };

  return (
    // SafeAreaView keeps content away from the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Backdrop />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.greeting} numberOfLines={1}>{greeting}</Text>
            <Text style={styles.heading}>{heading}</Text>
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

        {isLoading ? (
          <ActivityIndicator color={colors.dusk} style={styles.loader} />
        ) : featuredTrip ? (
          <>
            {/* Tapping the boarding pass opens the trip so you can edit or delete it. */}
            <BouncyPressable
              onPress={() => openTrip(featuredTrip.id)}
              accessibilityRole="button"
              accessibilityLabel={`Open ${featuredTrip.name}`}
            >
              <TripPassCard trip={featuredTrip} />
            </BouncyPressable>
            <QuickActions />
            {/* Expenses and itineraries arrive in later phases, so these start empty. */}
            <BudgetCard trip={featuredTrip} expenses={[]} />
            <ItineraryPreview dayNumber={1} items={[]} />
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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  loader: {
    marginVertical: spacing.xl,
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
