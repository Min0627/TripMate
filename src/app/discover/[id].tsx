// One Discover idea in detail: the day-by-day plan, and a button that makes it your own trip.

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../constants/theme';
import { useItinerary } from '../../context/ItineraryContext';
import { useStyles } from '../../context/ThemeContext';
import { useTrips } from '../../context/TripsContext';
import { getDestination, getNightsLabel } from '../../data/destinations';
import { buildPlansFromDestination, buildTripFromDestination } from '../../utils/discover';

export default function DestinationScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addTrip } = useTrips();
  const { addItem } = useItinerary();
  const [creating, setCreating] = useState(false); // stops a double tap from making two trips

  const destination = getDestination(id);
  if (!destination) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>We couldn’t find that place.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const handleStart = () => {
    if (creating) return;
    setCreating(true);
    const trip = addTrip(buildTripFromDestination(destination));
    buildPlansFromDestination(destination, trip.id).forEach(addItem);
    router.replace({ pathname: '/trips/[id]', params: { id: trip.id } });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: destination.city }} />

      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>{destination.emoji}</Text>
        <Text style={styles.heroCity}>{destination.city}</Text>
        <Text style={styles.heroCountry}>{destination.country} · {getNightsLabel(destination)}</Text>
        <Text style={styles.heroTagline}>{destination.tagline}</Text>
        <Text style={styles.bestFor}>Best for: {destination.bestFor}</Text>
      </View>

      {destination.days.map((stops, index) => (
        <View key={index} style={styles.dayCard}>
          <Text style={styles.dayTitle}>Day {index + 1}</Text>
          {stops.map(([time, title, location]) => (
            <View key={time + title} style={styles.stop}>
              <Text style={styles.time}>{time}</Text>
              <View style={styles.stopText}>
                <Text style={styles.stopTitle}>{title}</Text>
                <Text style={styles.stopLocation}>{location}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}

      <Text style={styles.note}>
        This makes a new trip starting in 30 days with every stop added to your itinerary. Tap Edit on the trip to set
        your real dates and budget, and change anything you like.
      </Text>
      <PrimaryButton label="Start this trip" onPress={handleStart} />
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heroEmoji: { fontSize: 48 },
  heroCity: { fontSize: 26, fontWeight: '800', color: colors.ink, marginTop: spacing.xs },
  heroCountry: { fontSize: 14, fontWeight: '700', color: colors.accent, marginTop: 2 },
  heroTagline: { fontSize: 15, color: colors.ink, textAlign: 'center', marginTop: spacing.sm, lineHeight: 21 },
  bestFor: { fontSize: 13, color: colors.muted, marginTop: spacing.sm, textAlign: 'center' },
  dayCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  dayTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginBottom: spacing.sm },
  stop: { flexDirection: 'row', gap: spacing.md, paddingVertical: 6 },
  time: { width: 48, fontSize: 14, fontWeight: '800', color: colors.accent },
  stopText: { flex: 1 },
  stopTitle: { fontSize: 15, fontWeight: '700', color: colors.ink },
  stopLocation: { fontSize: 13, color: colors.muted, marginTop: 1 },
  note: { fontSize: 13, color: colors.muted, lineHeight: 19, marginVertical: spacing.md },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
