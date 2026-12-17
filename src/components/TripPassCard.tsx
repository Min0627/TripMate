// The hero of the dashboard: your next trip, styled like a boarding pass.

import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { Trip } from '../types/trip';
import { daysUntil, formatShortDate } from '../utils/dates';

interface TripPassCardProps {
  trip: Trip;
}

// Turns the trip dates into a friendly status. Pure function = easy to test.
function getCountdown(trip: Trip): { value: string; label: string } {
  const days = daysUntil(trip.startDate);
  if (days > 1) return { value: String(days), label: 'days to go' };
  if (days === 1) return { value: '1', label: 'day to go' };
  if (days === 0) return { value: 'Today', label: 'you fly out' };
  if (daysUntil(trip.endDate) >= 0) return { value: 'Now', label: 'trip in progress' };
  return { value: 'Done', label: 'welcome home' };
}

const PERFORATION_DOTS = 18;

export default function TripPassCard({ trip }: TripPassCardProps) {
  const countdown = getCountdown(trip);

  return (
    <View style={styles.pass}>
      <View style={styles.top}>
        <Text style={styles.emoji}>{trip.emoji}</Text>
        <Text style={styles.destination}>{trip.destination}</Text>
        <Text style={styles.tripName}>{trip.name}</Text>
      </View>

      {/* Dotted "tear line". A row of dots is used because dashed borders
          on a single side do not render on iOS. */}
      <View style={styles.perforation}>
        {Array.from({ length: PERFORATION_DOTS }, (_, i) => (
          <View key={i} style={styles.dot} />
        ))}
      </View>

      <View style={styles.bottom}>
        <View>
          <Text style={styles.metaLabel}>Departs</Text>
          <Text style={styles.metaValue}>{formatShortDate(trip.startDate)}</Text>
        </View>
        <View>
          <Text style={styles.metaLabel}>Returns</Text>
          <Text style={styles.metaValue}>{formatShortDate(trip.endDate)}</Text>
        </View>
        <View style={styles.countdown}>
          <Text style={styles.countdownValue}>{countdown.value}</Text>
          <Text style={styles.countdownLabel}>{countdown.label}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pass: {
    backgroundColor: colors.ocean,
    borderRadius: radius.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  top: {
    padding: spacing.lg,
  },
  emoji: {
    fontSize: 36,
    marginBottom: spacing.sm,
  },
  destination: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.onOcean,
    letterSpacing: -0.5,
  },
  tripName: {
    fontSize: 15,
    color: colors.oceanSoft,
    marginTop: spacing.xs,
  },
  perforation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.background,
    opacity: 0.5,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: spacing.lg,
  },
  metaLabel: {
    fontSize: 12,
    color: colors.oceanSoft,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.onOcean,
    marginTop: 2,
  },
  countdown: {
    alignItems: 'flex-end',
  },
  countdownValue: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.sun,
    lineHeight: 38,
  },
  countdownLabel: {
    fontSize: 12,
    color: colors.oceanSoft,
  },
});
