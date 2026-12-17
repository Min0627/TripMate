// A small card on the trip page: "Packing 3 of 8 packed" with a progress bar.
// The parent wraps it in a tappable button that opens the packing screen.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { PackingItem } from '../types/trip';
import { getPackedCount } from '../utils/packing';

export default function PackingCard({ items }: { items: PackingItem[] }) {
  const styles = useStyles(createStyles);
  const packed = getPackedCount(items);
  const percent = items.length === 0 ? 0 : Math.round((packed / items.length) * 100);
  const allDone = items.length > 0 && packed === items.length;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.title}>🧳 Packing</Text>
        <Text style={styles.status}>
          {items.length === 0 ? 'Start your list' : allDone ? 'All packed! ✨' : `${packed} of ${items.length} packed`}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
  },
  status: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.line,
    overflow: 'hidden',
  },
  fill: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
});
