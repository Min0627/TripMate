// The hero of the dashboard: your next trip, styled like a dreamy boarding pass.
// It drops in when the screen opens, the emoji floats, a plane flies along the arc,
// and the countdown rolls up. Trips to Tokyo also get a little skyline.

import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { radius, spacing, Theme } from '../constants/theme';
import { useCountUp } from '../hooks/useCountUp';
import { Trip } from '../types/trip';
import CityBackdrop from './CityBackdrop';
import FlightPath from './FlightPath';
import { daysUntil, formatShortDate, parseDateString } from '../utils/dates';
import { useStyles } from '../context/ThemeContext';

interface TripPassCardProps {
  trip: Trip;
}

interface Countdown {
  number?: number; // set when we can count up, e.g. 12
  text: string; // used when there is no number, e.g. "Today"
  label: string;
}

// Turns the trip dates into a friendly status. Pure function = easy to test.
function getCountdown(trip: Trip): Countdown {
  const days = daysUntil(parseDateString(trip.startDate));
  if (days > 1) return { number: days, text: String(days), label: 'days to go' };
  if (days === 1) return { number: 1, text: '1', label: 'day to go' };
  if (days === 0) return { text: 'Today', label: 'you fly out' };
  if (daysUntil(parseDateString(trip.endDate)) >= 0) return { text: 'Now', label: 'trip in progress' };
  return { text: 'Done', label: 'welcome home' };
}

export default function TripPassCard({ trip }: TripPassCardProps) {
  const styles = useStyles(createStyles);
  const countdown = getCountdown(trip);
  const counted = useCountUp(countdown.number ?? 0);
  const reduceMotion = useReducedMotion();

  // The emoji bobs up and down forever, very gently.
  const lift = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return;
    const glide = { duration: 1800, easing: Easing.inOut(Easing.sin) };
    lift.set(withRepeat(withSequence(withTiming(-9, glide), withTiming(0, glide)), -1));
  }, [lift, reduceMotion]);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.get() }, { rotate: `${lift.get() * -0.6}deg` }],
  }));

  return (
    // FadeInDown: slides down into place with a springy settle, once, when the card appears.
    <Animated.View entering={FadeInDown.springify().damping(13).stiffness(110)} style={styles.pass}>
      {/* Decorative color blobs, kept to the edges so text stays easy to read. */}
      <View style={[styles.blob, styles.blobCoral]} pointerEvents="none" />
      <View style={[styles.blob, styles.blobLagoon]} pointerEvents="none" />
      <View style={[styles.blob, styles.blobPeach]} pointerEvents="none" />

      <View style={styles.top}>
        {/* Drawn first so the text sits on top of it. Only shows for cities we have a skyline for. */}
        <CityBackdrop destination={trip.destination} />
        <Animated.Text style={[styles.emoji, floatStyle]}>{trip.emoji}</Animated.Text>
        <Text style={styles.destination}>{trip.destination}</Text>
        <Text style={styles.tripName}>{trip.name}</Text>
      </View>

      {/* The tear line, bent into a flight arc with a plane flying along it. */}
      <FlightPath />

      <View style={styles.bottom}>
        <View>
          <Text style={styles.metaLabel}>Departs</Text>
          <Text style={styles.metaValue}>{formatShortDate(parseDateString(trip.startDate))}</Text>
        </View>
        <View>
          <Text style={styles.metaLabel}>Returns</Text>
          <Text style={styles.metaValue}>{formatShortDate(parseDateString(trip.endDate))}</Text>
        </View>
        <View style={styles.countdown}>
          <Text style={styles.countdownValue}>
            {countdown.number !== undefined ? counted : countdown.text}
          </Text>
          <Text style={styles.countdownLabel}>{countdown.label}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  pass: {
    backgroundColor: colors.dusk,
    borderRadius: radius.xl,
    marginBottom: spacing.lg,
    overflow: 'hidden', // clips the blobs to the card's rounded corners
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobCoral: {
    width: 190,
    height: 190,
    top: -70,
    right: -50,
    backgroundColor: colors.coral,
    opacity: 0.75,
  },
  blobLagoon: {
    width: 130,
    height: 130,
    top: 135,
    right: -55,
    backgroundColor: colors.lagoon,
    opacity: 0.35,
  },
  blobPeach: {
    width: 120,
    height: 120,
    bottom: -50,
    right: 20,
    backgroundColor: colors.peach,
    opacity: 0.28,
  },
  top: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  emoji: {
    fontSize: 44,
    marginBottom: spacing.sm,
    alignSelf: 'flex-start',
  },
  destination: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.onDusk,
    letterSpacing: -0.8,
  },
  tripName: {
    fontSize: 15,
    color: colors.onDuskSoft,
    marginTop: spacing.xs,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: spacing.lg,
  },
  metaLabel: {
    fontSize: 13,
    color: colors.onDuskSoft,
  },
  metaValue: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.onDusk,
    marginTop: 2,
  },
  countdown: {
    alignItems: 'flex-end',
  },
  countdownValue: {
    fontSize: 42,
    fontWeight: '800',
    color: colors.sun,
    lineHeight: 46,
  },
  countdownLabel: {
    fontSize: 13,
    color: colors.onDuskSoft,
  },
});
