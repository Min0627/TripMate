// A grid of theme cards for the Profile screen. Each card shows a tiny preview of the
// theme's colors. Tapping one switches the whole app right away and remembers the choice.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme, themes } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';

export default function ThemePicker() {
  const styles = useStyles(createStyles);
  const { theme: current, setThemeId } = useTheme();

  return (
    <View style={styles.grid}>
      {themes.map((option) => {
        const selected = option.id === current.id;
        return (
          <BouncyPressable
            key={option.id}
            onPress={() => setThemeId(option.id)}
            accessibilityRole="button"
            accessibilityLabel={`Theme ${option.name}`}
            aria-selected={selected}
            style={[styles.card, selected && styles.cardSelected]}
          >
            {/* The preview: that theme's page color, with its main colors as dots on top. */}
            <View style={[styles.preview, { backgroundColor: option.colors.background }]}>
              <View style={[styles.dot, { backgroundColor: option.colors.dusk }]} />
              <View style={[styles.dot, { backgroundColor: option.passport.gold }]} />
              <View style={[styles.dot, { backgroundColor: option.colors.coral }]} />
            </View>
            <Text style={styles.name} numberOfLines={1}>{option.name}</Text>
            {selected && <Text style={styles.check}>Selected</Text>}
          </BouncyPressable>
        );
      })}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  card: {
    // Two cards per row: half the width minus half the gap.
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
    padding: spacing.sm,
  },
  cardSelected: {
    borderColor: colors.accent,
  },
  preview: {
    height: 54,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(120, 120, 140, 0.25)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.sm,
  },
  check: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    marginTop: 2,
  },
});
