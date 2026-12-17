// A small selectable pill. Used for picking an avatar or a currency.

import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import BouncyPressable from './BouncyPressable';
import { useStyles } from '../context/ThemeContext';

interface ChipProps {
  selected: boolean;
  onPress: () => void;
  accessibilityLabel: string;
  children: ReactNode;
}

export default function Chip({ selected, onPress, accessibilityLabel, children }: ChipProps) {
  const styles = useStyles(createStyles);
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      aria-selected={selected}
      style={[styles.chip, selected && styles.selected]}
    >
      {children}
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  chip: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
    paddingVertical: spacing.sm,
    paddingHorizontal: 14,
    minWidth: 52,
    alignItems: 'center',
  },
  selected: {
    borderColor: colors.accent,
    backgroundColor: colors.lilac,
  },
});
