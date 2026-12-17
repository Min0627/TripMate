// Shows how much of the trip budget is spent, with a progress bar.

import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../constants/theme';
import { Expense, Trip } from '../types/trip';
import { formatMoney } from '../utils/money';
import Card from './Card';

interface BudgetCardProps {
  trip: Trip;
  expenses: Expense[];
}

export default function BudgetCard({ trip, expenses }: BudgetCardProps) {
  const spent = expenses.reduce((total, expense) => total + expense.amount, 0);
  const remaining = trip.budget - spent;
  const isOverBudget = remaining < 0;

  // Guard against dividing by zero if a trip has no budget yet.
  const percentUsed = trip.budget > 0 ? (spent / trip.budget) * 100 : 0;
  const barWidth = Math.min(percentUsed, 100);

  return (
    <Card title="Budget">
      <View style={styles.row}>
        <Text style={styles.spent}>{formatMoney(spent, trip.currency)}</Text>
        <Text style={styles.total}>of {formatMoney(trip.budget, trip.currency)}</Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${barWidth}%` },
            isOverBudget && styles.fillOver,
          ]}
        />
      </View>

      <Text style={[styles.remaining, isOverBudget && styles.overText]}>
        {isOverBudget
          ? `${formatMoney(Math.abs(remaining), trip.currency)} over budget`
          : `${formatMoney(remaining, trip.currency)} left to spend`}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  spent: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.ink,
  },
  total: {
    fontSize: 15,
    color: colors.muted,
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.oceanSoft,
    marginVertical: spacing.sm,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.ocean,
  },
  fillOver: {
    backgroundColor: colors.danger,
  },
  remaining: {
    fontSize: 14,
    color: colors.muted,
  },
  overText: {
    color: colors.danger,
    fontWeight: '600',
  },
});
