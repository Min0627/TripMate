// The ONLY file that talks to the phone's notification system (expo-notifications).
// Everything else in the app calls the small functions here. That way:
//  - if notifications ever fail, the app keeps working (every function catches its own errors),
//  - in a web browser (handy for previewing) nothing happens, because browsers can't do this,
//  - and if we change the notification library later, we only edit this file.

import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

const CHANNEL_ID = 'reminders';

// "unsupported" = a web browser. "denied" = the user said no (or turned it off in Settings).
export type PermissionResult = 'granted' | 'denied' | 'unsupported';

const isSupported = Platform.OS === 'ios' || Platform.OS === 'android';

// Call once when the app starts. Tells the phone to show alerts even while TripMate is open.
export function setUpNotifications(): void {
  if (!isSupported) return;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    if (Platform.OS === 'android') {
      // Android groups notifications into "channels" the user can tune in Settings.
      Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Trip reminders',
        importance: AndroidImportance.HIGH,
      }).catch((error) => console.warn('Could not create notification channel:', error));
    }
  } catch (error) {
    console.warn('Could not set up notifications:', error);
  }
}

// Asks the user for permission if we haven't asked yet. Safe to call every time.
export async function ensurePermission(): Promise<PermissionResult> {
  if (!isSupported) return 'unsupported';
  try {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return 'granted';
    // "canAskAgain" is false once the user has refused: the phone won't show the pop-up again.
    if (!current.canAskAgain) return 'denied';
    const asked = await Notifications.requestPermissionsAsync();
    return asked.granted ? 'granted' : 'denied';
  } catch (error) {
    console.warn('Could not check notification permission:', error);
    return 'denied';
  }
}

// Schedules ONE alert at a future time. Returns its id (so we can cancel it later),
// or null if it couldn't be scheduled (no permission, time already passed, web browser...).
export async function scheduleAlert(
  title: string,
  body: string,
  when: Date,
  data: Record<string, string> = {},
): Promise<string | null> {
  if (!isSupported) return null;
  if (when.getTime() <= Date.now() + 1000) return null; // in the past: nothing to schedule
  try {
    if ((await ensurePermission()) !== 'granted') return null;
    return await Notifications.scheduleNotificationAsync({
      content: { title, body, data },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: when,
        channelId: CHANNEL_ID,
      },
    });
  } catch (error) {
    console.warn('Could not schedule alert:', error);
    return null;
  }
}

// Cancels a scheduled alert. Does nothing if the id is missing or already gone.
export async function cancelAlert(id: string | null): Promise<void> {
  if (!isSupported || id === null) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch (error) {
    console.warn('Could not cancel alert:', error);
  }
}

// Sends a test alert 5 seconds from now, so you can check that alerts work on your phone.
export async function sendTestAlert(): Promise<'scheduled' | PermissionResult> {
  if (!isSupported) return 'unsupported';
  const permission = await ensurePermission();
  if (permission !== 'granted') return permission;
  const id = await scheduleAlert('🔔 TripMate test', 'Great, trip alerts work on this phone.', new Date(Date.now() + 5000));
  return id === null ? 'denied' : 'scheduled';
}

// ---------- Opening a trip when you tap its alert ----------

export interface TappedAlert {
  tripId: string;
  key: string; // changes for every tap, so tapping the same trip's alert twice still counts
}

function useTappedAlertNative(): TappedAlert | null {
  const response = Notifications.useLastNotificationResponse();
  const tripId = response?.notification.request.content.data?.tripId;
  const isDefaultTap = response?.actionIdentifier === Notifications.DEFAULT_ACTION_IDENTIFIER;
  if (!response || !isDefaultTap || typeof tripId !== 'string') return null;
  return { tripId, key: String(response.notification.date) };
}

// In a web browser there are no alerts to tap, so this version always returns null.
export const useTappedAlert: () => TappedAlert | null = isSupported ? useTappedAlertNative : () => null;
