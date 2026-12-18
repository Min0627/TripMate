// A row of round shortcut buttons on Home: add a plan, add an expense, start a new trip.

import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon, { IconName } from './Icon';

interface QuickAction {
  label: string;
  icon: IconName;
  color: string;
  onPress: () => void;
}

interface QuickActionsProps {
  onAddPlan: () => void;
  onAddExpense: () => void;
}

export default function QuickActions({ onAddPlan, onAddExpense }: QuickActionsProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const actions: QuickAction[] = [
    { label: 'Add plan', icon: 'calendar', color: colors.accent, onPress: onAddPlan },
    { label: 'Add expense', icon: 'wallet', color: colors.coral, onPress: onAddExpense },
    { label: 'New trip', icon: 'add-circle', color: colors.mint, onPress: () => router.push('/trips/new') },
  ];
  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <BouncyPressable
          key={action.label}
          onPress={action.onPress}
          style={styles.button}
          accessibilityRole="button"
          accessibilityLabel={action.label}
        >
          <View style={[styles.circle, { backgroundColor: `${action.color}24` }]}>
            <Icon name={action.icon} size={24} color={action.color} />
          </View>
          <Text style={styles.label}>{action.label}</Text>
        </BouncyPressable>
      ))}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
    paddingVertical: spacing.sm,
  },
  circle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
});
