// One row in the trips list: a colored emoji tile, the name, place, dates and a status pill.

import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { Trip } from '../types/trip';
import { formatShortDate, parseDateString } from '../utils/dates';
import { getTripGradient } from '../utils/tripLook';
import { getStatusLabel, getTripStatus, TripStatus } from '../utils/trips';
import BouncyPressable from './BouncyPressable';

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
      <LinearGradient colors={getTripGradient(trip.destination)} style={styles.tile}>
        <Text style={styles.emoji}>{trip.emoji}</Text>
      </LinearGradient>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>{trip.name}</Text>
        <Text style={styles.meta} numberOfLines={1}>{trip.destination}</Text>
        <Text style={styles.meta}>{dates}</Text>
      </View>
      <View style={[styles.pill, { backgroundColor: pill.background }]}>
        <Text style={[styles.pillText, { color: pill.text }]}>{getStatusLabel(trip)}</Text>
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md - 2,
    marginBottom: spacing.sm + 2,
    ...shadow,
  },
  past: {
    opacity: 0.75,
  },
  tile: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  details: { flex: 1, minWidth: 0 },
  name: { fontSize: 17, fontWeight: '700', color: colors.ink },
  meta: { fontSize: 13, fontWeight: '500', color: colors.muted, marginTop: 1 },
  pill: {
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  pillText: { fontSize: 12, fontWeight: '800' },
});
