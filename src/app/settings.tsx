// Settings: how the app looks, your home currency, alerts and a few extras.
// Open it with the gear button on the "You" tab.

import { Alert, Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import ListRow from '../components/ListRow';
import PickerField from '../components/PickerField';
import SectionTitle from '../components/SectionTitle';
import ThemePicker from '../components/ThemePicker';
import { CURRENCY_OPTIONS } from '../constants/currencies';
import { spacing, Theme } from '../constants/theme';
import { useProfile } from '../context/ProfileContext';
import { useStyles } from '../context/ThemeContext';
import { sendTestAlert } from '../services/notifications';

export default function SettingsScreen() {
  const styles = useStyles(createStyles);
  const { profile, updateProfile } = useProfile();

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

  const shareApp = () => {
    Share.share({ message: 'I plan my trips with TripMate: itinerary, budget, reminders and ideas for where to go.' }).catch(() =>
      Alert.alert('Can’t share right now', 'Something went wrong opening the share menu. Please try again.'),
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SectionTitle title="Appearance" />
      <Card>
        <ThemePicker />
      </Card>

      <SectionTitle title="Money" />
      <Card>
        <Text style={styles.hint}>New trips start in this currency. You can still pick another for each trip.</Text>
        <PickerField
          value={profile.homeCurrency}
          options={CURRENCY_OPTIONS.map((option) => ({ id: option.code, label: option.label }))}
          onChange={(code) => updateProfile({ name: profile.name, avatar: profile.avatar, homeCurrency: code })}
          placeholder="Choose a currency"
          title="Your home currency"
          searchPlaceholder="Search country or code"
          accessibilityLabel="Home currency"
        />
      </Card>

      <SectionTitle title="Alerts" />
      <ListRow
        icon="notifications"
        title="Send a test alert"
        subtitle="Check that reminders will reach you"
        onPress={handleTestAlert}
      />

      <SectionTitle title="Share" />
      <ListRow icon="heart" title="Tell a friend about TripMate" subtitle="Share the app" onPress={shareApp} />

      <View style={styles.about}>
        <Text style={styles.aboutTitle}>TripMate</Text>
        <Text style={styles.aboutText}>
          Your trips, plans and budgets are saved on this phone. Accounts and cloud sync are coming later.
        </Text>
      </View>
    </ScrollView>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  hint: { fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: spacing.md },
  about: { alignItems: 'center', marginTop: spacing.xl, gap: 4 },
  aboutTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  aboutText: { fontSize: 13, color: colors.muted, textAlign: 'center', lineHeight: 19 },
});
