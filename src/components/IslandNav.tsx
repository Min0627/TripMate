// The floating "island" bar at the bottom of the screen.
//
// It is built from Expo Router's headless tab parts (see app/(tabs)/_layout.tsx):
//  - IslandTabList is the dark pill that floats above the screen content.
//  - IslandButton is one button inside it. The button you are on expands to show its name.

import { TabTriggerSlotProps } from 'expo-router/ui';
import { SymbolView, SymbolViewProps } from 'expo-symbols';
import { ComponentRef, Ref } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, ViewProps } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

// ---------- The pill ----------

export function IslandTabList({ children }: ViewProps) {
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();
  return (
    // This outer box only positions the pill. "box-none" lets touches pass through the
    // empty space around the pill to the screen underneath.
    <View
      style={[styles.floor, { bottom: Math.max(insets.bottom, 12) + 4 }]}
      pointerEvents="box-none"
    >
      <View style={styles.pill}>{children}</View>
    </View>
  );
}

// ---------- One button ----------

type IslandButtonProps = TabTriggerSlotProps & {
  label: string;
  icon?: SymbolViewProps['name']; // an icon...
  avatar?: string; // ...or an emoji (the Profile button shows your avatar)
};

export function IslandButton({ label, icon, avatar, isFocused, ref, children: _children, ...props }: IslandButtonProps) {
  const styles = useStyles(createStyles);
  const { passport } = useTheme();
  return (
    // "layout" makes the other buttons glide aside smoothly when this one grows or shrinks.
    <Animated.View
      layout={LinearTransition.springify().damping(17).stiffness(190)}
      style={[styles.item, isFocused && styles.itemActive]}
    >
      <Pressable
        {...props}
        // Expo Router's type for "ref" doesn't quite match this React Native version's Pressable,
        // so we tell TypeScript it is fine. It still hands the tab system what it needs.
        ref={ref as unknown as Ref<ComponentRef<typeof Pressable>>}
        style={styles.press}
        accessibilityRole="tab"
        accessibilityLabel={label}
        aria-selected={Boolean(isFocused)}
      >
        {avatar !== undefined ? (
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>{avatar}</Text>
          </View>
        ) : icon ? (
          <SymbolView
            name={icon}
            size={22}
            tintColor={isFocused ? passport.gold : passport.ivoryDim}
          />
        ) : null}
        {isFocused && (
          <Animated.Text
            entering={FadeIn.duration(220)}
            exiting={FadeOut.duration(90)}
            style={styles.label}
            numberOfLines={1}
          >
            {label}
          </Animated.Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const createStyles = ({ passport }: Theme) => StyleSheet.create({
  floor: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    padding: 6,
    borderRadius: 999,
    backgroundColor: passport.burgundyDeep,
    borderWidth: 1,
    borderColor: passport.goldSoft,
    // Soft shadow so the bar floats (iOS uses shadow*, Android uses elevation).
    ...Platform.select({
      ios: {
        shadowColor: '#1A0510',
        shadowOpacity: 0.35,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
      },
      android: { elevation: 12 },
      default: {},
    }),
  },
  item: {
    height: 48,
    borderRadius: 999,
    overflow: 'hidden',
  },
  itemActive: {
    backgroundColor: passport.goldWash,
  },
  press: {
    height: 48,
    minWidth: 48,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    fontFamily: fonts.serif,
    fontSize: 15,
    fontWeight: '700',
    color: passport.gold,
    letterSpacing: 0.3,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(248, 241, 228, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 16,
  },
});
