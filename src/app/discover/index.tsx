// Discover: trip ideas to get inspired. Pick a continent, tap a place, see a day-by-day plan.

import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Chip from '../../components/Chip';
import DestinationCard from '../../components/DestinationCard';
import { spacing, Theme } from '../../constants/theme';
import { useStyles } from '../../context/ThemeContext';
import { CONTINENTS, ContinentId, getDestinationsFor } from '../../data/destinations';

export default function DiscoverScreen() {
  const styles = useStyles(createStyles);
  const [continent, setContinent] = useState<ContinentId | 'all'>('all');
  const destinations = getDestinationsFor(continent);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>Pick a place for ready-made ideas. One tap turns a plan into your own trip.</Text>

      <View style={styles.chipRow}>
        <Chip selected={continent === 'all'} onPress={() => setContinent('all')} accessibilityLabel="Continent All">
          <Text style={[styles.chipText, continent === 'all' && styles.chipTextSelected]}>🌍 All</Text>
        </Chip>
        {CONTINENTS.map((item) => (
          <Chip
            key={item.id}
            selected={continent === item.id}
            onPress={() => setContinent(item.id)}
            accessibilityLabel={`Continent ${item.label}`}
          >
            <Text style={[styles.chipText, continent === item.id && styles.chipTextSelected]}>
              {item.emoji} {item.label}
            </Text>
          </Chip>
        ))}
      </View>

      {destinations.length === 0 ? (
        <Text style={styles.empty}>More places are coming to this continent soon.</Text>
      ) : (
        destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            onPress={() => router.push({ pathname: '/discover/[id]', params: { id: destination.id } })}
          />
        ))
      )}
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  intro: { fontSize: 15, color: colors.muted, lineHeight: 21, marginBottom: spacing.md },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  chipTextSelected: { color: colors.accent },
  empty: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: spacing.lg },
});
