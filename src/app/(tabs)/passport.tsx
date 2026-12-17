// The Passport tab: a burgundy passport cover, your travel numbers, and a stamp for every
// trip you have started. Trips that haven't started yet wait as faded stamps.

import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Backdrop from '../../components/Backdrop';
import PassportCover from '../../components/PassportCover';
import PrimaryButton from '../../components/PrimaryButton';
import StampCard, { GhostStamp } from '../../components/StampCard';
import { fonts, ISLAND_CLEARANCE, radius, spacing, Theme } from '../../constants/theme';
import { useProfile } from '../../context/ProfileContext';
import { useTrips } from '../../context/TripsContext';
import { getPassportData } from '../../utils/passport';
import { useStyles, useTheme } from '../../context/ThemeContext';

function Stat({ value, label }: { value: number; label: string }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function PassportScreen() {
  const styles = useStyles(createStyles);
  const { passport } = useTheme();
  const { profile } = useProfile();
  const { trips, isLoading } = useTrips();
  const { stamps, pending, daysTraveled, places } = getPassportData(trips);

  const since = new Date(profile.createdAt).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Backdrop />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Passport</Text>

        <PassportCover holder={profile.name === '' ? 'Traveler' : profile.name} since={since} />

        <View style={styles.statsRow}>
          <Stat value={stamps.length} label={stamps.length === 1 ? 'STAMP' : 'STAMPS'} />
          <View style={styles.statDivider} />
          <Stat value={daysTraveled} label={daysTraveled === 1 ? 'DAY' : 'DAYS'} />
          <View style={styles.statDivider} />
          <Stat value={places} label={places === 1 ? 'PLACE' : 'PLACES'} />
        </View>

        {/* The "visa page": cream paper that holds the stamps. */}
        <View style={styles.paper}>
          <View style={styles.ringBig} pointerEvents="none" />
          <View style={styles.ringSmall} pointerEvents="none" />
          <Text style={styles.paperTitle}>VISAS & STAMPS</Text>

          {isLoading ? (
            <ActivityIndicator color={passport.burgundy} style={styles.loader} />
          ) : stamps.length === 0 && pending.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Your pages are blank</Text>
              <Text style={styles.emptyText}>
                Plan a trip and a stamp will appear here the day you set off.
              </Text>
              <PrimaryButton label="Plan a trip" onPress={() => router.push('/trips/new')} />
            </View>
          ) : (
            <View style={styles.stampGrid}>
              {stamps.map((trip, index) => (
                <StampCard key={trip.id} trip={trip} index={index} />
              ))}
              {pending.map((trip) => (
                <GhostStamp key={trip.id} trip={trip} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors, passport }: Theme) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: ISLAND_CLEARANCE,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.8,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: fonts.serif,
    fontSize: 28,
    fontWeight: '700',
    color: passport.accentText,
  },
  statLabel: {
    fontFamily: fonts.serif,
    fontSize: 11,
    letterSpacing: 2.5,
    color: colors.muted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 34,
    backgroundColor: passport.goldSoft,
  },
  paper: {
    marginTop: spacing.md,
    backgroundColor: passport.ivory,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: passport.paperLine,
    padding: spacing.md,
    overflow: 'hidden',
    minHeight: 220,
  },
  // Faint rings behind the stamps, like the security patterns printed on real passport pages.
  ringBig: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 1.5,
    borderColor: passport.paperRing,
    top: 40,
    right: -90,
  },
  ringSmall: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1.5,
    borderColor: passport.paperRing,
    bottom: -40,
    left: -50,
  },
  paperTitle: {
    fontFamily: fonts.serif,
    fontSize: 12,
    letterSpacing: 4,
    color: passport.inkMuted,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  loader: {
    marginVertical: spacing.lg,
  },
  stampGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  empty: {
    alignItems: 'stretch',
    gap: spacing.sm,
  },
  emptyTitle: {
    fontFamily: fonts.serif,
    fontSize: 20,
    fontWeight: '700',
    color: passport.burgundy,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 14,
    color: passport.inkMuted,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
});
