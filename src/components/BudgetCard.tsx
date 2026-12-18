// Shows how much of the trip budget is spent, with a bar that fills up smoothly.

import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { spacing, Theme } from '../constants/theme';
import { Expense, Trip } from '../types/trip';
import { formatMoney } from '../utils/money';
import Card from './Card';
import { useStyles } from '../context/ThemeContext';

interface BudgetCardProps {
  trip: Trip;
  expenses: Expense[];
}

export default function BudgetCard({ trip, expenses }: BudgetCardProps) {
  const styles = useStyles(createStyles);
  const spent = expenses.reduce((total, expense) => total + expense.amount, 0);
  const remaining = trip.budget - spent;
  const isOverBudget = remaining < 0;

  // Guard against dividing by zero if a trip has no budget yet.
  const percentUsed = trip.budget > 0 ? (spent / trip.budget) * 100 : 0;
  const barPercent = Math.min(percentUsed, 100);

  // The bar starts empty, then glides to its real width shortly after the card appears.
  const fill = useSharedValue(0);
  useEffect(() => {
    fill.set(withDelay(350, withTiming(barPercent, { duration: 900, easing: Easing.out(Easing.cubic) })));
  }, [fill, barPercent]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${fill.get()}%`,
  }));

  // A trip saved without a budget: explain instead of showing a confusing empty bar.
  if (trip.budget === 0) {
    return (
      <Card title="Budget">
        {spent > 0 && <Text style={styles.spent}>{formatMoney(spent, trip.currency)} spent</Text>}
        <Text style={styles.noBudget}>
          No budget set yet. Open your trip, tap Edit and add one to see how much is left.
        </Text>
      </Card>
    );
  }

  return (
    <Card title="Budget">
      <View style={styles.row}>
        <Text style={styles.spent}>{formatMoney(spent, trip.currency)}</Text>
        <Text style={styles.total}>of {formatMoney(trip.budget, trip.currency)}</Text>
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, isOverBudget && styles.fillOver, fillStyle]} />
      </View>

      <View style={styles.footer}>
        <Text style={[styles.remaining, isOverBudget && styles.overText]}>
          {isOverBudget
            ? `${formatMoney(Math.abs(remaining), trip.currency)} over budget`
            : `${formatMoney(remaining, trip.currency)} left to spend`}
        </Text>
        <Text style={styles.percent}>{Math.round(percentUsed)}% used</Text>
      </View>
    </Card>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  noBudget: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  spent: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.5,
  },
  total: {
    fontSize: 15,
    color: colors.muted,
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.line,
    marginVertical: spacing.sm,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  fillOver: {
    backgroundColor: colors.berry,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  remaining: {
    fontSize: 14,
    color: colors.muted,
  },
  overText: {
    color: colors.berry,
    fontWeight: '700',
  },
  percent: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },
});
