// Fix or delete one expense. New expenses are added with "Quick add" on the budget screen.
// The address carries what we need:  /trips/<trip id>/expense?expenseId=abc

import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import CategoryChips from '../../../components/CategoryChips';
import DayPicker from '../../../components/DayPicker';
import PrimaryButton from '../../../components/PrimaryButton';
import { radius, spacing, Theme } from '../../../constants/theme';
import { useExpenses } from '../../../context/ExpensesContext';
import { useItinerary } from '../../../context/ItineraryContext';
import { useStyles, useTheme } from '../../../context/ThemeContext';
import { useTrips } from '../../../context/TripsContext';
import { getCategory, parseAmount } from '../../../utils/budget';
import { confirmDestructive } from '../../../utils/confirm';
import { getDayCount } from '../../../utils/itinerary';
import { formatRate } from '../../../utils/currency';
import { formatExactMoney } from '../../../utils/money';

export default function ExpenseScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id, expenseId } = useLocalSearchParams<{ id: string; expenseId?: string }>();
  const { getTripById } = useTrips();
  const { items } = useItinerary();
  const { getExpenseById, updateExpense, deleteExpense } = useExpenses();

  const trip = getTripById(id);
  const existing = expenseId ? getExpenseById(expenseId) : undefined;

  const [amountText, setAmountText] = useState(existing ? String(existing.amount) : '');
  const [category, setCategory] = useState(existing?.category ?? 'food');
  const [title, setTitle] = useState(existing?.title ?? '');
  const [dayNumber, setDayNumber] = useState(existing?.dayNumber ?? 0);
  const [error, setError] = useState('');

  if (!trip || !existing) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This expense doesn’t exist anymore.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const handleSave = () => {
    const amount = parseAmount(amountText);
    if (amount === null) {
      setError('Enter an amount, like 12.50');
      return;
    }
    // The "paid in another currency" note only stays if you didn't change the amount.
    // Otherwise it would no longer add up, so it is removed.
    const keepForeign = existing.foreign !== undefined && amount === existing.amount;
    updateExpense(existing.id, {
      tripId: trip.id,
      title: title.trim(),
      amount,
      category,
      dayNumber,
      foreign: keepForeign ? existing.foreign : undefined,
    });
    router.back();
  };

  const handleDelete = () => {
    const name = existing.title === '' ? getCategory(existing.category).label : existing.title;
    confirmDestructive(
      'Delete this expense?',
      `“${name}” (${formatExactMoney(existing.amount, trip.currency)}) will be removed.`,
      'Delete',
      () => {
        router.back();
        deleteExpense(existing.id);
      },
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: 'Edit expense' }} />

      <Text style={styles.label}>Amount</Text>
      <View style={[styles.amountBox, error !== '' && styles.amountBoxError]}>
        <Text style={styles.currency}>{trip.currency}</Text>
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
      {existing.foreign && (
        <Text style={styles.foreignNote}>
          Paid {formatExactMoney(existing.foreign.amount, existing.foreign.currency)} at{' '}
          {formatRate(existing.foreign.rate, existing.foreign.currency, trip.currency)}. If you change the amount, this
          note is removed.
        </Text>
      )}

      <Text style={styles.label}>Category</Text>
      <CategoryChips selected={category} onSelect={setCategory} />

      <Text style={styles.label}>Day</Text>
      <DayPicker dayCount={getDayCount(trip, items)} value={dayNumber} onChange={setDayNumber} />

      <Text style={styles.label}>What for? (optional)</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Ramen at Ichiran"
        placeholderTextColor={colors.muted}
        maxLength={40}
      />

      <View style={styles.actions}>
        <PrimaryButton label="Save changes" onPress={handleSave} />
        <PrimaryButton variant="danger" label="Delete expense" onPress={handleDelete} />
      </View>
    </ScrollView>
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
  foreignNote: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 19,
    marginTop: spacing.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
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
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.sm,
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
