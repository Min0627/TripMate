// Shares the user's profile with every screen, and saves changes automatically.
// Screens call useProfile() instead of talking to storage directly.

import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { loadProfile, saveProfile } from '../storage/profileStorage';
import { createDefaultProfile, Profile, ProfileInput } from '../types/profile';

interface ProfileContextValue {
  profile: Profile;
  isLoading: boolean;
  updateProfile: (input: ProfileInput) => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(createDefaultProfile);
  const [isLoading, setIsLoading] = useState(true);

  // Saving stays OFF until a successful load. Otherwise the starting
  // default profile would overwrite the one already saved on the phone.
  const canSave = useRef(false);

  // 1. Load the saved profile once, when the app starts.
  useEffect(() => {
    loadProfile().then((saved) => {
      if (saved === null) {
        Alert.alert(
          'Could not load your profile',
          'Close and reopen TripMate to try again. New changes won’t be saved until then.',
        );
      } else {
        setProfile(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  // 2. Save automatically whenever the profile changes.
  useEffect(() => {
    if (canSave.current) {
      saveProfile(profile);
    }
  }, [profile]);

  const updateProfile = (input: ProfileInput) => {
    setProfile((current) => ({ ...current, ...input }));
  };

  return (
    <ProfileContext.Provider value={{ profile, isLoading, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

// The hook screens use: const { profile, updateProfile } = useProfile();
export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used inside <ProfileProvider>.');
  }
  return context;
}
