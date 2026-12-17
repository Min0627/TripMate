// One row in the "All trips" list.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { Trip } from '../types/trip';
import { formatShortDate, parseDateString } from '../utils/dates';
import { getStatusLabel, getTripStatus, TripStatus } from '../utils/trips';
import BouncyPressable from './BouncyPressable';
import { useStyles, useTheme } from '../context/ThemeContext';

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
}

export default function TripCard({ trip, onPress }: TripCardProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  // Colors for the little status pill: coming up, happening now, finished.
  const PILL: Record<TripStatus, { background: string; text: string }> = {
    upcoming: { background: colors.lilac, text: colors.accent },
    ongoing: { background: colors.successBg, text: colors.successText },
    past: { background: colors.line, text: colors.muted },
  };
  const status = getTripStatus(trip);
  const pill = PILL[status];
  const dates = `${formatShortDate(parseDateString(trip.startDate))} to ${formatShortDate(
    parseDateString(trip.endDate),
  )}`;

  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trip.name}, ${trip.destination}, ${dates}`}
      style={[styles.card, status === 'past' && styles.past]}
    >
      <View style={styles.emojiCircle}>
        <Text style={styles.emoji}>{trip.emoji}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>{trip.name}</Text>
        <Text style={styles.meta} numberOfLines={1}>{trip.destination}</Text>
        <Text style={styles.meta}>{dates}</Text>
      </View>
      <View style={[styles.pill, { backgroundColor: pill.background }]}>
        <Text style={[styles.pillText, { color: pill.text }]}>{getStatusLabel(trip)}</Text>
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  past: {
    opacity: 0.7,
  },
  emojiCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
  },
  meta: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  pill: {
    flexShrink: 0, // never squeeze the pill; let the trip name wrap instead
    borderRadius: radius.sm,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '800',
  },
});
