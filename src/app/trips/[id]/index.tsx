// The trip page: a summary of the trip and its itinerary, one tab per day.
// Opening a trip from anywhere in the app lands here. "Edit" in the header opens the trip form.

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Backdrop from '../../../components/Backdrop';
import BouncyPressable from '../../../components/BouncyPressable';
import BudgetCard from '../../../components/BudgetCard';
import DayTabs from '../../../components/DayTabs';
import PackingCard from '../../../components/PackingCard';
import PlanItemCard from '../../../components/PlanItemCard';
import ReminderRow from '../../../components/ReminderRow';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useExpenses } from '../../../context/ExpensesContext';
import { useItinerary } from '../../../context/ItineraryContext';
import { usePacking } from '../../../context/PackingContext';
import { useReminders } from '../../../context/RemindersContext';
import { useStyles } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { getExpensesForTrip } from '../../../utils/budget';
import { formatLongDate, formatShortDate, parseDateString, tripLengthInDays } from '../../../utils/dates';
import { getItemsForTrip } from '../../../utils/packing';
import { sortReminders } from '../../../utils/reminders';
import { getCurrentDayNumber, getDayCount, getDayDate, getItemsForDay } from '../../../utils/itinerary';

export default function TripDetailsScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { expenses } = useExpenses();
  const { reminders } = useReminders();
  const { items: packingItems } = usePacking();
  const trip = getTripById(id);

  // Opens on today's day during the trip, otherwise Day 1. The user can then tap any tab.
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const length = tripLengthInDays(trip.startDate, trip.endDate);
  const dayCount = getDayCount(trip, items);
  const days = Array.from({ length: dayCount }, (_, i) => ({
    dayNumber: i + 1,
    date: getDayDate(trip, i + 1),
  }));
  const day = Math.min(selectedDay ?? getCurrentDayNumber(trip), dayCount);
  const dayItems = getItemsForDay(items, trip.id, day);
  const tripReminders = sortReminders(trip, reminders.filter((reminder) => reminder.tripId === trip.id));
  const tripPlanCount = items.filter((item) => item.tripId === trip.id).length;

  const openPlan = (itemId?: string) => {
    router.push({
      pathname: '/trips/[id]/plan',
      params: itemId ? { id: trip.id, day: String(day), itemId } : { id: trip.id, day: String(day) },
    });
  };

  return (
    <View style={styles.screen}>
      <Backdrop offsetTop={90} />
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
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.summaryEmoji}>{trip.emoji}</Text>
          <Text style={styles.summaryDestination}>{trip.destination}</Text>
          <Text style={styles.summaryDates}>
            {formatShortDate(parseDateString(trip.startDate))} to {formatShortDate(parseDateString(trip.endDate))}
            {'  ·  '}
            {length === 1 ? 'Day trip' : `${length} days, ${length - 1} nights`}
          </Text>
          <Text style={styles.summaryPlans}>
            {tripPlanCount === 0 ? 'No plans yet' : tripPlanCount === 1 ? '1 plan' : `${tripPlanCount} plans`}
          </Text>
        </View>

        {/* Tap the budget to open the budget screen and log expenses. */}
        <View style={styles.budgetBlock}>
          <BouncyPressable
            onPress={() => router.push({ pathname: '/trips/[id]/budget', params: { id: trip.id } })}
            accessibilityRole="button"
            accessibilityLabel="Open the budget"
          >
            <BudgetCard trip={trip} expenses={getExpensesForTrip(expenses, trip.id)} />
          </BouncyPressable>
        </View>

        <View style={styles.budgetBlock}>
          <BouncyPressable
            onPress={() => router.push({ pathname: '/trips/[id]/packing', params: { id: trip.id } })}
            accessibilityRole="button"
            accessibilityLabel="Open the packing list"
          >
            <PackingCard items={getItemsForTrip(packingItems, trip.id)} />
          </BouncyPressable>
        </View>

        <Text style={styles.sectionTitle}>Itinerary</Text>
        <DayTabs days={days} selectedDay={day} onSelect={setSelectedDay} />

        <Text style={styles.dayHeading}>
          Day {day}  ·  {formatLongDate(getDayDate(trip, day))}
        </Text>

        {dayItems.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nothing planned for Day {day}</Text>
            <Text style={styles.emptyText}>
              Add a place to visit, a meal or a train. You can add a time, or leave it open.
            </Text>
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

        <View style={styles.actions}>
          <PrimaryButton label="Add plan" onPress={() => openPlan()} />
        </View>

        <Text style={styles.sectionTitle}>Reminders</Text>
        {tripReminders.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No reminders yet</Text>
            <Text style={styles.emptyText}>
              Get an alert before a flight, a train or a hotel check-in so you never miss one.
            </Text>
          </View>
        ) : (
          tripReminders.map((reminder) => (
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
        <View style={styles.actions}>
          <PrimaryButton
            variant="secondary"
            label="Add reminder"
            onPress={() => router.push({ pathname: '/trips/[id]/reminder', params: { id: trip.id } })}
          />
        </View>
      </ScrollView>
    </View>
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
  // Phones add their own space at the edge of the header; a web browser doesn't.
  headerRight: {
    marginRight: Platform.OS === 'web' ? 16 : 0,
  },
  headerButton: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.accent,
  },
  summary: {
    backgroundColor: colors.dusk,
    borderRadius: radius.xl,
    padding: spacing.lg,
  },
  summaryEmoji: {
    fontSize: 38,
  },
  summaryDestination: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.onDusk,
    letterSpacing: -0.5,
    marginTop: spacing.sm,
  },
  summaryDates: {
    fontSize: 14,
    color: colors.onDuskSoft,
    marginTop: spacing.xs,
  },
  summaryPlans: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.sun,
    marginTop: spacing.sm,
  },
  budgetBlock: {
    marginTop: spacing.md,
    marginBottom: -spacing.xs,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  dayHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.muted,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  empty: {
    backgroundColor: colors.soft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  emptyText: {
    fontSize: 14,
    color: colors.muted,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  actions: {
    marginTop: spacing.md,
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
