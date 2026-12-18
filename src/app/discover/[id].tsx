// One place in detail: what is worth seeing, what to eat, the best time to go. Tick the things
// you like, then start a trip with them or add them to a trip you already have.

import { LinearGradient } from 'expo-linear-gradient';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BouncyPressable from '../../components/BouncyPressable';
import Icon from '../../components/Icon';
import PickerField from '../../components/PickerField';
import PrimaryButton from '../../components/PrimaryButton';
import SectionTitle from '../../components/SectionTitle';
import { getCurrencyLabel } from '../../constants/currencies';
import { radius, spacing, Theme } from '../../constants/theme';
import { useItinerary } from '../../context/ItineraryContext';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { useTrips } from '../../context/TripsContext';
import { budgetLabel, getPlace, HighlightKind } from '../../data/places';
import { buildPlansForExistingTrip, buildPlansFromPicks, buildTripFromPlace } from '../../utils/discover';
import { getTripGradient } from '../../utils/tripLook';

const KIND_ICONS: Record<HighlightKind, React.ComponentProps<typeof Icon>['name']> = {
  Sights: 'camera',
  Culture: 'business',
  Nature: 'leaf',
  Food: 'restaurant',
  Views: 'sunny',
  Fun: 'happy',
};

export default function PlaceScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { trips, addTrip } = useTrips();
  const { addItem } = useItinerary();
  const [picked, setPicked] = useState<number[]>([]); // positions in the highlights list
  const [busy, setBusy] = useState(false); // stops a double tap from making two trips

  const item = getPlace(id);
  if (!item) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>We couldn’t find that place.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const picks = item.highlights.filter((_, index) => picked.includes(index));
  const toggle = (index: number) =>
    setPicked((current) => (current.includes(index) ? current.filter((i) => i !== index) : [...current, index]));

  const startTrip = () => {
    if (busy) return;
    setBusy(true);
    const trip = addTrip(buildTripFromPlace(item, picks.length));
    buildPlansFromPicks(item, picks, trip.id).forEach(addItem);
    router.replace({ pathname: '/trips/[id]', params: { id: trip.id } });
  };

  const addToTrip = (tripId: string) => {
    if (busy) return;
    setBusy(true);
    buildPlansForExistingTrip(item, picks, tripId).forEach(addItem);
    router.replace({ pathname: '/trips/[id]', params: { id: tripId } });
  };

  const facts: { icon: React.ComponentProps<typeof Icon>['name']; label: string; value: string }[] = [
    { icon: 'calendar', label: 'Best time', value: item.bestTime },
    { icon: 'cash', label: 'Budget', value: budgetLabel(item.budget) },
    { icon: 'card', label: 'Currency', value: getCurrencyLabel(item.currency) },
    { icon: 'restaurant', label: 'Must eat', value: item.mustEat },
  ];

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: item.city }} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={getTripGradient(item.city)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <Text style={styles.heroEmoji}>{item.emoji}</Text>
          <Text style={styles.heroCity}>{item.city}</Text>
          <Text style={styles.heroCountry}>{item.country}</Text>
          <Text style={styles.heroTagline}>{item.tagline}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <View style={styles.factsBox}>
            {facts.map((fact) => (
              <View key={fact.label} style={styles.fact}>
                <Icon name={fact.icon} size={20} color={colors.accent} />
                <View style={styles.factText}>
                  <Text style={styles.factLabel}>{fact.label}</Text>
                  <Text style={styles.factValue}>{fact.value}</Text>
                </View>
              </View>
            ))}
          </View>

          <SectionTitle title="Worth seeing and doing" />
          <Text style={styles.hint}>Tap the ones you like. They go into your plan.</Text>
          {item.highlights.map(([name, kind, about], index) => {
            const selected = picked.includes(index);
            return (
              <BouncyPressable
                key={name}
                onPress={() => toggle(index)}
                accessibilityRole="button"
                accessibilityLabel={`${selected ? 'Remove' : 'Pick'} ${name}`}
                aria-selected={selected}
                style={[styles.row, selected && styles.rowSelected]}
              >
                <View style={styles.kindTile}>
                  <Icon name={KIND_ICONS[kind]} size={22} color={colors.accent} />
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{name}</Text>
                  <Text style={styles.rowKind}>{kind}</Text>
                  <Text style={styles.rowAbout}>{about}</Text>
                </View>
                <Icon
                  name={selected ? 'checkmark-circle' : 'add-circle-outline'}
                  size={28}
                  color={selected ? colors.accent : colors.muted}
                />
              </BouncyPressable>
            );
          })}

          <Text style={styles.note}>
            Prices and opening times change, so check them before you go. You can edit every plan afterwards.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label={picks.length === 0 ? 'Start a trip here' : `Start a trip with ${picks.length} pick${picks.length === 1 ? '' : 's'}`}
          icon="airplane"
          onPress={startTrip}
        />
        {trips.length > 0 && picks.length > 0 && (
          <PickerField
            value=""
            options={trips.map((trip) => ({ id: trip.id, label: trip.name, detail: trip.destination, emoji: trip.emoji }))}
            onChange={addToTrip}
            placeholder="Add to a trip"
            title="Add to which trip?"
            searchPlaceholder="Search your trips"
            accessibilityLabel="Add to a trip"
            renderTrigger={(open) => (
              <View style={styles.secondary}>
                <PrimaryButton variant="secondary" label="Add picks to a trip I have" icon="albums-outline" onPress={open} />
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 180 },
  hero: { padding: spacing.lg, paddingBottom: spacing.xl, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  heroEmoji: { fontSize: 52 },
  heroCity: { fontSize: 34, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.8, marginTop: spacing.sm },
  heroCountry: { fontSize: 16, fontWeight: '700', color: 'rgba(255, 255, 255, 0.85)' },
  heroTagline: { fontSize: 15, color: 'rgba(255, 255, 255, 0.92)', marginTop: spacing.sm, lineHeight: 21 },
  body: { padding: spacing.md },
  factsBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.md,
    ...shadow,
  },
  fact: { flexDirection: 'row', gap: spacing.md - 2, alignItems: 'flex-start' },
  factText: { flex: 1 },
  factLabel: { fontSize: 12, fontWeight: '800', color: colors.muted, letterSpacing: 0.6, textTransform: 'uppercase' },
  factValue: { fontSize: 15, fontWeight: '600', color: colors.ink, marginTop: 1, lineHeight: 20 },
  hint: { fontSize: 14, color: colors.muted, marginTop: -spacing.xs, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md - 2,
    marginBottom: spacing.sm,
  },
  rowSelected: { borderColor: colors.accent, backgroundColor: colors.lilac },
  kindTile: {
    width: 44,
    height: 44,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: colors.ink },
  rowKind: { fontSize: 12, fontWeight: '800', color: colors.accent, marginTop: 1 },
  rowAbout: { fontSize: 14, color: colors.muted, marginTop: 3, lineHeight: 19 },
  note: { fontSize: 13, color: colors.muted, lineHeight: 19, marginTop: spacing.sm },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  secondary: {},
  missing: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background },
  missingText: { fontSize: 16, color: colors.muted, textAlign: 'center' },
});
