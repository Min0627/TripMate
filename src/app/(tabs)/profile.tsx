// The "You" tab: your profile, travel stamps, look of the app and alerts.
// Everything is saved on this phone. Real log in and sign up come later,
// together with the community features.

import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Linking, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { ZoomIn } from 'react-native-reanimated';
import Card from '../../components/Card';
import Chip from '../../components/Chip';
import PrimaryButton from '../../components/PrimaryButton';
import SectionTitle from '../../components/SectionTitle';
import StampCard, { GhostStamp } from '../../components/StampCard';
import ThemePicker from '../../components/ThemePicker';
import { CURRENCIES } from '../../constants/currencies';
import { ISLAND_CLEARANCE, radius, spacing, Theme, type } from '../../constants/theme';
import { useProfile } from '../../context/ProfileContext';
import { useStyles, useTheme } from '../../context/ThemeContext';
import { useTrips } from '../../context/TripsContext';
import { sendTestAlert } from '../../services/notifications';
import { getPassportData } from '../../utils/passport';

const AVATARS = ['😎', '🧑‍🚀', '🦊', '🐼', '🐙', '🌴', '🦋', '🍜', '🎒', '🌈', '🐳', '🦄'];
const MAX_NAME_LENGTH = 30;

function Stat({ value, label }: { value: number; label: string }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { profile, updateProfile } = useProfile();
  const { trips, isLoading } = useTrips();
  const { stamps, pending, daysTraveled, places } = getPassportData(trips);

  // The form keeps its own copy until the user taps "Save profile".
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [homeCurrency, setHomeCurrency] = useState(profile.homeCurrency);

  const travelerSince = new Date(profile.createdAt).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  // Lets you check that reminders will really reach this phone.
  const handleTestAlert = async () => {
    const result = await sendTestAlert();
    if (result === 'scheduled') {
      Alert.alert('Test alert on its way', 'It should arrive in about 5 seconds. You can switch to another app or lock the screen.');
    } else if (result === 'denied') {
      Alert.alert(
        'Alerts are off',
        'TripMate isn’t allowed to send notifications. Turn them on in Settings.',
        [{ text: 'Not now', style: 'cancel' }, { text: 'Open Settings', onPress: () => Linking.openSettings() }],
      );
    } else {
      Alert.alert('Not available here', 'Phone alerts only work on a phone, not in a web browser.');
    }
  };

  const handleSave = () => {
    updateProfile({ name: name.trim(), avatar, homeCurrency });
    // Profile is a tab, so there is no "back". Jump to the Home tab to see the new greeting.
    router.navigate('/');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>You</Text>
        <View style={styles.hero}>
          <View style={styles.avatarCircle}>
            {/* "key" changes with the avatar, so the new emoji pops in each time you pick one. */}
            <Animated.Text key={avatar} entering={ZoomIn.springify().damping(11)} style={styles.avatarEmoji}>
              {avatar}
            </Animated.Text>
          </View>
          <Text style={styles.heroName}>{name.trim() === '' ? 'Your name' : name.trim()}</Text>
          <Text style={styles.heroSince}>Traveler since {travelerSince}</Text>
        </View>

        <View style={styles.statsRow}>
          <Stat value={stamps.length} label={stamps.length === 1 ? 'STAMP' : 'STAMPS'} />
          <View style={styles.statDivider} />
          <Stat value={daysTraveled} label={daysTraveled === 1 ? 'DAY' : 'DAYS'} />
          <View style={styles.statDivider} />
          <Stat value={places} label={places === 1 ? 'PLACE' : 'PLACES'} />
        </View>

        <SectionTitle title="Travel stamps" />
        {/* The "visa page": cream paper that holds the stamps. */}
        <View style={styles.paper}>
          {isLoading ? (
            <ActivityIndicator color={colors.accent} />
          ) : stamps.length === 0 && pending.length === 0 ? (
            <Text style={styles.paperEmpty}>
              Plan a trip and a stamp will appear here the day you set off.
            </Text>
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

        <SectionTitle title="Appearance" />
        <Card>
          <ThemePicker />
        </Card>

        <SectionTitle title="Your details" />
        <Card>
          <Text style={styles.label}>Pick your avatar</Text>
          <View style={styles.chipRow}>
            {AVATARS.map((option) => (
              <Chip
                key={option}
                selected={option === avatar}
                onPress={() => setAvatar(option)}
                accessibilityLabel={`Avatar ${option}`}
              >
                <Text style={styles.chipEmoji}>{option}</Text>
              </Chip>
            ))}
          </View>

          <Text style={styles.label}>Your name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="What should we call you?"
            placeholderTextColor={colors.muted}
            maxLength={MAX_NAME_LENGTH}
            autoCapitalize="words"
            returnKeyType="done"
          />

          <Text style={styles.label}>Home currency</Text>
          <View style={styles.chipRow}>
            {CURRENCIES.map((option) => (
              <Chip
                key={option}
                selected={option === homeCurrency}
                onPress={() => setHomeCurrency(option)}
                accessibilityLabel={`Currency ${option}`}
              >
                <Text style={[styles.chipText, option === homeCurrency && styles.chipTextSelected]}>
                  {option}
                </Text>
              </Chip>
            ))}
          </View>
          <View style={styles.saveRow}>
            <PrimaryButton label="Save profile" onPress={handleSave} />
          </View>
        </Card>

        <SectionTitle title="Reminder alerts" />
        <Card>
          <Text style={styles.hint}>Send yourself a test to check that flight and train alerts will reach you.</Text>
          <PrimaryButton variant="secondary" icon="notifications" label="Send a test alert" onPress={handleTestAlert} />
        </Card>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>Log in and sign up are coming</Text>
          <Text style={styles.noteText}>
            For now your profile stays on this phone. Accounts arrive with community features, so
            you can sync trips and share itineraries.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = ({ colors, passport, shadow }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: ISLAND_CLEARANCE },
  title: { ...type.largeTitle, color: colors.ink },
  hero: { alignItems: 'center', marginTop: spacing.md },
  avatarCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 54 },
  heroName: { fontSize: 24, fontWeight: '800', color: colors.ink, letterSpacing: -0.4, marginTop: spacing.sm },
  heroSince: { fontSize: 14, color: colors.muted, marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 26, fontWeight: '800', color: colors.accent },
  statLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5, color: colors.muted, marginTop: 2 },
  statDivider: { width: 1, height: 32, backgroundColor: colors.line },
  paper: {
    backgroundColor: passport.ivory,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: passport.paperLine,
    padding: spacing.md,
    overflow: 'hidden',
    minHeight: 120,
    justifyContent: 'center',
  },
  paperEmpty: { fontSize: 14, color: passport.inkMuted, textAlign: 'center', lineHeight: 20 },
  stampGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  label: { fontSize: 14, fontWeight: '700', color: colors.ink, marginTop: spacing.md, marginBottom: spacing.sm },
  hint: { fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: spacing.md },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chipEmoji: { fontSize: 22 },
  chipText: { fontSize: 15, fontWeight: '700', color: colors.ink },
  chipTextSelected: { color: colors.accent },
  input: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  saveRow: { marginTop: spacing.lg },
  note: { marginTop: spacing.sm, backgroundColor: colors.soft, borderRadius: radius.lg, padding: spacing.md },
  noteTitle: { fontSize: 15, fontWeight: '800', color: colors.ink, marginBottom: spacing.xs },
  noteText: { fontSize: 14, color: colors.muted, lineHeight: 20 },
});
