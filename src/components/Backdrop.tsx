// Soft colored blobs behind the dashboard. Pure decoration:
// "pointerEvents none" means they never block taps.

import { StyleSheet, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

interface BackdropProps {
  // Pushes the blobs down. Screens with a header bar use this so the blobs aren't cut off by it.
  offsetTop?: number;
}

export default function Backdrop({ offsetTop = 0 }: BackdropProps) {
  const styles = useStyles(createStyles);
  return (
    <View style={[StyleSheet.absoluteFill, { top: offsetTop }]} pointerEvents="none">
      <View style={[styles.blob, styles.peach]} />
      <View style={[styles.blob, styles.lilac]} />
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  peach: {
    width: 240,
    height: 240,
    top: -90,
    left: -80,
    backgroundColor: colors.peach,
    opacity: 0.45,
  },
  lilac: {
    width: 200,
    height: 200,
    top: -40,
    right: -70,
    backgroundColor: colors.lilac,
    opacity: 0.6,
  },
});
