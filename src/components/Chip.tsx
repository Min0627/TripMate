// A small selectable pill. Used for picking an avatar or a currency.

import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Theme } from '../constants/theme';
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
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingVertical: 9,
    paddingHorizontal: 14,
    minWidth: 48,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    borderColor: colors.accent,
    backgroundColor: colors.lilac,
  },
});
