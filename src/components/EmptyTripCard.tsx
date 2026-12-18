// Shown on Home when there is no trip to feature yet.

import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import PrimaryButton from './PrimaryButton';

interface EmptyTripCardProps {
  title: string;
  subtitle: string;
  onPlanTrip: () => void;
}

export default function EmptyTripCard({ title, subtitle, onPlanTrip }: EmptyTripCardProps) {
  const styles = useStyles(createStyles);
  return (
    <Animated.View entering={FadeInDown.springify().damping(15).stiffness(120)} style={styles.card}>
      <Text style={styles.emoji}>🧳</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <PrimaryButton label="Plan a trip" icon="add" onPress={onPlanTrip} />
    </Animated.View>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadow,
  },
  emoji: { fontSize: 44 },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink, letterSpacing: -0.4 },
  subtitle: { fontSize: 15, color: colors.muted, lineHeight: 21, marginBottom: spacing.sm },
});
