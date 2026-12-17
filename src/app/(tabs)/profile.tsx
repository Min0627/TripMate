// The Profile screen: pick an avatar, set your name and home currency.
// Everything is saved on this phone. Real log in and sign up come later,
// together with the community features.

import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { ZoomIn } from 'react-native-reanimated';
import Backdrop from '../../components/Backdrop';
import Chip from '../../components/Chip';
import PrimaryButton from '../../components/PrimaryButton';
import ThemePicker from '../../components/ThemePicker';
import { CURRENCIES } from '../../constants/currencies';
import { ISLAND_CLEARANCE, radius, spacing, Theme } from '../../constants/theme';
import { useProfile } from '../../context/ProfileContext';
import { sendTestAlert } from '../../services/notifications';
import { useStyles, useTheme } from '../../context/ThemeContext';

const AVATARS = ['😎', '🧑‍🚀', '🦊', '🐼', '🐙', '🌴', '🦋', '🍜', '🎒', '🌈', '🐳', '🦄'];
const MAX_NAME_LENGTH = 30;

export default function ProfileScreen() {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const { profile, updateProfile } = useProfile();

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
    // Profile is a tab now, so there is no "back". Jump to the Home tab to see the new greeting.
    router.navigate('/');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Backdrop />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <Text style={styles.title}>Profile</Text>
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
        <Text style={styles.hint}>We’ll use this later to show trip costs in your own money.</Text>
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

        <Text style={styles.label}>Theme</Text>
        <Text style={styles.hint}>Changes the colors of the whole app, straight away.</Text>
        <ThemePicker />

        <Text style={styles.label}>Reminder alerts</Text>
        <Text style={styles.hint}>Send yourself a test to check that flight and train alerts will reach you.</Text>
        <PrimaryButton variant="secondary" label="Send a test alert" onPress={handleTestAlert} />

        <View style={styles.actions}>
          <PrimaryButton label="Save profile" onPress={handleSave} />
        </View>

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

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: {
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
  hero: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  avatarCircle: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: colors.lilac,
    borderWidth: 4,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 58,
  },
  heroName: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.5,
    marginTop: spacing.sm,
  },
  heroSince: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  hint: {
    fontSize: 13,
    color: colors.muted,
    marginTop: -spacing.xs,
    marginBottom: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chipEmoji: {
    fontSize: 24,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  chipTextSelected: {
    color: colors.accent,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
  },
  actions: {
    marginTop: spacing.xl,
  },
  note: {
    marginTop: spacing.lg,
    backgroundColor: colors.soft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  noteText: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 20,
  },
});
