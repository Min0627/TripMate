// A short timeline of the plans for one day of the trip.
// Each stop gets its own color from the dreamy palette.

import { StyleSheet, Text, View } from 'react-native';
import { spacing, Theme } from '../constants/theme';
import { ItineraryItem } from '../types/trip';
import Card from './Card';
import { useStyles, useTheme } from '../context/ThemeContext';

interface ItineraryPreviewProps {
  dayNumber: number;
  items: ItineraryItem[];
}

export default function ItineraryPreview({ dayNumber, items }: ItineraryPreviewProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const STOP_COLORS = [colors.coral, colors.lagoon, colors.lilac, colors.sun];
  const dayItems = items.filter((item) => item.dayNumber === dayNumber);

  return (
    <Card title={`Day ${dayNumber} plan`}>
      {dayItems.length === 0 ? (
        <Text style={styles.empty}>No plans for this day yet. Add one to get started.</Text>
      ) : (
        // We use .map() instead of FlatList because this list is short and sits
        // inside a ScrollView. Nesting FlatList in ScrollView causes warnings.
        dayItems.map((item, index) => {
          const isLast = index === dayItems.length - 1;
          return (
            <View key={item.id} style={styles.row}>
              <Text style={styles.time}>{item.time}</Text>
              <View style={styles.rail}>
                <View style={[styles.marker, { backgroundColor: STOP_COLORS[index % STOP_COLORS.length] }]} />
                {!isLast && <View style={styles.line} />}
              </View>
              <View style={styles.details}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.location}>{item.location}</Text>
              </View>
            </View>
          );
        })
      )}
    </Card>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  time: {
    width: 50,
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },
  rail: {
    width: 22,
    alignItems: 'center',
  },
  marker: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 3,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.line,
    marginVertical: 3,
  },
  details: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  location: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  empty: {
    fontSize: 14,
    color: colors.muted,
  },
});
