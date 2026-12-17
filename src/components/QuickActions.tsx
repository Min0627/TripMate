// Three colorful shortcut buttons that bounce when pressed.
// "New trip" works now; the others show "coming soon" until we build each feature.
// Emoji are used as icons, so we don't need an extra icon library.

import { router } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import BouncyPressable from './BouncyPressable';
import { useStyles, useTheme } from '../context/ThemeContext';

interface QuickAction {
  label: string;
  emoji: string;
  tint: string;
  onPress: () => void;
}

const showComingSoon = (label: string) => {
  Alert.alert(label, 'This feature is coming soon.');
};

interface QuickActionsProps {
  // Open the "add plan" form and the budget screen for the current trip.
  // Without them, the buttons say "coming soon".
  onAddPlan?: () => void;
  onAddExpense?: () => void;
}

export default function QuickActions({ onAddPlan, onAddExpense }: QuickActionsProps) {
  const styles = useStyles(createStyles);
  const { tints } = useTheme();
  const actions: QuickAction[] = [
    { label: 'New trip', emoji: '🧳', tint: tints.mint, onPress: () => router.push('/trips/new') },
    { label: 'Add expense', emoji: '💸', tint: tints.peach, onPress: onAddExpense ?? (() => showComingSoon('Add expense')) },
    { label: 'Add plan', emoji: '🗓️', tint: tints.lagoon, onPress: onAddPlan ?? (() => showComingSoon('Add plan')) },
  ];
  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <BouncyPressable
          key={action.label}
          onPress={action.onPress}
          style={[styles.button, { backgroundColor: action.tint }]}
          accessibilityRole="button"
          accessibilityLabel={action.label}
        >
          <Text style={styles.emoji}>{action.emoji}</Text>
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
    marginBottom: spacing.md,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  emoji: {
    fontSize: 28,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.xs,
  },
});
