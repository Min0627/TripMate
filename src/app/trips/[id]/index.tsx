// The trip page: a colorful header, then three tabs so nothing is crowded.
//   Plan   = the day-by-day itinerary (tap + to add a plan)
//   Budget = how much you have spent
//   Kit    = everything else: packing, bookings, journal, reminders, sharing
// Opening a trip from anywhere in the app lands here. "Edit" in the header opens the trip form.

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import BudgetCard from '../../../components/BudgetCard';
import DayTabs from '../../../components/DayTabs';
import ExpenseRow from '../../../components/ExpenseRow';
import Fab from '../../../components/Fab';
import ListRow from '../../../components/ListRow';
import PlanItemCard from '../../../components/PlanItemCard';
import PrimaryButton from '../../../components/PrimaryButton';
import SegmentedTabs from '../../../components/SegmentedTabs';
import TripHero from '../../../components/TripHero';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useBookings } from '../../../context/BookingsContext';
import { useExpenses } from '../../../context/ExpensesContext';
import { useItinerary } from '../../../context/ItineraryContext';
import { useJournal } from '../../../context/JournalContext';
import { usePacking } from '../../../context/PackingContext';
import { useReminders } from '../../../context/RemindersContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { getBookingsForTrip } from '../../../utils/bookings';
import { getExpensesForTrip } from '../../../utils/budget';
import { formatLongDate } from '../../../utils/dates';
import { getCurrentDayNumber, getDayCount, getDayDate, getItemsForDay } from '../../../utils/itinerary';
import { getEntriesForTrip } from '../../../utils/journal';
import { getItemsForTrip, getPackedCount } from '../../../utils/packing';
import { buildShareText } from '../../../utils/shareTrip';

type TripTab = 'plan' | 'budget' | 'kit';

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

