// Pick how the app looks: Light, Dark or Auto (follows your phone), plus an accent color.
// Changes the whole app straight away and remembers the choice.

import { StyleSheet, Text, View } from 'react-native';
import { ACCENTS, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon from './Icon';
import SegmentedTabs from './SegmentedTabs';

type Mode = 'light' | 'dark' | 'auto';

export default function ThemePicker() {
  const styles = useStyles(createStyles);
  const { theme, themeId, setThemeId } = useTheme();
  const [mode, accent] = themeId.split('-') as [Mode, string];

  return (
    <View>
      <SegmentedTabs<Mode>
        tabs={[
          { id: 'light', label: 'Light' },
          { id: 'dark', label: 'Dark' },
          { id: 'auto', label: 'Auto' },
        ]}
        value={mode}
        onChange={(next) => setThemeId(`${next}-${accent}`)}
      />
      <View style={styles.dots}>
        {ACCENTS.map((option) => {
          const selected = option.id === accent;
          const color = theme.isDark ? option.dark : option.light;
          return (
            <BouncyPressable
              key={option.id}
              onPress={() => setThemeId(`${mode}-${option.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Accent ${option.name}`}
              aria-selected={selected}
              style={[styles.ring, selected && { borderColor: color }]}
            >
              <View style={[styles.dot, { backgroundColor: color }]}>
                {selected && <Icon name="checkmark" size={20} color={theme.colors.onDusk} />}
              </View>
            </BouncyPressable>
          );
        })}
      </View>
      <Text style={styles.name}>{theme.name}</Text>
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  dots: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  ring: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: colors.muted,
    marginTop: spacing.xs,
  },
});
