// The main button style across the app. Bounces when pressed.
// primary = filled with the accent color, secondary = soft tinted, danger = soft red.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon, { IconName } from './Icon';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName; // optional small icon before the label
}

export default function PrimaryButton({ label, onPress, variant = 'primary', icon }: PrimaryButtonProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const textColor = variant === 'primary' ? colors.onDusk : variant === 'danger' ? colors.berry : colors.accent;
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[styles.base, styles[variant]]}
    >
      <View style={styles.row}>
        {icon && <Icon name={icon} size={20} color={textColor} />}
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  base: {
    minHeight: 54,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  primary: {
    backgroundColor: colors.dusk,
  },
  secondary: {
    backgroundColor: colors.lilac,
  },
  danger: {
    backgroundColor: 'rgba(225, 29, 72, 0.1)',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
});
