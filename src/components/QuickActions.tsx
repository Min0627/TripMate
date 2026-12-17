// Shortcut buttons. They only show a "coming soon" message until we build each feature.
// Emoji are used as icons, so we don't need an extra icon library.

import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

interface QuickAction {
  label: string;
  emoji: string;
}

const ACTIONS: QuickAction[] = [
  { label: 'New trip', emoji: '🧳' },
  { label: 'Add expense', emoji: '💸' },
  { label: 'Add plan', emoji: '🗓️' },
];

export default function QuickActions() {
  const handlePress = (label: string) => {
    Alert.alert(label, 'This feature is coming soon.');
  };

  return (
    <View style={styles.row}>
      {ACTIONS.map((action) => (
        <Pressable
          key={action.label}
          onPress={() => handlePress(action.label)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={action.label}
        >
          <Text style={styles.emoji}>{action.emoji}</Text>
          <Text style={styles.label}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
  },
  pressed: {
    opacity: 0.6,
  },
  emoji: {
    fontSize: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.ink,
    marginTop: spacing.xs,
  },
});
