// The budget screen for one trip: how much is spent, where it went, and every expense.
// Logging is done in the "Quick add" box at the top, so adding an expense never leaves this screen.

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Backdrop from '../../../components/Backdrop';
import BudgetCard from '../../../components/BudgetCard';
import CategoryBreakdown from '../../../components/CategoryBreakdown';
import ExpenseRow from '../../../components/ExpenseRow';
import PrimaryButton from '../../../components/PrimaryButton';
import QuickAddExpense from '../../../components/QuickAddExpense';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useExpenses } from '../../../context/ExpensesContext';
import { useItinerary } from '../../../context/ItineraryContext';
import { useStyles } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import {
  getDayLabel,
  getDaysLeft,
  getDefaultExpenseDay,
  getExpensesForTrip,
  groupByDay,
  totalSpent,
} from '../../../utils/budget';
import { formatLongDate } from '../../../utils/dates';
import { getDayCount, getDayDate } from '../../../utils/itinerary';
import { formatExactMoney, formatMoney } from '../../../utils/money';

export default function BudgetScreen() {
  const styles = useStyles(createStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { expenses, addExpense } = useExpenses();
  const trip = getTripById(id);

  if (!trip) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This trip doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const tripExpenses = getExpensesForTrip(expenses, trip.id);
  const spent = totalSpent(tripExpenses);
  const remaining = trip.budget - spent;
  const daysLeft = getDaysLeft(trip);
  const dayCount = getDayCount(trip, items);
  const groups = groupByDay(tripExpenses);

  // "About RM 120 a day for the 3 days left": the number that makes a budget useful.
  let pacing = '';
  if (trip.budget > 0 && daysLeft > 0) {
    pacing =
      remaining > 0
        ? `About ${formatMoney(remaining / daysLeft, trip.currency)} a day for the ${
            daysLeft === 1 ? 'last day' : `${daysLeft} days`
          } ahead.`
        : 'You’ve used up the budget. Spend carefully from here.';
  }

  return (
    <View style={styles.screen}>
      <Backdrop offsetTop={90} />
      <Stack.Screen options={{ title: 'Budget' }} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <BudgetCard trip={trip} expenses={tripExpenses} />
        {pacing !== '' && <Text style={styles.pacing}>{pacing}</Text>}

        <QuickAddExpense
          tripId={trip.id}
          currency={trip.currency}
          dayCount={dayCount}
          defaultDay={getDefaultExpenseDay(trip)}
          onAdd={addExpense}
        />

        {tripExpenses.length > 0 && <CategoryBreakdown expenses={tripExpenses} currency={trip.currency} />}

        <Text style={styles.sectionTitle}>Expenses</Text>
        {groups.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nothing spent yet</Text>
            <Text style={styles.emptyText}>
              Use Quick add above. Put flights and hotel bookings under “Before trip”.
            </Text>
          </View>
        ) : (
          groups.map((group) => (
            <View key={group.dayNumber} style={styles.group}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle}>
                  {getDayLabel(group.dayNumber)}
                  {group.dayNumber > 0 ? `  ·  ${formatLongDate(getDayDate(trip, group.dayNumber))}` : ''}
                </Text>
                <Text style={styles.groupTotal}>{formatExactMoney(group.total, trip.currency)}</Text>
              </View>
              {group.expenses.map((expense) => (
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
            </View>
          ))
        )}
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
  pacing: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.muted,
    marginTop: -spacing.xs,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  group: {
    marginBottom: spacing.sm,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.muted,
  },
  groupTotal: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.accent,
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
