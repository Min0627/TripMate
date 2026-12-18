// The Trips tab: every saved trip. Coming up first, then past trips.

import { router } from 'expo-router';
import { ActivityIndicator, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '../../components/Icon';
import TripCard from '../../components/TripCard';
import { ISLAND_CLEARANCE, spacing, Theme, type } from '../../constants/theme';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { useTrips } from '../../context/TripsContext';
import { getTripStatus, sortByStartDate } from '../../utils/trips';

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
    <SafeAreaView style={styles.screen} edges={['top']}>
      <SectionList
        sections={sections}
        keyExtractor={(trip) => trip.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TripCard
            trip={item}
            onPress={() => router.push({ pathname: '/trips/[id]', params: { id: item.id } })}
          />
        )}
        renderSectionHeader={({ section }) => <Text style={styles.sectionTitle}>{section.title}</Text>}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Trips</Text>
            <Pressable
              onPress={() => router.push('/trips/new')}
              accessibilityRole="button"
              accessibilityLabel="New trip"
              style={styles.addButton}
            >
              <Icon name="add" size={26} color={colors.onDusk} />
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyEmoji}>🧳</Text>
            <Text style={styles.emptyTitle}>No trips yet</Text>
            <Text style={styles.empty}>Tap + to plan your first one, or get ideas in Explore.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  loader: { marginTop: spacing.xl },
  content: { padding: spacing.md, paddingBottom: ISLAND_CLEARANCE },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: { ...type.largeTitle, color: colors.ink },
  addButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.dusk,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.muted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptyBox: { alignItems: 'center', marginTop: spacing.xl, gap: spacing.sm },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: colors.ink },
  empty: { fontSize: 15, color: colors.muted, textAlign: 'center' },
});
