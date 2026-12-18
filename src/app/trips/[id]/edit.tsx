// Screen for editing or deleting one trip.
// The [id] folder name means the trip's id comes from the address,
// e.g. /trips/abc123/edit.

import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../../components/PrimaryButton';
import TripForm from '../../../components/TripForm';
import { spacing, Theme } from '../../../constants/theme';
import { useExpenses } from '../../../context/ExpensesContext';
import { useItinerary } from '../../../context/ItineraryContext';
import { useBookings } from '../../../context/BookingsContext';
import { useJournal } from '../../../context/JournalContext';
import { usePacking } from '../../../context/PackingContext';
import { useReminders } from '../../../context/RemindersContext';
import { useTrips } from '../../../context/TripsContext';
import { TripInput } from '../../../types/trip';
import { confirmDestructive } from '../../../utils/confirm';
import { useStyles } from '../../../context/ThemeContext';

export default function EditTripScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById, updateTrip, deleteTrip } = useTrips();
  const { deleteItemsForTrip } = useItinerary();
  const { deleteExpensesForTrip } = useExpenses();
  const { deleteItemsForTrip: deletePackingForTrip } = usePacking();
  const { deleteEntriesForTrip } = useJournal();
  const { deleteBookingsForTrip } = useBookings();
  const { rescheduleForTrip, deleteRemindersForTrip } = useReminders();
  const trip = getTripById(id);

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const handleSubmit = (values: TripInput) => {
    updateTrip(trip.id, values);
    // If the dates moved, every alert has to move with them.
    rescheduleForTrip({ ...trip, ...values });
    router.back();
  };

  const handleDelete = () => {
    confirmDestructive(
      'Delete this trip?',
      `“${trip.name}” will be removed from this phone. This can’t be undone.`,
      'Delete',
      () => {
        // Leave the screens first, so they never flash "doesn't exist".
        // dismissTo goes back to the Trips tab, past this screen and the trip page.
        router.dismissTo('/trips');
        deleteTrip(trip.id);
        deleteItemsForTrip(trip.id); // its plans, expenses and reminders go with it
        deleteExpensesForTrip(trip.id);
        deletePackingForTrip(trip.id);
        deleteEntriesForTrip(trip.id);
        deleteBookingsForTrip(trip.id);
        deleteRemindersForTrip(trip.id); // and cancels their phone alerts
      },
    );
  };

  return (
    <TripForm
      initialValues={trip}
      submitLabel="Save changes"
      onSubmit={handleSubmit}
      footer={<PrimaryButton variant="danger" label="Delete trip" onPress={handleDelete} />}
    />
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  missingText: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
  },
});
