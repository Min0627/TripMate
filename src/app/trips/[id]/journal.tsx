// The journal for one trip: write a memory for a day, with a mood, and read them back.
// Address:  /trips/<trip id>/journal

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Chip from '../../../components/Chip';
import DayPicker from '../../../components/DayPicker';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useItinerary } from '../../../context/ItineraryContext';
import { useJournal } from '../../../context/JournalContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { confirmDestructive } from '../../../utils/confirm';
import { formatLongDate } from '../../../utils/dates';
import { getCurrentDayNumber, getDayCount, getDayDate } from '../../../utils/itinerary';
import { getEntriesForTrip, getMoodLabel, MOODS, sortEntries } from '../../../utils/journal';

export default function JournalScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { entries, addEntry, deleteEntry } = useJournal();

  const trip = getTripById(id);
  const [day, setDay] = useState(trip ? getCurrentDayNumber(trip) : 1);
  const [mood, setMood] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const tripEntries = sortEntries(getEntriesForTrip(entries, trip.id));

  const handleSave = () => {
    if (text.trim() === '') {
      setError('Write a few words about your day first.');
      return;
    }
    addEntry({ tripId: trip.id, dayNumber: day, mood, text });
    setText('');
    setMood('');
    setError('');
  };

  const handleDelete = (entryId: string) => {
    confirmDestructive('Delete this memory?', 'This can’t be undone.', 'Delete', () => deleteEntry(entryId));
  };

  const dayLabel = (n: number) => (n === 0 ? 'Before the trip' : `Day ${n} · ${formatLongDate(getDayDate(trip, n))}`);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: 'Journal' }} />

      <Text style={styles.label}>Which day?</Text>
      <DayPicker dayCount={getDayCount(trip, items)} value={day} onChange={setDay} />

      <Text style={styles.label}>How was it?</Text>
      <View style={styles.chipRow}>
        {MOODS.map((item) => (
          <Chip
            key={item.emoji}
            selected={mood === item.emoji}
            onPress={() => setMood(mood === item.emoji ? '' : item.emoji)}
            accessibilityLabel={`Mood ${item.label}`}
          >
            <Text style={styles.moodText}>{item.emoji} {item.label}</Text>
          </Chip>
        ))}
      </View>

      <TextInput
        style={[styles.input, error !== '' && styles.inputError]}
        value={text}
        onChangeText={(value) => {
          setText(value);
          setError('');
        }}
        placeholder="What happened today? Anything you want to remember..."
        placeholderTextColor={colors.muted}
        multiline
        maxLength={1000}
        accessibilityLabel="Memory text"
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <View style={styles.saveRow}>
        <PrimaryButton label="Save memory" onPress={handleSave} />
      </View>

      {tripEntries.length === 0 ? (
        <Text style={styles.empty}>Your memories will show up here.</Text>
      ) : (
        tripEntries.map((entry) => (
          <View key={entry.id} style={styles.entry}>
            <View style={styles.entryTop}>
              <Text style={styles.entryDay}>
                {entry.mood !== '' ? `${entry.mood} ` : ''}
                {dayLabel(entry.dayNumber)}
              </Text>
              <Pressable
                onPress={() => handleDelete(entry.id)}
                accessibilityRole="button"
                accessibilityLabel={`Delete memory from ${dayLabel(entry.dayNumber)}`}
                hitSlop={8}
              >
                <Text style={styles.delete}>✕</Text>
              </Pressable>
            </View>
            {entry.mood !== '' && <Text style={styles.entryMood}>{getMoodLabel(entry.mood)}</Text>}
            <Text style={styles.entryText}>{entry.text}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  label: { fontSize: 15, fontWeight: '700', color: colors.ink, marginTop: spacing.md, marginBottom: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  moodText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
    minHeight: 110,
    textAlignVertical: 'top',
  },
  inputError: { borderColor: colors.berry },
  error: { color: colors.berry, fontSize: 13, fontWeight: '600', marginTop: spacing.xs },
  saveRow: { marginTop: spacing.md, marginBottom: spacing.lg },
  empty: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: spacing.md },
  entry: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  entryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  entryDay: { flex: 1, fontSize: 14, fontWeight: '800', color: colors.accent },
  delete: { fontSize: 16, color: colors.muted, fontWeight: '700', paddingLeft: spacing.sm },
  entryMood: { fontSize: 12, color: colors.muted, marginTop: 2 },
  entryText: { fontSize: 16, color: colors.ink, lineHeight: 23, marginTop: spacing.sm },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
