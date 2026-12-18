// One expense in the list: the category icon, what it was for, and the amount.
// Tapping it opens the expense so you can fix or delete it.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { Expense } from '../types/trip';
import { getCategory } from '../utils/budget';
import { formatExactMoney } from '../utils/money';
import BouncyPressable from './BouncyPressable';

interface ExpenseRowProps {
  expense: Expense;
  currency: string;
  onPress: () => void;
}

export default function ExpenseRow({ expense, currency, onPress }: ExpenseRowProps) {
  const styles = useStyles(createStyles);
  const category = getCategory(expense.category);
  const title = expense.title === '' ? category.label : expense.title;
  const amount = formatExactMoney(expense.amount, currency);
  // Under the title: the category (if there's a title) and what you actually paid, if it was another currency.
  const secondLine = [
    expense.title !== '' ? category.label : '',
    expense.foreign ? `paid ${formatExactMoney(expense.foreign.amount, expense.foreign.currency)}` : '',
  ]
    .filter((part) => part !== '')
    .join(' · ');

  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${amount}`}
      style={styles.row}
    >
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>{category.emoji}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {secondLine !== '' && <Text style={styles.category}>{secondLine}</Text>}
      </View>
      <Text style={styles.amount}>{amount}</Text>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.sm + 2,
    gap: spacing.sm + 2,
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  category: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 1,
  },
  amount: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
});
