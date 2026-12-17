// A short timeline of the plans for one day of the trip.

import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../constants/theme';
import { ItineraryItem } from '../types/trip';
import Card from './Card';

interface ItineraryPreviewProps {
  dayNumber: number;
  items: ItineraryItem[];
}

export default function ItineraryPreview({ dayNumber, items }: ItineraryPreviewProps) {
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
                <View style={styles.marker} />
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

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  time: {
    width: 48,
    fontSize: 14,
    fontWeight: '600',
    color: colors.ocean,
  },
  rail: {
    width: 20,
    alignItems: 'center',
  },
  marker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.sun,
    marginTop: 4,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.oceanSoft,
    marginVertical: 2,
  },
  details: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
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
