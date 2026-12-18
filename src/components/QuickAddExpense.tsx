// The fast way to log spending, right on the budget screen: type an amount, tap a category,
// tap Add. No extra screens. The category and day STAY selected after adding, so logging
// five meals in a row is just: amount, Add, amount, Add...

import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { CURRENCIES, CURRENCY_OPTIONS } from '../constants/currencies';
import PickerField from './PickerField';
import { loadRates, RateMap, saveRates } from '../storage/rateStorage';
import { ExpenseCategory, ExpenseInput } from '../types/trip';
import { getCategory, parseAmount } from '../utils/budget';
import { fetchLiveRate } from '../services/exchangeRates';
import { convertAmount, foreignKey, formatRate, parseRate, rateToText } from '../utils/currency';
import { formatShortDate, parseDateString } from '../utils/dates';
import { formatExactMoney } from '../utils/money';
import CategoryChips from './CategoryChips';
import Chip from './Chip';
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

  // Paying in another currency: which one, and the exchange rate you typed.
  // Rates you used before are remembered, so the rate box is usually already filled in.
  const [paidIn, setPaidIn] = useState(currency);
  const [rateText, setRateText] = useState('');
  const [rateError, setRateError] = useState('');
  const [rateNote, setRateNote] = useState(''); // small line under the rate box: where the rate came from
  const [loadingRate, setLoadingRate] = useState(false);
  const isForeign = paidIn !== currency;

  // Rates you used before. A ref (not state) because the screen never draws from it directly.
  // null = not loaded yet, or reading failed. We never save over rates we couldn't read.
  const savedRates = useRef<RateMap | null>(null);
  // Counts rate requests, so a slow answer for a currency you already switched away from is ignored.
  const requestCount = useRef(0);
  // True once you type your own rate, so a live rate arriving late never overwrites it.
  const typedByUser = useRef(false);

  useEffect(() => {
    loadRates().then((rates) => {
      savedRates.current = rates;
    });
  }, []);

  const rememberRate = (code: string, rate: number) => {
    if (savedRates.current === null) return;
    savedRates.current = { ...savedRates.current, [foreignKey(code, currency)]: rate };
    saveRates(savedRates.current);
  };

  // Asks the internet for today's rate and puts it in the rate box.
  // If that fails (no signal, abroad with no data...), we keep the last saved rate instead.
  const getLiveRate = async (code: string, replaceTyped: boolean, hasRate: boolean) => {
    const myRequest = ++requestCount.current;
    setLoadingRate(true);
    setRateNote('Getting today’s rate…');
    const live = await fetchLiveRate(code, currency);
    if (myRequest !== requestCount.current) return; // you switched currency meanwhile
    setLoadingRate(false);
    if (live === null) {
      setRateNote(
        hasRate
          ? 'Couldn’t get a live rate, so this is your last saved rate. You can change it.'
          : 'Couldn’t get a live rate. Type today’s rate yourself.',
      );
      return;
    }
    rememberRate(code, live.rate);
    if (typedByUser.current && !replaceTyped) {
      setRateNote('Using the rate you typed.');
      return;
    }
    typedByUser.current = false;
    setRateText(rateToText(live.rate));
    setRateNote(
      `Today’s rate${live.date !== '' ? ` (${formatShortDate(parseDateString(live.date))})` : ''}, from European Central Bank data. Your bank’s rate may differ a little.`,
    );
  };

  const chooseCurrency = (code: string) => {
    setPaidIn(code);
    setRateError('');
    setConfirmation('');
    typedByUser.current = false;
    requestCount.current++; // cancels any answer still on its way for the previous currency
    if (code === currency) {
      setRateText('');
      setRateNote('');
      setLoadingRate(false);
      return;
    }
    const remembered = savedRates.current?.[foreignKey(code, currency)];
    setRateText(remembered === undefined ? '' : rateToText(remembered));
    getLiveRate(code, false, remembered !== undefined);
  };

  const rate = parseRate(rateText);
  const typedAmount = parseAmount(amountText);
  const converted = isForeign && rate !== null && typedAmount !== null ? convertAmount(typedAmount, rate) : null;

  const handleAdd = () => {
    const amount = parseAmount(amountText);
    if (amount === null) {
      setConfirmation('');
      setError('Enter an amount, like 12.50');
      return;
    }
    if (!isForeign) {
      onAdd({ tripId, title: title.trim(), amount, category, dayNumber });
    } else {
      if (rate === null) {
        setConfirmation('');
        setRateError(`Enter the exchange rate with a dot, like 0.031 (how many ${currency} is 1 ${paidIn}).`);
        return;
      }
      const inTripCurrency = convertAmount(amount, rate);
      if (inTripCurrency < 0.01) {
        setConfirmation('');
        setRateError('That works out to less than 0.01. Check the amount and the rate.');
        return;
      }
      onAdd({
        tripId,
        title: title.trim(),
        amount: inTripCurrency,
        category,
        dayNumber,
        foreign: { amount, currency: paidIn, rate },
      });
      // Remember the rate you used, for when there's no internet next time.
      rememberRate(paidIn, rate);
    }
    // Clear the amount and note, but keep the category and day for the next one.
    setAmountText('');
    setTitle('');
    setError('');
    setRateError('');
    setConfirmation(
      isForeign && rate !== null
        ? `Added ${formatExactMoney(amount, paidIn)} (${formatExactMoney(convertAmount(amount, rate), currency)}) for ${getCategory(category).label}`
        : `Added ${formatExactMoney(amount, currency)} for ${getCategory(category).label}`,
    );
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Quick add</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.currencyRow}>
        {Array.from(new Set([currency, paidIn, ...CURRENCIES])).map((code) => (
          <Chip
            key={code}
            selected={code === paidIn}
            onPress={() => chooseCurrency(code)}
            accessibilityLabel={`Paid in ${code}`}
          >
            <Text style={[styles.currencyChip, code === paidIn && styles.currencyChipSelected]}>{code}</Text>
          </Chip>
        ))}
        <PickerField
          value={paidIn}
          options={CURRENCY_OPTIONS.map((option) => ({ id: option.code, label: option.label }))}
          onChange={chooseCurrency}
          placeholder="More"
          title="Paid in which currency?"
          searchPlaceholder="Search country or code"
          accessibilityLabel="More currencies"
          renderTrigger={(open) => (
            <Chip selected={false} onPress={open} accessibilityLabel="More currencies">
              <Text style={styles.currencyChip}>More ▾</Text>
            </Chip>
          )}
        />
      </ScrollView>

      <View style={[styles.amountBox, error !== '' && styles.amountBoxError]}>
        <Text style={styles.currency}>{paidIn}</Text>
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

      {isForeign && (
        <View style={styles.rateBlock}>
          <View style={[styles.rateRow, rateError !== '' && styles.amountBoxError]}>
            <Text style={styles.rateLabel}>1 {paidIn} =</Text>
            <TextInput
              style={styles.rateInput}
              value={rateText}
              onChangeText={(text) => {
                setRateText(text);
                setRateError('');
                typedByUser.current = true;
                setRateNote('Using the rate you typed.');
              }}
              placeholder="rate"
              placeholderTextColor={colors.muted}
              keyboardType="decimal-pad"
              maxLength={14}
              accessibilityLabel="Exchange rate"
            />
            <Text style={styles.rateLabel}>{currency}</Text>
          </View>
          {rateError !== '' && <Text style={styles.error}>{rateError}</Text>}
          {converted !== null && rate !== null && (
            <Text style={styles.converted}>
              ≈ {formatExactMoney(converted, currency)}  ({formatRate(rate, paidIn, currency)})
            </Text>
          )}
          <View style={styles.rateNoteRow}>
            <Text style={styles.rateHint}>{rateNote}</Text>
            {!loadingRate && (
              <Pressable
                onPress={() => getLiveRate(paidIn, true, rateText !== '')}
                accessibilityRole="button"
                accessibilityLabel="Refresh live rate"
                hitSlop={8}
              >
                <Text style={styles.refresh}>↻ Live rate</Text>
              </Pressable>
            )}
          </View>
        </View>
      )}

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
    borderWidth: 1,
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
  currencyRow: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  currencyChip: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
  },
  currencyChipSelected: {
    color: colors.accent,
  },
  rateBlock: {
    marginTop: spacing.sm,
  },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
  },
  rateLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.muted,
    flexShrink: 0,
  },
  rateInput: {
    flex: 1,
    minWidth: 0, // without this a text box refuses to shrink and pushes things off the card
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    paddingVertical: 10,
  },
  converted: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
    marginTop: spacing.xs,
  },
  rateNoteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  rateHint: {
    flex: 1,
    fontSize: 12,
    color: colors.muted,
    lineHeight: 17,
  },
  refresh: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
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
    flexShrink: 0,
    marginRight: spacing.sm,
  },
  amountInput: {
    flex: 1,
    minWidth: 0,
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
    borderWidth: 1,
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
