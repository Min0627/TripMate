// The bar at the bottom of the screen: Home, Trips, Explore, You.
//
// Built from Expo Router's headless tab parts (see app/(tabs)/_layout.tsx):
//  - TabBarList is the bar itself.
//  - TabBarButton is one button. The current one is colored and its icon gives a small bounce.

import { TabTriggerSlotProps } from 'expo-router/ui';
import { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, Text, View, ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import Icon, { IconName } from './Icon';

export function TabBarList({ children }: ViewProps) {
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();
  return <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>{children}</View>;
}

type TabBarButtonProps = TabTriggerSlotProps & {
  label: string;
  icon: IconName; // the outline icon, shown when this tab is not the current one
  activeIcon: IconName; // the filled icon, shown when it is
};

export function TabBarButton({ label, icon, activeIcon, isFocused, ref, children: _children, ...props }: TabBarButtonProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();

  // The icon pops up a little when its tab becomes the current one.
  const bounce = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(isFocused ? 1.12 : 1, { damping: 12, stiffness: 220 }) }],
  }));

  return (
    <Pressable
      {...props}
      // Expo Router's type for "ref" doesn't quite match this React Native version's Pressable,
      // so we tell TypeScript it is fine. It still hands the tab system what it needs.
      ref={ref as unknown as Ref<ComponentRef<typeof Pressable>>}
      style={styles.button}
      accessibilityRole="tab"
      accessibilityLabel={label}
      aria-selected={Boolean(isFocused)}
    >
      <Animated.View style={bounce}>
        <Icon name={isFocused ? activeIcon : icon} size={25} color={isFocused ? colors.accent : colors.muted} />
      </Animated.View>
      <Text style={[styles.label, isFocused && styles.labelActive]}>{label}</Text>
    </Pressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.muted,
  },
  labelActive: {
    color: colors.accent,
  },
});
