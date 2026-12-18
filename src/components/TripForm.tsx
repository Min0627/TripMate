// The form for creating AND editing a trip. Both screens reuse it,
// so validation and layout only live in one place.

import { ReactNode, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CURRENCY_OPTIONS } from '../constants/currencies';
import { findPlaceByName, PLACES, placeName } from '../data/places';
import PickerField from './PickerField';
import { radius, spacing, Theme } from '../constants/theme';
import { useProfile } from '../context/ProfileContext';
import { TripInput } from '../types/trip';
import { addDays, parseDateString, toDateString, tripLengthInDays } from '../utils/dates';
import Chip from './Chip';
import DateField from './DateField';
import PrimaryButton from './PrimaryButton';
import { useStyles, useTheme } from '../context/ThemeContext';

const EMOJI_OPTIONS = ['✈️', '🏖️', '🏔️', '🏙️', '🚗', '🍜', '🕌', '🎒'];
const MAX_TEXT_LENGTH = 40;

type FormErrors = Partial<Record<'name' | 'destination' | 'budget', string>>;

interface TripFormProps {
  initialValues?: TripInput; // leave empty for a new trip
  submitLabel: string;
  onSubmit: (values: TripInput) => void;
  footer?: ReactNode; // extra content under the button, e.g. "Delete trip"
}

export default function TripForm({ initialValues, submitLabel, onSubmit, footer }: TripFormProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { profile } = useProfile();

  const [name, setName] = useState(initialValues?.name ?? '');
  const [destination, setDestination] = useState(initialValues?.destination ?? '');
  const [emoji, setEmoji] = useState(initialValues?.emoji ?? EMOJI_OPTIONS[0]);
  const [startDate, setStartDate] = useState(() =>
    initialValues ? parseDateString(initialValues.startDate) : new Date(),
  );
  const [endDate, setEndDate] = useState(() =>
    initialValues ? parseDateString(initialValues.endDate) : addDays(new Date(), 2),
  );
  const [budgetText, setBudgetText] = useState(
    initialValues ? String(initialValues.budget) : '',
  );
  // New trips start in your home currency (set on the Profile screen).
  const [currency, setCurrency] = useState(initialValues?.currency ?? profile.homeCurrency);
  const [errors, setErrors] = useState<FormErrors>({});

  const days = tripLengthInDays(toDateString(startDate), toDateString(endDate));
  const lengthLabel = days === 1 ? 'Day trip' : `${days} days, ${days - 1} nights`;

  // Picking a known place also fills in its currency and icon, and suggests a trip name.
  // You can still change all of them afterwards.
  const handleDestinationChange = (value: string) => {
    setDestination(value);
    const known = findPlaceByName(value);
    if (!known) return;
    setCurrency(known.currency);
    setEmoji(known.emoji);
    if (name.trim() === '') setName(`${known.city} getaway`);
  };

  // If the start date moves past the end date, move the end date with it.
  const handleStartDateChange = (date: Date) => {
    setStartDate(date);
    if (toDateString(date) > toDateString(endDate)) {
      setEndDate(date);
    }
  };

  // Turns "2,500" into 2500. Returns NaN if it isn't a number.
  const parseBudget = (): number => {
    const cleaned = budgetText.replace(/,/g, '').trim();
    return cleaned === '' ? 0 : Number(cleaned); // blank budget = 0
  };

  const validate = (): FormErrors => {
    const found: FormErrors = {};
    if (name.trim() === '') found.name = 'Give your trip a name.';
    if (destination.trim() === '') found.destination = 'Add where you’re going.';
    const budget = parseBudget();
    if (Number.isNaN(budget) || budget < 0) found.budget = 'Enter a number, like 2500.';
    return found;
  };

  const handleSubmit = () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      name: name.trim(),
      destination: destination.trim(),
      emoji,
      startDate: toDateString(startDate),
      endDate: toDateString(endDate),
      budget: parseBudget(),
      currency,
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.label}>Trip name</Text>
      <TextInput
        style={[styles.input, errors.name && styles.inputError]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Spring in Tokyo"
        placeholderTextColor={colors.muted}
        maxLength={MAX_TEXT_LENGTH}
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      <Text style={styles.label}>Destination</Text>
      <PickerField
        value={destination}
        options={PLACES.map((item) => ({
          id: placeName(item),
          label: placeName(item),
          detail: item.tagline,
          emoji: item.emoji,
          keywords: item.continent,
        }))}
        onChange={handleDestinationChange}
        placeholder="Search a city or country"
        title="Where are you going?"
        searchPlaceholder="Try “Malaysia” or “Tokyo”"
        allowCustom
        hasError={Boolean(errors.destination)}
        accessibilityLabel="Destination"
      />
      {errors.destination && <Text style={styles.error}>{errors.destination}</Text>}

      <Text style={styles.label}>Icon</Text>
      <View style={styles.chipRow}>
        {(EMOJI_OPTIONS.includes(emoji) ? EMOJI_OPTIONS : [emoji, ...EMOJI_OPTIONS]).map((option) => (
          <Chip
            key={option}
            selected={option === emoji}
            onPress={() => setEmoji(option)}
            accessibilityLabel={`Icon ${option}`}
          >
            <Text style={styles.emoji}>{option}</Text>
          </Chip>
        ))}
      </View>

      <Text style={styles.label}>Dates</Text>
      <View style={styles.box}>
        <DateField label="Start" value={startDate} onChange={handleStartDateChange} />
        <DateField label="End" value={endDate} onChange={setEndDate} minimumDate={startDate} />
        <Text style={styles.length}>{lengthLabel}</Text>
      </View>

      <Text style={styles.label}>Budget (optional)</Text>
      <TextInput
        style={[styles.input, errors.budget && styles.inputError]}
        value={budgetText}
        onChangeText={setBudgetText}
        placeholder="e.g. 2500"
        placeholderTextColor={colors.muted}
        keyboardType="decimal-pad"
      />
      {errors.budget && <Text style={styles.error}>{errors.budget}</Text>}

      <Text style={styles.label}>Currency</Text>
      <PickerField
        value={currency}
        options={CURRENCY_OPTIONS.map((option) => ({ id: option.code, label: option.label }))}
        onChange={setCurrency}
        placeholder="Choose a currency"
        title="Choose a currency"
        searchPlaceholder="Search country or code"
        accessibilityLabel="Currency"
      />

      <View style={styles.actions}>
        <PrimaryButton label={submitLabel} onPress={handleSubmit} />
        {footer}
      </View>
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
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
  inputError: {
    borderColor: colors.berry,
  },
  error: {
    color: colors.berry,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  box: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  length: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
    paddingVertical: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  emoji: {
    fontSize: 24,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  chipTextSelected: {
    color: colors.accent,
  },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
});
