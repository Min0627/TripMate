// A small selectable pill. Used for picking an avatar or a currency.

import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import BouncyPressable from './BouncyPressable';

interface ChipProps {
  selected: boolean;
  onPress: () => void;
  accessibilityLabel: string;
  children: ReactNode;
}

export default function Chip({ selected, onPress, accessibilityLabel, children }: ChipProps) {
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.selected]}
    >
      {children}
    </BouncyPressable>
  );
}

const styles = StyleSheet.create({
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
    borderColor: colors.dusk,
    backgroundColor: colors.lilac,
  },
});
