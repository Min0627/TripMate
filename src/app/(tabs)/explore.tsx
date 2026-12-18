// Explore: find out what is worth seeing in a place. Search by city or country ("malaysia"),
// filter by continent, tap a place to see its highlights.

import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BouncyPressable from '../../components/BouncyPressable';
import Chip from '../../components/Chip';
import DestinationCard from '../../components/DestinationCard';
import Icon from '../../components/Icon';
import { ISLAND_CLEARANCE, radius, spacing, Theme, type } from '../../constants/theme';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { CONTINENTS, ContinentId, PLACES, searchPlaces } from '../../data/places';

export default function ExploreScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState<ContinentId | 'all'>('all');
  const results = searchPlaces(query, continent);

  const openPlace = (id: string) => router.push({ pathname: '/discover/[id]', params: { id } });

  // A random place, for when you have no idea where to go.
  const surprise = () => {
    const pool = results.length > 0 ? results : PLACES;
    openPlace(pool[Math.floor(Math.random() * pool.length)].id);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.intro}>What is worth seeing, eating and doing, in {PLACES.length} places.</Text>

        <View style={styles.searchBox}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search a city, country or food"
            placeholderTextColor={colors.muted}
            autoCorrect={false}
            accessibilityLabel="Search places"
            returnKeyType="search"
          />
        </View>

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

        <BouncyPressable onPress={surprise} accessibilityRole="button" accessibilityLabel="Surprise me" style={styles.surprise}>
          <Icon name="dice" size={22} color={colors.onDusk} />
          <Text style={styles.surpriseText}>Surprise me</Text>
        </BouncyPressable>

        <Text style={styles.count}>{results.length === 1 ? '1 place' : `${results.length} places`}</Text>
        {results.length === 0 ? (
          <Text style={styles.empty}>No places match. Try a country name like “Japan”.</Text>
        ) : (
          results.map((item) => <DestinationCard key={item.id} destination={item} onPress={() => openPlace(item.id)} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: ISLAND_CLEARANCE },
  title: { ...type.largeTitle, color: colors.ink },
  intro: { fontSize: 15, color: colors.muted, marginTop: 2, marginBottom: spacing.md },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
  },
  searchInput: { flex: 1, paddingVertical: 13, fontSize: 16, color: colors.ink },
  chipScroll: { marginHorizontal: -spacing.md, marginVertical: spacing.md },
  chipRow: { gap: spacing.sm, paddingHorizontal: spacing.md },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  chipTextSelected: { color: colors.accent },
  surprise: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.dusk,
    borderRadius: radius.md,
    paddingVertical: 14,
    marginBottom: spacing.md,
  },
  surpriseText: { fontSize: 16, fontWeight: '700', color: colors.onDusk },
  count: { fontSize: 13, fontWeight: '800', color: colors.muted, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: spacing.sm },
  empty: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: spacing.lg },
});
