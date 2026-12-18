// Explore: trip ideas to get inspired. Pick a continent, tap a place, see a day-by-day plan.

import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Chip from '../../components/Chip';
import DestinationCard from '../../components/DestinationCard';
import { ISLAND_CLEARANCE, spacing, Theme, type } from '../../constants/theme';
import { useStyles } from '../../context/ThemeContext';
import { CONTINENTS, ContinentId, getDestinationsFor } from '../../data/destinations';

export default function ExploreScreen() {
  const styles = useStyles(createStyles);
  const [continent, setContinent] = useState<ContinentId | 'all'>('all');
  const destinations = getDestinationsFor(continent);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.intro}>Ready-made plans. One tap turns an idea into your own trip.</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow} style={styles.chipScroll}>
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
        </ScrollView>

        <View>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: ISLAND_CLEARANCE },
  title: { ...type.largeTitle, color: colors.ink },
  intro: { fontSize: 15, color: colors.muted, lineHeight: 21, marginTop: 2, marginBottom: spacing.md },
  chipScroll: { marginHorizontal: -spacing.md, marginBottom: spacing.md },
  chipRow: { gap: spacing.sm, paddingHorizontal: spacing.md },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  chipTextSelected: { color: colors.accent },
  empty: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: spacing.lg },
});
