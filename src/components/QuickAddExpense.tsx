// The fast way to log spending, right on the budget screen: type an amount, tap a category,
// tap Add. No extra screens. The category and day STAY selected after adding, so logging
// five meals in a row is just: amount, Add, amount, Add...

import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { ExpenseCategory, ExpenseInput } from '../types/trip';
import { getCategory, parseAmount } from '../utils/budget';
import { formatExactMoney } from '../utils/money';
import CategoryChips from './CategoryChips';
import DayPicker from './DayPicker';
import PrimaryButton from './PrimaryButton';

interface QuickAddExpenseProps {
  tripId: string;
  currency: string;
  dayCount: number;
  defaultDay: number;
  onAdd: (input: ExpenseInput) => void;
}

export default function QuickAddExpense({ tripId, currency, dayCount, defaultDay, onAdd }: QuickAddExpenseProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const [amountText, setAmountText] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [dayNumber, setDayNumber] = useState(defaultDay);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const handleAdd = () => {
    const amount = parseAmount(amountText);
    if (amount === null) {
      setConfirmation('');
      setError('Enter an amount, like 12.50');
      return;
    }
    onAdd({ tripId, title: title.trim(), amount, category, dayNumber });
    // Clear the amount and note, but keep the category and day for the next one.
    setAmountText('');
    setTitle('');
    setError('');
    setConfirmation(`Added ${formatExactMoney(amount, currency)} for ${getCategory(category).label}`);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Quick add</Text>

      <View style={[styles.amountBox, error !== '' && styles.amountBoxError]}>
        <Text style={styles.currency}>{currency}</Text>
        <TextInput
          style={styles.amountInput}
          value={amountText}
          onChangeText={(text) => {
            setAmountText(text);
            setError('');
          }}
          placeholder="0"
          placeholderTextColor={colors.muted}
          keyboardType="decimal-pad"
          maxLength={12}
          accessibilityLabel="Amount"
        />
      </View>
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <View style={styles.block}>
        <CategoryChips selected={category} onSelect={setCategory} />
      </View>

      <View style={styles.block}>
        <DayPicker dayCount={dayCount} value={dayNumber} onChange={setDayNumber} />
      </View>

      <TextInput
        style={styles.titleInput}
        value={title}
        onChangeText={setTitle}
        placeholder="What for? (optional)"
        placeholderTextColor={colors.muted}
        maxLength={40}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
      />

      <PrimaryButton label="Add expense" onPress={handleAdd} />
      {confirmation !== '' && <Text style={styles.confirmation}>{confirmation}</Text>}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  heading: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
  },
  amountBoxError: {
    borderColor: colors.berry,
  },
  currency: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.muted,
    marginRight: spacing.sm,
  },
  amountInput: {
    flex: 1,
    fontSize: 30,
    fontWeight: '800',
    color: colors.ink,
    paddingVertical: 10,
  },
  error: {
    color: colors.berry,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  block: {
    marginTop: spacing.md,
  },
  titleInput: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  confirmation: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.successText,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
