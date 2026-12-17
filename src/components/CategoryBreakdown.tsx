// Shows where the money went: one bar per category, as a share of everything spent.

import { StyleSheet, Text, View } from 'react-native';
import { spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { Expense } from '../types/trip';
import { getCategory, spentByCategory, totalSpent } from '../utils/budget';
import { formatMoney } from '../utils/money';
import Card from './Card';

interface CategoryBreakdownProps {
  expenses: Expense[];
  currency: string;
}

export default function CategoryBreakdown({ expenses, currency }: CategoryBreakdownProps) {
  const styles = useStyles(createStyles);
  const total = totalSpent(expenses);
  const entries = spentByCategory(expenses).sort((a, b) => b.total - a.total); // biggest first

  return (
    <Card title="Where it went">
      {entries.map((entry) => {
        const category = getCategory(entry.id);
        const share = total > 0 ? (entry.total / total) * 100 : 0;
        return (
          <View key={entry.id} style={styles.row}>
            <View style={styles.rowTop}>
              <Text style={styles.label}>{category.emoji}  {category.label}</Text>
              <Text style={styles.amount}>
                {formatMoney(entry.total, currency)}  ·  {Math.round(share)}%
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${share}%` }]} />
            </View>
          </View>
        );
      })}
    </Card>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    marginBottom: spacing.sm + 2,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  amount: {
    fontSize: 14,
    color: colors.muted,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.line,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: colors.lagoon,
  },
});
