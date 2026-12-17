// A labeled date picker that behaves correctly on both iOS and Android.
// Uses the date picker built into @expo/ui (already part of the project).

import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { formatLongDate } from '../utils/dates';
import BouncyPressable from './BouncyPressable';

interface DateFieldProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
}

export default function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const [showDialog, setShowDialog] = useState(false);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>

      {Platform.OS === 'ios' ? (
        // iOS: a small date button that opens a calendar when tapped.
        <DateTimePicker
          value={value}
          mode="date"
          display="compact"
          minimumDate={minimumDate}
          accentColor={colors.dusk}
          onValueChange={(_event, date) => onChange(date)}
        />
      ) : (
        <>
          <BouncyPressable
            style={styles.button}
            onPress={() => setShowDialog(true)}
            accessibilityRole="button"
            accessibilityLabel={`${label}: ${formatLongDate(value)}`}
          >
            <Text style={styles.buttonText}>{formatLongDate(value)}</Text>
          </BouncyPressable>

          {/* Android: the dialog opens as soon as it appears,
              so we only render it after the user taps the button. */}
          {showDialog && (
            <DateTimePicker
              value={value}
              mode="date"
              presentation="dialog"
              minimumDate={minimumDate}
              accentColor={colors.dusk}
              onValueChange={(_event, date) => {
                setShowDialog(false);
                onChange(date);
              }}
              onDismiss={() => setShowDialog(false)}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.ink,
  },
  button: {
    backgroundColor: colors.lilac,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.dusk,
  },
});
