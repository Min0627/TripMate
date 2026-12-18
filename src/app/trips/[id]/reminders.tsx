// All reminders for one trip, with a button to add another.

import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Fab from '../../../components/Fab';
import PrimaryButton from '../../../components/PrimaryButton';
import ReminderRow from '../../../components/ReminderRow';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useReminders } from '../../../context/RemindersContext';
import { useStyles } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { sortReminders } from '../../../utils/reminders';

export default function RemindersScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { reminders } = useReminders();
  const trip = getTripById(id);

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const list = sortReminders(trip, reminders.filter((reminder) => reminder.tripId === trip.id));
  const add = () => router.push({ pathname: '/trips/[id]/reminder', params: { id: trip.id } });

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {list.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔔</Text>
            <Text style={styles.emptyTitle}>No reminders yet</Text>
            <Text style={styles.emptyText}>
              Get an alert before a flight, a train or a hotel check-in so you never miss one.
            </Text>
          </View>
        ) : (
          list.map((reminder) => (
            <ReminderRow
              key={reminder.id}
              trip={trip}
              reminder={reminder}
              onPress={() =>
                router.push({ pathname: '/trips/[id]/reminder', params: { id: trip.id, reminderId: reminder.id } })
              }
            />
          ))
        )}
      </ScrollView>
      <Fab label="Add reminder" onPress={add} />
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: 110 },
  empty: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    borderStyle: 'dashed',
    padding: spacing.lg,
    gap: 4,
  },
  emptyEmoji: { fontSize: 36 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center', lineHeight: 20 },
  missing: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
