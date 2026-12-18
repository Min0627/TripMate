// All the bookings for one trip: flights, hotels, trains... with their confirmation codes.
// Fill in the form to add one. Tap a saved booking to edit or delete it.
// Codes and details can be selected: press and hold, then Copy.
// Address:  /trips/<trip id>/bookings

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import BouncyPressable from '../../../components/BouncyPressable';
import Chip from '../../../components/Chip';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useBookings } from '../../../context/BookingsContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { Booking, BookingKind } from '../../../types/booking';
import { BOOKING_KINDS, cleanCode, getBookingsForTrip, getBookingTitle, getKind } from '../../../utils/bookings';
import { confirmDestructive } from '../../../utils/confirm';

export default function BookingsScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { bookings, addBooking, updateBooking, deleteBooking } = useBookings();

  const [editingId, setEditingId] = useState<string | null>(null); // null = adding a new one
  const [kind, setKind] = useState<BookingKind>('flight');
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  const trip = getTripById(id);
  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const tripBookings = getBookingsForTrip(bookings, trip.id);

  const resetForm = () => {
    setEditingId(null);
    setKind('flight');
    setTitle('');
    setCode('');
    setDetails('');
    setError('');
  };

  const startEditing = (booking: Booking) => {
    setEditingId(booking.id);
    setKind(booking.kind);
    setTitle(booking.title);
    setCode(booking.code);
    setDetails(booking.details);
    setError('');
  };

  const handleSave = () => {
    if (title.trim() === '' && code.trim() === '' && details.trim() === '') {
      setError('Add a name or a confirmation code first.');
      return;
    }
    const input = { tripId: trip.id, kind, title: title.trim(), code: cleanCode(code), details: details.trim() };
    if (editingId) updateBooking(editingId, input);
    else addBooking(input);
    resetForm();
  };

  const handleDelete = () => {
    if (!editingId) return;
    const target = tripBookings.find((booking) => booking.id === editingId);
    confirmDestructive(
      'Delete this booking?',
      target ? `“${getBookingTitle(target)}” will be removed.` : 'This booking will be removed.',
      'Delete',
      () => {
        deleteBooking(editingId);
        resetForm();
      },
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: 'Bookings' }} />

      <Text style={styles.formTitle}>{editingId ? 'Edit booking' : 'Add a booking'}</Text>
      <View style={styles.chipRow}>
        {BOOKING_KINDS.map((option) => (
          <Chip
            key={option.id}
            selected={option.id === kind}
            onPress={() => setKind(option.id)}
            accessibilityLabel={`Kind ${option.label}`}
          >
            <Text style={[styles.kindText, option.id === kind && styles.kindTextSelected]}>
              {option.emoji} {option.label}
            </Text>
          </Chip>
        ))}
      </View>

      <TextInput
        style={[styles.input, error !== '' && styles.inputError]}
        value={title}
        onChangeText={(value) => {
          setTitle(value);
          setError('');
        }}
        placeholder="Name, e.g. MH370 KUL to NRT"
        placeholderTextColor={colors.muted}
        maxLength={60}
        accessibilityLabel="Booking name"
      />
      <TextInput
        style={[styles.input, styles.gap, error !== '' && styles.inputError]}
        value={code}
        onChangeText={(value) => {
          setCode(value);
          setError('');
        }}
        placeholder="Confirmation code, e.g. X7K2PQ"
        placeholderTextColor={colors.muted}
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={40}
        accessibilityLabel="Confirmation code"
      />
      <TextInput
        style={[styles.input, styles.multiline, styles.gap]}
        value={details}
        onChangeText={setDetails}
        placeholder="Details (optional): seat, address, phone..."
        placeholderTextColor={colors.muted}
        multiline
        maxLength={300}
        accessibilityLabel="Booking details"
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <View style={styles.actions}>
        <PrimaryButton label={editingId ? 'Save changes' : 'Add booking'} onPress={handleSave} />
        {editingId && <PrimaryButton variant="secondary" label="Cancel" onPress={resetForm} />}
        {editingId && <PrimaryButton variant="danger" label="Delete booking" onPress={handleDelete} />}
      </View>

      <Text style={styles.listTitle}>Saved bookings</Text>
      {tripBookings.length === 0 ? (
        <Text style={styles.empty}>Your bookings will show up here, so you can find a code in seconds.</Text>
      ) : (
        tripBookings.map((booking) => (
          <BouncyPressable
            key={booking.id}
            onPress={() => startEditing(booking)}
            accessibilityRole="button"
            accessibilityLabel={`Edit booking ${getBookingTitle(booking)}`}
            style={[styles.card, booking.id === editingId && styles.cardEditing]}
          >
            <Text style={styles.cardTitle}>
              {getKind(booking.kind).emoji} {getBookingTitle(booking)}
            </Text>
            {booking.code !== '' && booking.title !== '' && (
              <Text selectable style={styles.cardCode}>{booking.code}</Text>
            )}
            {booking.details !== '' && (
              <Text selectable style={styles.cardDetails}>{booking.details}</Text>
            )}
          </BouncyPressable>
        ))
      )}
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  formTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginBottom: spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  kindText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  kindTextSelected: { color: colors.accent },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  inputError: { borderColor: colors.berry },
  multiline: { minHeight: 84, textAlignVertical: 'top' },
  gap: { marginTop: spacing.sm },
  error: { color: colors.berry, fontSize: 13, fontWeight: '600', marginTop: spacing.sm },
  actions: { marginTop: spacing.md, gap: spacing.sm },
  listTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: spacing.xl, marginBottom: spacing.sm },
  empty: { fontSize: 15, color: colors.muted, lineHeight: 21 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  cardEditing: { borderColor: colors.accent },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  cardCode: { fontSize: 22, fontWeight: '800', color: colors.accent, letterSpacing: 2, marginTop: spacing.xs },
  cardDetails: { fontSize: 14, color: colors.muted, lineHeight: 20, marginTop: spacing.xs },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
