// One plan in a day's timeline: the time on the left, the details on the right.
// Tapping it opens the plan so you can edit or delete it.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { ItineraryItem } from '../types/trip';
import BouncyPressable from './BouncyPressable';

interface PlanItemCardProps {
  item: ItineraryItem;
  index: number; // decides the marker color
  onPress: () => void;
}

export default function PlanItemCard({ item, index, onPress }: PlanItemCardProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const markerColors = [colors.coral, colors.lagoon, colors.sun, colors.mint];
  const marker = markerColors[index % markerColors.length];

  return (
    <BouncyPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.time === '' ? 'Any time' : item.time}, ${item.title}`}
      style={styles.card}
    >
      <View style={styles.timeColumn}>
        <View style={[styles.marker, { backgroundColor: marker }]} />
        <Text style={styles.time}>{item.time === '' ? 'Any time' : item.time}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.title}>{item.title}</Text>
        {item.location !== '' && <Text style={styles.location}>📍 {item.location}</Text>}
        {item.note !== '' && <Text style={styles.note}>{item.note}</Text>}
      </View>
    </BouncyPressable>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  timeColumn: {
    width: 62,
    alignItems: 'flex-start',
  },
  marker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: 6,
  },
  time: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.accent,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  location: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 3,
  },
  note: {
    fontSize: 14,
    color: colors.muted,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
});
