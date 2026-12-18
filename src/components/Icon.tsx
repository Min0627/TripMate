// One icon from the Ionicons set (it ships with Expo, so there is nothing extra to set up).
// Browse the names at https://icons.expo.fyi (pick "Ionicons").

import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { useTheme } from '../context/ThemeContext';

export type IconName = ComponentProps<typeof Ionicons>['name'];

interface IconProps {
  name: IconName;
  size?: number;
  color?: string; // defaults to the main text color of the current theme
}

export default function Icon({ name, size = 22, color }: IconProps) {
  const { colors } = useTheme();
  return <Ionicons name={name} size={size} color={color ?? colors.ink} />;
}
