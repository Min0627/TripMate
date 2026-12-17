// The trip page: a summary of the trip and its itinerary, one tab per day.
// Opening a trip from anywhere in the app lands here. "Edit" in the header opens the trip form.

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Backdrop from '../../../components/Backdrop';
import DayTabs from '../../../components/DayTabs';
import PlanItemCard from '../../../components/PlanItemCard';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useItinerary } from '../../../context/ItineraryContext';
import { useStyles } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { formatLongDate, formatShortDate, parseDateString, tripLengthInDays } from '../../../utils/dates';
import { getCurrentDayNumber, getDayCount, getDayDate, getItemsForDay } from '../../../utils/itinerary';

export default function TripDetailsScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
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
            <PlanItemCard key={item.id} item={item} index={index} onPress={() => openPlan(item.id)} />
          ))
        )}

        <View style={styles.actions}>
          <PrimaryButton label="Add plan" onPress={() => openPlan()} />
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    marginTop: spacing.lg,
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
