// One idea on the Explore list: a colored emoji tile, place, tagline and how long the plan is.

import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { Destination, getNightsLabel } from '../data/destinations';
import { getTripGradient } from '../utils/tripLook';
import BouncyPressable from './BouncyPressable';
import Icon from './Icon';

interface DestinationCardProps {
  destination: Destination;
  onPress: () => void;
}

export default function DestinationCard({ destination, onPress }: DestinationCardProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${destination.city}, ${destination.country}`}
      style={styles.card}
    >
      <LinearGradient colors={getTripGradient(destination.city)} style={styles.tile}>
        <Text style={styles.emoji}>{destination.emoji}</Text>
      </LinearGradient>
      <View style={styles.details}>
        <Text style={styles.city}>{destination.city}</Text>
        <Text style={styles.country}>{destination.country} · {getNightsLabel(destination)}</Text>
        <Text style={styles.tagline} numberOfLines={2}>{destination.tagline}</Text>
      </View>
      <Icon name="chevron-forward" size={18} color={colors.muted} />
    </BouncyPressable>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md - 2,
    gap: spacing.md - 2,
    marginBottom: spacing.sm + 2,
    ...shadow,
  },
  tile: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 30 },
  details: { flex: 1, minWidth: 0 },
  city: { fontSize: 17, fontWeight: '700', color: colors.ink },
  country: { fontSize: 13, fontWeight: '700', color: colors.accent, marginTop: 1 },
  tagline: { fontSize: 13, color: colors.muted, marginTop: 3, lineHeight: 18 },
});
