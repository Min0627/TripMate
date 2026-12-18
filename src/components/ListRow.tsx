// One tappable row with an icon, a title, a small subtitle and a value on the right.
// Used for the Trip kit list and for settings.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon, { IconName } from './Icon';

interface ListRowProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  value?: string; // shown on the right, e.g. "3 saved"
  onPress: () => void;
  accessibilityLabel?: string;
  tint?: string; // color of the icon tile. Defaults to the accent
}

export default function ListRow({ icon, title, subtitle, value, onPress, accessibilityLabel, tint }: ListRowProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const color = tint ?? colors.accent;
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      style={styles.row}
    >
      <View style={[styles.tile, { backgroundColor: `${color}22` }]}>
        <Icon name={icon} size={22} color={color} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle !== undefined && <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>}
      </View>
      {value !== undefined && <Text style={styles.value} numberOfLines={1}>{value}</Text>}
      <Icon name="chevron-forward" size={18} color={colors.muted} />
    </BouncyPressable>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md - 2,
    marginBottom: spacing.sm,
    ...shadow,
  },
  tile: {
    width: 44,
    height: 44,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.muted,
    marginTop: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
    maxWidth: 130,
  },
});
