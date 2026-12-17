// One reminder in the list: icon, what it is, when it happens, and whether an alert is set.
// Tapping it opens the reminder so you can edit or delete it.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { Reminder, Trip } from '../types/trip';
import { formatShortDate } from '../utils/dates';
import {
  getAlertOption,
  getEventDate,
  getKind,
  getReminderDayLabel,
  getReminderStatus,
  getReminderTitle,
} from '../utils/reminders';
import BouncyPressable from './BouncyPressable';

interface ReminderRowProps {
  trip: Trip;
  reminder: Reminder;
  onPress: () => void;
}

const STATUS_TEXT = { scheduled: 'Alert set', passed: 'Passed', off: 'No alert' };

export default function ReminderRow({ trip, reminder, onPress }: ReminderRowProps) {
  const styles = useStyles(createStyles);
  const status = getReminderStatus(trip, reminder);
  const title = getReminderTitle(reminder);
  const date = formatShortDate(getEventDate(trip, reminder.dayNumber, reminder.time));

  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Reminder ${title}, ${STATUS_TEXT[status]}`}
      style={[styles.row, status === 'passed' && styles.rowPassed]}
    >
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>{getKind(reminder.kind).emoji}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.when}>
          {getReminderDayLabel(reminder.dayNumber)} · {date} · {reminder.time}
        </Text>
        <Text style={styles.alert}>{getAlertOption(reminder.alertBeforeMinutes).label}</Text>
      </View>
      <View style={[styles.pill, status === 'scheduled' && styles.pillOn]}>
        <Text style={[styles.pillText, status === 'scheduled' && styles.pillTextOn]}>{STATUS_TEXT[status]}</Text>
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.sm + 2,
    gap: spacing.sm + 2,
    marginBottom: spacing.sm,
  },
  rowPassed: {
    opacity: 0.6,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
  },
  when: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  alert: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 1,
  },
  pill: {
    backgroundColor: colors.line,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    flexShrink: 0,
  },
  pillOn: {
    backgroundColor: colors.successBg,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.muted,
  },
  pillTextOn: {
    color: colors.successText,
  },
});
