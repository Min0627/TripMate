// Add a plan to a day, or edit / delete an existing one.
// The address carries what we need:  /trips/<trip id>/plan?day=2  (add)
//                                    /trips/<trip id>/plan?day=2&itemId=abc  (edit)

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Chip from '../../../components/Chip';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useItinerary } from '../../../context/ItineraryContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { confirmDestructive } from '../../../utils/confirm';
import { getDayCount, normalizeTime } from '../../../utils/itinerary';

type FormErrors = Partial<Record<'title' | 'time', string>>;

export default function PlanScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id, day, itemId } = useLocalSearchParams<{ id: string; day?: string; itemId?: string }>();
  const { getTripById } = useTrips();
  const { items, addItem, updateItem, deleteItem, getItemById } = useItinerary();

  const trip = getTripById(id);
  const existing = itemId ? getItemById(itemId) : undefined;

  const [dayNumber, setDayNumber] = useState(existing?.dayNumber ?? (Number(day) || 1));
  const [time, setTime] = useState(existing?.time ?? '');
  const [title, setTitle] = useState(existing?.title ?? '');
  const [location, setLocation] = useState(existing?.location ?? '');
  const [note, setNote] = useState(existing?.note ?? '');
  const [errors, setErrors] = useState<FormErrors>({});

  if (!trip || (itemId && !existing)) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This plan doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const dayCount = getDayCount(trip, items);

  const handleSave = () => {
    const found: FormErrors = {};
    if (title.trim() === '') found.title = 'What are you doing? Add a short title.';
    const cleanTime = normalizeTime(time);
    if (cleanTime === null) found.time = 'Use 24-hour time, like 09:30 or 18:45.';
    setErrors(found);
    if (Object.keys(found).length > 0 || cleanTime === null) return;

    const values = {
      tripId: trip.id,
      dayNumber,
      time: cleanTime,
      title: title.trim(),
      location: location.trim(),
      note: note.trim(),
    };
    if (existing) updateItem(existing.id, values);
    else addItem(values);
    router.back();
  };

  const handleDelete = () => {
    if (!existing) return;
    confirmDestructive('Delete this plan?', `“${existing.title}” will be removed.`, 'Delete', () => {
      router.back();
      deleteItem(existing.id);
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: existing ? 'Edit plan' : 'Add plan' }} />

      <Text style={styles.label}>Day</Text>
      <View style={styles.chipRow}>
        {Array.from({ length: dayCount }, (_, i) => i + 1).map((n) => (
          <Chip
            key={n}
            selected={n === dayNumber}
            onPress={() => setDayNumber(n)}
            accessibilityLabel={`Day ${n}`}
          >
            <Text style={[styles.chipText, n === dayNumber && styles.chipTextSelected]}>Day {n}</Text>
          </Chip>
        ))}
      </View>

      <Text style={styles.label}>What are you doing?</Text>
      <TextInput
        style={[styles.input, errors.title && styles.inputError]}
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Senso-ji Temple"
        placeholderTextColor={colors.muted}
        maxLength={60}
      />
      {errors.title && <Text style={styles.error}>{errors.title}</Text>}

      <Text style={styles.label}>Time (optional)</Text>
      <TextInput
        style={[styles.input, errors.time && styles.inputError]}
        value={time}
        onChangeText={setTime}
        placeholder="e.g. 09:30"
        placeholderTextColor={colors.muted}
        keyboardType="numbers-and-punctuation"
        maxLength={5}
      />
      {errors.time ? (
        <Text style={styles.error}>{errors.time}</Text>
      ) : (
        <Text style={styles.hint}>24-hour time. Leave it empty if it can happen any time that day.</Text>
      )}

      <Text style={styles.label}>Place (optional)</Text>
      <TextInput
        style={styles.input}
        value={location}
        onChangeText={setLocation}
        placeholder="e.g. Asakusa, Tokyo"
        placeholderTextColor={colors.muted}
        maxLength={60}
      />

      <Text style={styles.label}>Note (optional)</Text>
      <TextInput
        style={[styles.input, styles.noteInput]}
        value={note}
        onChangeText={setNote}
        placeholder="Tickets, tips, booking number..."
        placeholderTextColor={colors.muted}
        multiline
        maxLength={200}
      />

      <View style={styles.actions}>
        <PrimaryButton label={existing ? 'Save changes' : 'Add plan'} onPress={handleSave} />
        {existing && <PrimaryButton variant="danger" label="Delete plan" onPress={handleDelete} />}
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
  noteInput: {
    minHeight: 90,
    textAlignVertical: 'top',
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
  hint: {
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  chipTextSelected: {
    color: colors.accent,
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
