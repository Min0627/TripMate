// A row of "Day 1, Day 2, ..." tabs you can swipe sideways. The selected day is highlighted.

import { ScrollView, StyleSheet, Text } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { formatShortDate } from '../utils/dates';
import BouncyPressable from './BouncyPressable';

interface DayTabsProps {
  days: { dayNumber: number; date: Date }[];
  selectedDay: number;
  onSelect: (dayNumber: number) => void;
}

export default function DayTabs({ days, selectedDay, onSelect }: DayTabsProps) {
  const styles = useStyles(createStyles);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {days.map(({ dayNumber, date }) => {
        const selected = dayNumber === selectedDay;
        return (
          <BouncyPressable
            key={dayNumber}
            onPress={() => onSelect(dayNumber)}
            accessibilityRole="button"
            accessibilityLabel={`Day ${dayNumber}`}
            aria-selected={selected}
            style={[styles.tab, selected && styles.tabSelected]}
          >
            <Text style={[styles.day, selected && styles.daySelected]}>Day {dayNumber}</Text>
            <Text style={[styles.date, selected && styles.dateSelected]}>{formatShortDate(date)}</Text>
          </BouncyPressable>
        );
      })}
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  tab: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingVertical: spacing.sm,
    paddingHorizontal: 14,
    alignItems: 'center',
    minWidth: 78,
  },
  tabSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.lilac,
  },
  day: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
  },
  daySelected: {
    color: colors.accent,
  },
  date: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 1,
  },
  dateSelected: {
    color: colors.ink,
  },
});
