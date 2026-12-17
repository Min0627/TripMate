// Picks which day an expense belongs to: "Before trip" (flights, hotel bookings), Day 1, Day 2, ...
// A sideways-scrolling row of chips, so it stays one line even on a long trip.

import { ScrollView, StyleSheet, Text } from 'react-native';
import { spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import Chip from './Chip';

interface DayPickerProps {
  dayCount: number;
  value: number; // 0 = before the trip
  onChange: (dayNumber: number) => void;
  zeroLabel?: string; // what to call option 0. Expenses say "Before trip", reminders say "Day before"
}

export default function DayPicker({ dayCount, value, onChange, zeroLabel }: DayPickerProps) {
  const styles = useStyles(createStyles);
  const options = Array.from({ length: dayCount + 1 }, (_, i) => i); // 0, 1, 2, ...
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {options.map((n) => (
        <Chip
          key={n}
          selected={n === value}
          onPress={() => onChange(n)}
          accessibilityLabel={n === 0 ? (zeroLabel ?? 'Before the trip') : `Day ${n}`}
        >
          <Text style={[styles.text, n === value && styles.textSelected]}>
            {n === 0 ? (zeroLabel ?? 'Before trip') : `Day ${n}`}
          </Text>
        </Chip>
      ))}
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    gap: spacing.sm,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  textSelected: {
    color: colors.accent,
  },
});
