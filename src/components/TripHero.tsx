// The big colorful card for a trip: used at the top of Home and at the top of the trip page.
// Its colors come from the destination, so every place has its own look.

import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { radius, spacing } from '../constants/theme';
import { useCountUp } from '../hooks/useCountUp';
import { Trip } from '../types/trip';
import { formatShortDate, parseDateString, tripLengthInDays } from '../utils/dates';
import { getCountdown, getTripGradient } from '../utils/tripLook';
import { getStatusLabel } from '../utils/trips';
import Icon from './Icon';

interface TripHeroProps {
  trip: Trip;
  // "header" = flat top edge, used on the trip page. "card" = rounded on all sides, used on Home.
  variant?: 'card' | 'header';
}

export default function TripHero({ trip, variant = 'card' }: TripHeroProps) {
  const countdown = getCountdown(trip);
  const counted = useCountUp(countdown.number ?? 0);
  const days = tripLengthInDays(trip.startDate, trip.endDate);
  const dates = `${formatShortDate(parseDateString(trip.startDate))} to ${formatShortDate(parseDateString(trip.endDate))}`;
  const [from, to] = getTripGradient(trip.destination);

  return (
    <Animated.View entering={FadeInDown.springify().damping(15).stiffness(120)}>
      <LinearGradient
        colors={[from, to]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, variant === 'header' && styles.header]}
      >
        {/* A big, faint emoji in the corner: decoration that never gets in the way of the text. */}
        <Text style={styles.watermark} pointerEvents="none">{trip.emoji}</Text>

        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{getStatusLabel(trip)}</Text>
        </View>

        <Text style={styles.name} numberOfLines={2}>{trip.name}</Text>
        <View style={styles.row}>
          <Icon name="location-sharp" size={15} color="rgba(255,255,255,0.85)" />
          <Text style={styles.destination} numberOfLines={1}>{trip.destination}</Text>
        </View>

        <View style={styles.bottom}>
          <View style={styles.flexOne}>
            <Text style={styles.dates}>{dates}</Text>
            <Text style={styles.length}>{days === 1 ? 'Day trip' : `${days} days · ${days - 1} nights`}</Text>
          </View>
          <View style={styles.countdown}>
            <Text style={styles.countNumber}>{countdown.number !== undefined ? counted : countdown.text}</Text>
            <Text style={styles.countLabel}>{countdown.label}</Text>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    paddingTop: spacing.md + 4,
    overflow: 'hidden',
    minHeight: 200,
  },
  header: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  watermark: {
    position: 'absolute',
    right: -10,
    top: 4,
    fontSize: 120,
    opacity: 0.2,
    transform: [{ rotate: '12deg' }],
  },
  statusPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginBottom: spacing.md,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    maxWidth: '85%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  destination: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  flexOne: {
    flex: 1,
  },
  dates: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  length: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  countdown: {
    alignItems: 'flex-end',
  },
  countNumber: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 42,
  },
  countLabel: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    fontWeight: '700',
  },
});