export default function TripDetailsScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { expenses } = useExpenses();
  const { reminders } = useReminders();
  const { items: packingItems } = usePacking();
  const { entries: journalEntries } = useJournal();
  const { bookings } = useBookings();
  const trip = getTripById(id);

  const [tab, setTab] = useState<TripTab>('plan');
  // Opens on today's day during the trip, otherwise Day 1. The user can then tap any day.
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const dayCount = getDayCount(trip, items);
  const days = Array.from({ length: dayCount }, (_, i) => ({
    dayNumber: i + 1,
    date: getDayDate(trip, i + 1),
  }));
  const day = Math.min(selectedDay ?? getCurrentDayNumber(trip), dayCount);
  const dayItems = getItemsForDay(items, trip.id, day);
  const tripExpenses = getExpensesForTrip(expenses, trip.id);
  const tripPacking = getItemsForTrip(packingItems, trip.id);
  const tripBookings = getBookingsForTrip(bookings, trip.id);
  const tripEntries = getEntriesForTrip(journalEntries, trip.id);
  const tripReminders = reminders.filter((reminder) => reminder.tripId === trip.id);

  // Opens the phone's share sheet (WhatsApp, Messages, Notes...) with the itinerary as text.
  const shareTrip = () => {
    Share.share({ message: buildShareText(trip, items) }).catch(() =>
      Alert.alert('Can’t share right now', 'Something went wrong opening the share menu. Please try again.'),
    );
  };

  const openPlan = (itemId?: string) => {
    router.push({
      pathname: '/trips/[id]/plan',
      params: itemId ? { id: trip.id, day: String(day), itemId } : { id: trip.id, day: String(day) },
    });
  };

  const go = (page: 'budget' | 'packing' | 'bookings' | 'journal' | 'reminders') => {
    router.push({ pathname: `/trips/[id]/${page}`, params: { id: trip.id } });
  };

  const recent = [...tripExpenses].reverse().slice(0, 3);

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: trip.name,
          headerRight: () => (
            <Pressable
              onPress={() => router.push({ pathname: '/trips/[id]/edit', params: { id: trip.id } })}
              accessibilityRole="button"
              accessibilityLabel="Edit trip"
              hitSlop={10}
              style={styles.headerRight}
            >
              <Text style={styles.headerButton}>Edit</Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TripHero trip={trip} variant="header" />

        <View style={styles.body}>
          <SegmentedTabs<TripTab>
            tabs={[
              { id: 'plan', label: 'Plan' },
              { id: 'budget', label: 'Budget' },
              { id: 'kit', label: 'Kit' },
            ]}
            value={tab}
            onChange={setTab}
          />

          {tab === 'plan' && (
            <Animated.View key="plan" entering={FadeIn.duration(220)}>
              <View style={styles.daysWrap}>
                <DayTabs days={days} selectedDay={day} onSelect={setSelectedDay} />
              </View>
              <Text style={styles.dayHeading}>
                Day {day}  ·  {formatLongDate(getDayDate(trip, day))}
              </Text>
              {dayItems.length === 0 ? (
                <View style={styles.empty}>
                  <Text style={styles.emptyEmoji}>🗓️</Text>
                  <Text style={styles.emptyTitle}>Nothing planned for Day {day}</Text>
                  <Text style={styles.emptyText}>Tap + to add a place, a meal or a train. A time is optional.</Text>
                </View>
              ) : (
                dayItems.map((item, index) => (
                  <PlanItemCard
                    key={item.id}
                    item={item}
                    index={index}
                    destination={trip.destination}
                    onPress={() => openPlan(item.id)}
                  />
                ))
              )}
            </Animated.View>
          )}

          {tab === 'budget' && (
            <Animated.View key="budget" entering={FadeIn.duration(220)} style={styles.section}>
              <BudgetCard trip={trip} expenses={tripExpenses} />
              {recent.length > 0 && (
                <>
                  <Text style={styles.dayHeading}>Latest expenses</Text>
                  {recent.map((expense) => (
                    <ExpenseRow
                      key={expense.id}
                      expense={expense}
                      currency={trip.currency}
                      onPress={() =>
                        router.push({
                          pathname: '/trips/[id]/expense',
                          params: { id: trip.id, expenseId: expense.id },
                        })
                      }
                    />
                  ))}
                </>
              )}
              <View style={styles.actions}>
                <PrimaryButton icon="wallet" label="Open budget and add expenses" onPress={() => go('budget')} />
              </View>
            </Animated.View>
          )}

          {tab === 'kit' && (
            <Animated.View key="kit" entering={FadeIn.duration(220)} style={styles.section}>
              <ListRow
                icon="checkbox"
                tint={colors.mint}
                title="Packing list"
                subtitle={tripPacking.length === 0 ? 'Nothing added yet' : `${getPackedCount(tripPacking)} of ${tripPacking.length} packed`}
                accessibilityLabel="Open the packing list"
                onPress={() => go('packing')}
              />
              <ListRow
                icon="ticket"
                tint={colors.coral}
                title="Bookings"
                subtitle={tripBookings.length === 0 ? 'Flights, hotels, tickets' : plural(tripBookings.length, 'booking')}
                accessibilityLabel="Open bookings"
                onPress={() => go('bookings')}
              />
              <ListRow
                icon="book"
                tint={colors.sun}
                title="Journal"
                subtitle={tripEntries.length === 0 ? 'Write down your memories' : plural(tripEntries.length, 'entry').replace('entrys', 'entries')}
                accessibilityLabel="Open the journal"
                onPress={() => go('journal')}
              />
              <ListRow
                icon="notifications"
                tint={colors.lagoon}
                title="Reminders"
                subtitle={tripReminders.length === 0 ? 'Alerts for flights and check-ins' : plural(tripReminders.length, 'reminder')}
                accessibilityLabel="Open reminders"
                onPress={() => go('reminders')}
              />
              <ListRow
                icon="share-outline"
                title="Share trip"
                subtitle="Send the itinerary. Budget stays private"
                accessibilityLabel="Share trip"
                onPress={shareTrip}
              />
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {tab === 'plan' && <Fab label="Add plan" onPress={() => openPlan()} />}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 110 },
  // Phones add their own space at the edge of the header; a web browser doesn't.
  headerRight: { marginRight: Platform.OS === 'web' ? 16 : 0 },
  headerButton: { fontSize: 16, fontWeight: '700', color: colors.accent },
  body: { padding: spacing.md, gap: spacing.md },
  daysWrap: { marginHorizontal: -spacing.md, paddingHorizontal: spacing.md },
  section: { gap: spacing.sm },
  dayHeading: { fontSize: 14, fontWeight: '700', color: colors.muted, marginVertical: spacing.sm },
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
  actions: { marginTop: spacing.sm },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
