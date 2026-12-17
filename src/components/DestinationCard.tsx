// One idea on the Discover list: emoji, place, tagline and how long the plan is.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { Destination, getNightsLabel } from '../data/destinations';
import BouncyPressable from './BouncyPressable';

interface DestinationCardProps {
  destination: Destination;
  onPress: () => void;
}

export default function DestinationCard({ destination, onPress }: DestinationCardProps) {
  const styles = useStyles(createStyles);
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${destination.city}, ${destination.country}`}
      style={styles.card}
    >
      <View style={styles.emojiCircle}>
        <Text style={styles.emoji}>{destination.emoji}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.city}>{destination.city}</Text>
        <Text style={styles.country}>{destination.country} · {getNightsLabel(destination)}</Text>
        <Text style={styles.tagline} numberOfLines={2}>{destination.tagline}</Text>
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  emojiCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  details: { flex: 1 },
  city: { fontSize: 18, fontWeight: '800', color: colors.ink },
  country: { fontSize: 13, fontWeight: '700', color: colors.accent, marginTop: 2 },
  tagline: { fontSize: 14, color: colors.muted, marginTop: 4, lineHeight: 19 },
});
