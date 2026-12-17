// Shown on the dashboard when there is no trip to feature yet.
// Reuses the flight arc, so even the empty screen has a little plane flying.

import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { radius, spacing, Theme } from '../constants/theme';
import FlightPath from './FlightPath';
import PrimaryButton from './PrimaryButton';
import { useStyles } from '../context/ThemeContext';

interface EmptyTripCardProps {
  title: string;
  subtitle: string;
  onPlanTrip: () => void;
}

export default function EmptyTripCard({ title, subtitle, onPlanTrip }: EmptyTripCardProps) {
  const styles = useStyles(createStyles);
  return (
    <Animated.View entering={FadeInDown.springify().damping(13).stiffness(110)} style={styles.card}>
      <View style={[styles.blob, styles.blobCoral]} pointerEvents="none" />
      <View style={[styles.blob, styles.blobLagoon]} pointerEvents="none" />

      <Text style={styles.emoji}>🧳</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <View style={styles.arc}>
        <FlightPath />
      </View>
      <PrimaryButton variant="secondary" label="Plan a trip" onPress={onPlanTrip} />
    </Animated.View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    backgroundColor: colors.dusk,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobCoral: {
    width: 170,
    height: 170,
    top: -60,
    right: -50,
    backgroundColor: colors.coral,
    opacity: 0.75,
  },
  blobLagoon: {
    width: 120,
    height: 120,
    bottom: -40,
    left: -30,
    backgroundColor: colors.lagoon,
    opacity: 0.3,
  },
  arc: {
    marginBottom: spacing.md, // keeps the dotted arc from touching the button
  },
  emoji: {
    fontSize: 44,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.onDusk,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 15,
    color: colors.onDuskSoft,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
    lineHeight: 21,
  },
});
