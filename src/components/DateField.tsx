// A labeled date picker that behaves correctly on both iOS and Android.
// Uses the date picker built into @expo/ui (already part of the project).

import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { formatLongDate } from '../utils/dates';
import BouncyPressable from './BouncyPressable';
import { useStyles, useTheme } from '../context/ThemeContext';

interface DateFieldProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
}

export default function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const styles = useStyles(createStyles);
  const { theme, colors } = useTheme();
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
          accentColor={colors.accent}
          themeVariant={theme.isDark ? 'dark' : 'light'}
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
              accentColor={colors.accent}
              themeVariant={theme.isDark ? 'dark' : 'light'}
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

const createStyles = ({ colors }: Theme) => StyleSheet.create({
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
    color: colors.accent,
  },
});
