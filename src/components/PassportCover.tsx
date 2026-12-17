// The burgundy passport cover with gold lettering.
// A soft band of light sweeps across it once, like light catching gold foil.

import { SymbolView } from 'expo-symbols';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { fonts, radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

interface PassportCoverProps {
  holder: string; // the name printed on the cover
  since: string; // e.g. "December 2026"
}

export default function PassportCover({ holder, since }: PassportCoverProps) {
  const styles = useStyles(createStyles);
  const { passport } = useTheme();
  const reduceMotion = useReducedMotion();
  const width = useSharedValue(0);
  const sweep = useSharedValue(0); // 0 = band off the left edge, 1 = off the right edge

  useEffect(() => {
    if (reduceMotion) return;
    sweep.set(withDelay(700, withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.cubic) })));
  }, [sweep, reduceMotion]);

  const bandStyle = useAnimatedStyle(() => ({
    opacity: sweep.get() === 0 || sweep.get() === 1 ? 0 : 1, // hidden before and after the sweep
    transform: [
      { translateX: -90 + sweep.get() * (width.get() + 180) },
      { rotate: '18deg' },
    ],
  }));

  return (
    <Animated.View
      entering={FadeIn.duration(500)}
      style={styles.cover}
      onLayout={(event) => width.set(event.nativeEvent.layout.width)}
    >
      <View style={styles.frame} pointerEvents="none" />

      <Text style={styles.brand}>TRIPMATE</Text>
      <View style={styles.emblem}>
        <SymbolView
          name={{ ios: 'globe.asia.australia', android: 'public', web: 'public' }}
          size={34}
          tintColor={passport.gold}
        />
      </View>
      <Text style={styles.title}>PASSPORT</Text>

      <View style={styles.rule} />
      <Text style={styles.holder} numberOfLines={1}>{holder}</Text>
      <Text style={styles.since}>Traveler since {since}</Text>

      <Animated.View style={[styles.band, bandStyle]} pointerEvents="none" />
    </Animated.View>
  );
}

const createStyles = ({ passport }: Theme) => StyleSheet.create({
  cover: {
    backgroundColor: passport.burgundy,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    overflow: 'hidden', // keeps the light band inside the rounded corners
  },
  // A thin gold border inset from the edge, like the stamped frame on a real cover.
  frame: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    bottom: 10,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: passport.goldSoft,
  },
  brand: {
    fontFamily: fonts.serif,
    fontSize: 13,
    letterSpacing: 6,
    color: passport.gold,
    marginTop: spacing.xs,
  },
  emblem: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: passport.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.md,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: 8,
    color: passport.gold,
    textShadowColor: 'rgba(255, 236, 190, 0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  rule: {
    width: 56,
    height: 1.5,
    backgroundColor: passport.goldSoft,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  holder: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: passport.ivory,
    maxWidth: '90%',
  },
  since: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 13,
    color: passport.ivoryDim,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  band: {
    position: 'absolute',
    top: -60,
    bottom: -60,
    left: 0,
    width: 70,
    backgroundColor: 'rgba(255, 236, 190, 0.16)',
  },
});
