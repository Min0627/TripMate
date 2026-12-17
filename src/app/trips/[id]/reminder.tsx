// Add a reminder (flight, train, check-in...) or edit / delete an existing one.
// The address carries what we need:  /trips/<trip id>/reminder              (add)
//                                    /trips/<trip id>/reminder?reminderId=abc  (edit)

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Chip from '../../../components/Chip';
import DayPicker from '../../../components/DayPicker';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useItinerary } from '../../../context/ItineraryContext';
import { SaveOutcome, useReminders } from '../../../context/RemindersContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { ReminderKind } from '../../../types/trip';
import { confirmDestructive } from '../../../utils/confirm';
import { formatLongDate } from '../../../utils/dates';
import { getDayCount, normalizeTime } from '../../../utils/itinerary';
import { ALERT_OPTIONS, getFireDate, hasPassed, getReminderTitle, REMINDER_KINDS } from '../../../utils/reminders';

type FormErrors = Partial<Record<'time', string>>;

export default function ReminderScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id, reminderId } = useLocalSearchParams<{ id: string; reminderId?: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { saveReminder, deleteReminder, getReminderById } = useReminders();

  const trip = getTripById(id);
  const existing = reminderId ? getReminderById(reminderId) : undefined;

  const [kind, setKind] = useState<ReminderKind>(existing?.kind ?? 'flight');
  const [title, setTitle] = useState(existing?.title ?? '');
  const [dayNumber, setDayNumber] = useState(existing?.dayNumber ?? 1);
  const [time, setTime] = useState(existing?.time ?? '');
  const [alertBefore, setAlertBefore] = useState(existing?.alertBeforeMinutes ?? 180);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  if (!trip || (reminderId && !existing)) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This reminder doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  // A live sentence under the form: exactly when the alert will go off.
  const cleanTime = normalizeTime(time);
  let preview = 'Enter the time to see when your alert will go off.';
  let previewIsWarning = false;
  if (cleanTime) {
    const fireAt = getFireDate(trip, { dayNumber, time: cleanTime, alertBeforeMinutes: alertBefore });
    if (hasPassed(fireAt)) {
      preview = 'That alert time has already passed. The reminder will be saved, but no alert will go off.';
      previewIsWarning = true;
    } else {
      preview = `Your alert will go off on ${formatLongDate(fireAt)} at ${String(fireAt.getHours()).padStart(
        2,
        '0',
      )}:${String(fireAt.getMinutes()).padStart(2, '0')}.`;
    }
  }

  const explain = (outcome: SaveOutcome) => {
    if (outcome === 'denied') {
      Alert.alert(
        'Reminder saved, but alerts are off',
        'TripMate isn’t allowed to send notifications. Turn them on in Settings to get your alert.',
        [{ text: 'Not now', style: 'cancel' }, { text: 'Open Settings', onPress: () => Linking.openSettings() }],
      );
    } else if (outcome === 'passed') {
      Alert.alert('Reminder saved', 'That alert time has already passed, so no alert was set.');
    }
  };

  const handleSave = async () => {
    const found: FormErrors = {};
    if (cleanTime === null || cleanTime === '') found.time = 'Add the time, in 24-hour format like 09:30.';
    setErrors(found);
    if (Object.keys(found).length > 0 || !cleanTime) return;

    setSaving(true);
    const outcome = await saveReminder(
      trip,
      { tripId: trip.id, kind, title: title.trim(), dayNumber, time: cleanTime, alertBeforeMinutes: alertBefore },
      existing?.id,
    );
    setSaving(false);
    router.back();
    explain(outcome);
  };

  const handleDelete = () => {
    if (!existing) return;
    confirmDestructive('Delete this reminder?', `“${getReminderTitle(existing)}” and its alert will be removed.`, 'Delete', () => {
      router.back();
      deleteReminder(existing.id);
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: existing ? 'Edit reminder' : 'Add reminder' }} />

      <Text style={styles.label}>What is it?</Text>
      <View style={styles.chipRow}>
        {REMINDER_KINDS.map((option) => (
          <Chip
            key={option.id}
            selected={option.id === kind}
            onPress={() => setKind(option.id)}
            accessibilityLabel={`Kind ${option.label}`}
          >
            <Text style={styles.kindEmoji}>{option.emoji}</Text>
            <Text style={[styles.kindLabel, option.id === kind && styles.kindLabelSelected]}>{option.label}</Text>
          </Chip>
        ))}
      </View>

      <Text style={styles.label}>Name (optional)</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Flight MH370 to Tokyo"
        placeholderTextColor={colors.muted}
        maxLength={50}
      />

      <Text style={styles.label}>Day</Text>
      <DayPicker dayCount={getDayCount(trip, items)} value={dayNumber} onChange={setDayNumber} zeroLabel="Day before" />

      <Text style={styles.label}>Time it happens</Text>
      <TextInput
        style={[styles.input, errors.time && styles.inputError]}
        value={time}
        onChangeText={(text) => {
          setTime(text);
          setErrors({});
        }}
        placeholder="e.g. 09:30"
        placeholderTextColor={colors.muted}
        keyboardType="numbers-and-punctuation"
        maxLength={5}
      />
      {errors.time && <Text style={styles.error}>{errors.time}</Text>}

      <Text style={styles.label}>Alert me</Text>
      <View style={styles.chipRow}>
        {ALERT_OPTIONS.map((option) => (
          <Chip
            key={option.minutes}
            selected={option.minutes === alertBefore}
            onPress={() => setAlertBefore(option.minutes)}
            accessibilityLabel={`Alert ${option.label}`}
          >
            <Text style={[styles.optionText, option.minutes === alertBefore && styles.optionTextSelected]}>
              {option.label}
            </Text>
          </Chip>
        ))}
      </View>

      <Text style={[styles.preview, previewIsWarning && styles.previewWarning]}>{preview}</Text>

      <View style={styles.actions}>
        <PrimaryButton label={saving ? 'Saving...' : existing ? 'Save changes' : 'Add reminder'} onPress={handleSave} />
        {existing && <PrimaryButton variant="danger" label="Delete reminder" onPress={handleDelete} />}
      </View>
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  inputError: {
    borderColor: colors.berry,
  },
  error: {
    color: colors.berry,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  kindEmoji: {
    fontSize: 22,
  },
  kindLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
    marginTop: 2,
  },
  kindLabelSelected: {
    color: colors.accent,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  optionTextSelected: {
    color: colors.accent,
  },
  preview: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.muted,
    marginTop: spacing.md,
    lineHeight: 20,
  },
  previewWarning: {
    color: colors.berry,
  },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
  },
});
