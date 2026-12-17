// The main button style across the app. Bounces when pressed.
// primary = filled, secondary = outlined, danger = outlined in red (for deleting).

import { StyleSheet, Text } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import BouncyPressable from './BouncyPressable';
import { useStyles } from '../context/ThemeContext';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
}

export default function PrimaryButton({ label, onPress, variant = 'primary' }: PrimaryButtonProps) {
  const styles = useStyles(createStyles);
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      style={[styles.base, styles[variant]]}
    >
      <Text style={[styles.label, styles[`${variant}Label`]]}>{label}</Text>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    paddingVertical: 16,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: colors.dusk,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  danger: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  label: {
    fontSize: 16,
    fontWeight: '800',
  },
  primaryLabel: {
    color: colors.onDusk,
  },
  secondaryLabel: {
    color: colors.accent,
  },
  dangerLabel: {
    color: colors.berry,
  },
});
