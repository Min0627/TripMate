// The packing list for one trip: add things, tick them off, remove them.
// Address:  /trips/<trip id>/packing

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import BouncyPressable from '../../../components/BouncyPressable';
import PackingCard from '../../../components/PackingCard';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { usePacking } from '../../../context/PackingContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { getItemsForTrip, hasItemNamed, sortForDisplay, STARTER_ITEMS } from '../../../utils/packing';

export default function PackingScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items, addItems, togglePacked, deleteItem } = usePacking();
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  const trip = getTripById(id);
  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const tripItems = getItemsForTrip(items, trip.id);

  const handleAdd = () => {
    const name = text.trim();
    if (name === '') {
      setMessage('Type what you want to pack, like “Camera”.');
      return;
    }
    if (hasItemNamed(tripItems, name)) {
      setMessage(`“${name}” is already on your list.`);
      return;
    }
    addItems(trip.id, [name]);
    setText('');
    setMessage('');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: 'Packing list' }} />

      <PackingCard items={tripItems} />

      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={(value) => {
            setText(value);
            setMessage('');
          }}
          onSubmitEditing={handleAdd}
          placeholder="Add something to pack"
          placeholderTextColor={colors.muted}
          maxLength={40}
          returnKeyType="done"
          accessibilityLabel="Item name"
        />
        <PrimaryButton label="Add" onPress={handleAdd} />
      </View>
      {message !== '' && <Text style={styles.message}>{message}</Text>}

      {tripItems.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Nothing on your list yet</Text>
          <Text style={styles.emptyText}>Type your own items above, or start with the basics and edit from there.</Text>
          <PrimaryButton
            variant="secondary"
            label="Add the basics"
            onPress={() => addItems(trip.id, STARTER_ITEMS)}
          />
        </View>
      )}

      <View style={styles.list}>
        {sortForDisplay(tripItems).map((item) => (
          <View key={item.id} style={styles.row}>
            <BouncyPressable
              onPress={() => togglePacked(item.id)}
              accessibilityRole="checkbox"
              accessibilityLabel={`${item.name}, ${item.packed ? 'packed' : 'not packed'}`}
              aria-checked={item.packed}
              style={styles.rowMain}
            >
              <View style={[styles.box, item.packed && styles.boxChecked]}>
                {item.packed && <Text style={styles.tick}>✓</Text>}
              </View>
              <Text style={[styles.name, item.packed && styles.namePacked]} numberOfLines={2}>
                {item.name}
              </Text>
            </BouncyPressable>
            <Pressable
              onPress={() => deleteItem(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.name}`}
              hitSlop={8}
              style={styles.remove}
            >
              <Text style={styles.removeText}>✕</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  addRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  message: { color: colors.berry, fontSize: 13, fontWeight: '600', marginTop: spacing.sm },
  empty: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  emptyText: { fontSize: 14, color: colors.muted, lineHeight: 20 },
  list: { marginTop: spacing.lg, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingRight: spacing.sm,
  },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm + 2, padding: spacing.sm + 4 },
  box: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: colors.accent, borderColor: colors.accent },
  tick: { color: colors.surface, fontSize: 16, fontWeight: '900' },
  name: { flex: 1, fontSize: 16, fontWeight: '600', color: colors.ink },
  namePacked: { color: colors.muted, textDecorationLine: 'line-through' },
  remove: { padding: spacing.sm },
  removeText: { fontSize: 16, color: colors.muted, fontWeight: '700' },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
