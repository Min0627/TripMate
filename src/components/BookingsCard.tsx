// A small card on the trip page: "Bookings · 3 saved". The parent makes it tappable.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { Booking } from '../types/booking';

export default function BookingsCard({ bookings }: { bookings: Booking[] }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>🎫 Bookings</Text>
      <Text style={styles.status}>
        {bookings.length === 0 ? 'Save your confirmation codes' : `${bookings.length} saved`}
      </Text>
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.sm,
  },
  title: { fontSize: 17, fontWeight: '800', color: colors.ink },
  status: { flexShrink: 1, fontSize: 14, fontWeight: '700', color: colors.accent, textAlign: 'right' },
});
