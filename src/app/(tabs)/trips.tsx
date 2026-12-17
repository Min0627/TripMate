// The Trips tab: every saved trip. Coming up first, then past trips.

import { router } from 'expo-router';
import { ActivityIndicator, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Backdrop from '../../components/Backdrop';
import PrimaryButton from '../../components/PrimaryButton';
import TripCard from '../../components/TripCard';
import { ISLAND_CLEARANCE, spacing, Theme } from '../../constants/theme';
import { useTrips } from '../../context/TripsContext';
import { getTripStatus, sortByStartDate } from '../../utils/trips';
import { useStyles, useTheme } from '../../context/ThemeContext';

export default function TripsScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { trips, isLoading } = useTrips();

  const sorted = sortByStartDate(trips);
  const comingUp = sorted.filter((trip) => getTripStatus(trip) !== 'past');
  const past = sorted.filter((trip) => getTripStatus(trip) === 'past').reverse(); // newest first

  // Only include a section if it has trips in it.
  const sections = [
    { title: 'Coming up', data: comingUp },
    { title: 'Past trips', data: past },
  ].filter((section) => section.data.length > 0);

  if (isLoading) {
    return <ActivityIndicator color={colors.accent} style={styles.loader} />;
  }

  return (
    // This screen has no header bar any more, so it draws its own title (like the Home tab).
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Backdrop />
      <SectionList
        sections={sections}
        keyExtractor={(trip) => trip.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        renderItem={({ item }) => (
          <TripCard
            trip={item}
            onPress={() => router.push({ pathname: '/trips/[id]', params: { id: item.id } })}
          />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>All trips</Text>
            <PrimaryButton label="New trip" onPress={() => router.push('/trips/new')} />
            <View style={styles.discoverButton}>
              <PrimaryButton variant="secondary" label="🌍 Discover ideas" onPress={() => router.push('/discover')} />
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No trips yet. Tap “New trip” to plan your first one.</Text>
        }
      />
    </SafeAreaView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loader: {
    marginTop: spacing.xl,
  },
  content: {
    padding: spacing.md,
    paddingBottom: ISLAND_CLEARANCE,
  },
  header: {
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.8,
    marginBottom: spacing.md,
  },
  discoverButton: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  empty: {
    fontSize: 15,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
