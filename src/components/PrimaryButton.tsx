// The main button style across the app. Bounces when pressed.

import { StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import BouncyPressable from './BouncyPressable';

type ButtonVariant = 'primary' | 'secondary';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
}

export default function PrimaryButton({ label, onPress, variant = 'primary' }: PrimaryButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      style={[styles.base, isPrimary ? styles.primary : styles.secondary]}
    >
      <Text style={[styles.label, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}>
        {label}
      </Text>
    </BouncyPressable>
  );
}

const styles = StyleSheet.create({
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
  label: {
    fontSize: 16,
    fontWeight: '800',
  },
  primaryLabel: {
    color: colors.onDusk,
  },
  secondaryLabel: {
    color: colors.dusk,
  },
});
