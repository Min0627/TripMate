// One passport stamp for a trip, plus a faded "waiting" stamp for trips that haven't started.
//
// Each stamp is a little different (round or rectangular, a different ink color, tilted a
// little), but always the same for the same trip: the look is worked out from the trip's id.

import { StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { fonts, Theme } from '../constants/theme';
import { Trip } from '../types/trip';
import { daysUntil, parseDateString } from '../utils/dates';
import { getCity, getCountry } from '../utils/passport';
import { useStyles, useTheme } from '../context/ThemeContext';

// Turns the trip id into a number, so the same trip always gets the same stamp look.
function hashOf(id: string): number {
  let total = 0;
  for (let i = 0; i < id.length; i++) total += id.charCodeAt(i) * (i + 1);
  return total;
}

function stampDate(trip: Trip): string {
  return parseDateString(trip.startDate)
    .toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase();
}

interface StampCardProps {
  trip: Trip;
  index: number; // position in the list: stamps land one after another
}

export default function StampCard({ trip, index }: StampCardProps) {
  const styles = useStyles(createStyles);
  const hash = hashOf(trip.id);
  const { passport } = useTheme();
  const inks = [passport.stampBurgundy, passport.stampNavy, passport.stampGreen];
  const ink = inks[hash % inks.length];
  const isRound = hash % 2 === 0;
  const tilt = ((hash % 13) - 6) * 1.4; // between about -8 and +8 degrees
  const city = getCity(trip.destination);
  const country = getCountry(trip.destination);

  return (
    // The outer view does the "stamping" motion, the inner one holds the tilt.
    // They are separate because an animation would otherwise replace the tilt.
    <Animated.View
      entering={ZoomIn.delay(Math.min(index, 6) * 220).springify().damping(10).stiffness(150)}
    >
      <View style={{ transform: [{ rotate: `${tilt}deg` }], opacity: 0.9 }}>
        {isRound ? (
          <View style={[styles.round, { borderColor: ink }]}>
            <View style={[styles.roundInner, { borderColor: ink }]}>
              <Text style={[styles.tiny, { color: ink }]}>ARRIVED</Text>
              <Text style={styles.roundEmoji}>{trip.emoji}</Text>
              <Text style={[styles.city, { color: ink }]} numberOfLines={1}>{city}</Text>
              <Text style={[styles.date, { color: ink }]}>{stampDate(trip)}</Text>
            </View>
          </View>
        ) : (
          <View style={[styles.rect, { borderColor: ink }]}>
            <View style={[styles.rectInner, { borderColor: ink }]}>
              <Text style={[styles.tiny, { color: ink }]}>ARRIVED</Text>
              <Text style={[styles.rectCity, { color: ink }]} numberOfLines={1}>{city}</Text>
              <Text style={[styles.country, { color: ink }]} numberOfLines={1}>
                {country === '' ? trip.name : country}
              </Text>
              <View style={styles.rectFooter}>
                <Text style={[styles.date, { color: ink }]}>{stampDate(trip)}</Text>
                <Text style={styles.rectEmoji}>{trip.emoji}</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
}

// A faded, dashed outline: "your stamp lands here when this trip begins".
export function GhostStamp({ trip }: { trip: Trip }) {
  const styles = useStyles(createStyles);
  const days = daysUntil(parseDateString(trip.startDate));
  return (
    <View style={styles.ghost}>
      <Text style={styles.ghostEmoji}>{trip.emoji}</Text>
      <Text style={styles.ghostCity} numberOfLines={1}>{getCity(trip.destination)}</Text>
      <Text style={styles.ghostNote}>{days === 1 ? 'Stamp in 1 day' : `Stamp in ${days} days`}</Text>
    </View>
  );
}

const createStyles = ({ passport }: Theme) => StyleSheet.create({
  round: {
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundInner: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  roundEmoji: {
    fontSize: 24,
    marginVertical: 1,
  },
  rect: {
    width: 164,
    height: 104,
    borderRadius: 12,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rectInner: {
    width: 150,
    height: 90,
    borderRadius: 8,
    borderWidth: 1.5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'space-between',
  },
  rectFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rectEmoji: {
    fontSize: 18,
  },
  tiny: {
    fontFamily: fonts.serif,
    fontSize: 9,
    letterSpacing: 2.5,
    fontWeight: '700',
  },
  city: {
    fontFamily: fonts.serif,
    fontSize: 15,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    maxWidth: '100%',
  },
  rectCity: {
    fontFamily: fonts.serif,
    fontSize: 19,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  country: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 12,
  },
  date: {
    fontFamily: fonts.serif,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  ghost: {
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: passport.inkMuted,
    opacity: 0.6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  ghostEmoji: {
    fontSize: 24,
    opacity: 0.6,
  },
  ghostCity: {
    fontFamily: fonts.serif,
    fontSize: 14,
    fontWeight: '700',
    color: passport.inkMuted,
    marginTop: 2,
    maxWidth: '100%',
  },
  ghostNote: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 11,
    color: passport.inkMuted,
    marginTop: 2,
  },
});
