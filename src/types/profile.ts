// The "shape" of the user's profile. For now it lives only on this phone.

export interface Profile {
  name: string; // display name, can be empty
  avatar: string; // an emoji, e.g. "🦊"
  homeCurrency: string; // ISO code, e.g. "MYR"
  createdAt: string; // when the profile was first created ("Traveler since")
}

// What the profile screen lets the user change.
export type ProfileInput = Omit<Profile, 'createdAt'>;

export function createDefaultProfile(): Profile {
  return {
    name: '',
    avatar: '😎',
    homeCurrency: 'MYR',
    createdAt: new Date().toISOString(),
  };
}
