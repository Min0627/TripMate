// A small hand-drawn skyline that sits in the top-right of the boarding pass.
// Right now only Tokyo has one. For any other destination this shows nothing,
// so each new city we add later is just one more drawing like this.
//
// Everything is built from plain Views (rectangles and triangles), so it needs
// no images and no extra packages, and it works offline.

import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

interface CityBackdropProps {
  destination: string;
}

export default function CityBackdrop({ destination }: CityBackdropProps) {
  if (destination.toLowerCase().includes('tokyo')) {
    return <TokyoSkyline />;
  }
  return null;
}

// ---------- Tokyo ----------

// The skyline colors come from the theme: duskLight (mountain, lighter than the card so it feels
// far away), snow, duskDark (buildings, darker so they feel close) and tower.
const SKYLINE_WIDTH = 192;
const SKYLINE_HEIGHT = 110;

interface Building {
  left: number;
  width: number;
  height: number;
}

// Short buildings on the left (so they stay clear of the destination text),
// taller ones toward the right.
const BUILDINGS: Building[] = [
  { left: 0, width: 14, height: 24 },
  { left: 16, width: 18, height: 36 },
  { left: 36, width: 12, height: 28 },
  { left: 50, width: 20, height: 40 },
  { left: 72, width: 14, height: 32 },
  { left: 130, width: 16, height: 42 },
  { left: 148, width: 22, height: 58 },
  { left: 172, width: 16, height: 34 },
];

// Tokyo Tower: two leaning legs that meet at the top, plus two platforms and an antenna.
const TOWER_HEIGHT = 92;
const TOWER_HALF_BASE = 16;
const TOWER_AXIS = 108; // the horizontal center line of the tower
const LEG_ANGLE = (Math.atan(TOWER_HALF_BASE / TOWER_HEIGHT) * 180) / Math.PI;
const LEG_LENGTH = Math.hypot(TOWER_HEIGHT, TOWER_HALF_BASE);
const LEG_WIDTH = 3;

function platformWidth(height: number): number {
  // The tower is narrower higher up, so higher platforms are narrower too.
  return 2 * TOWER_HALF_BASE * (1 - height / TOWER_HEIGHT) + 6;
}

// Little lit windows. Which ones glow follows a fixed pattern, so it looks the same every time.
function Windows({ width, height }: { width: number; height: number }) {
  const styles = useStyles(createStyles);
  const columns = Math.floor((width - 4) / 6);
  const rows = Math.floor((height - 6) / 9);
  const lit = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      if ((row + column * 2 + width) % 3 === 0) {
        lit.push(
          <View
            key={`${row}-${column}`}
            style={[styles.window, { left: 4 + column * 6, top: 6 + row * 9 }]}
          />,
        );
      }
    }
  }
  return <>{lit}</>;
}

function TokyoSkyline() {
  const styles = useStyles(createStyles);
  return (
    // Fades in a moment after the card lands. "pointerEvents none" = never blocks taps.
    <Animated.View
      entering={FadeIn.delay(450).duration(800)}
      style={styles.skyline}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {/* Mount Fuji: a big triangle with a smaller white triangle as the snowy top. */}
      <View style={[styles.triangle, styles.fuji]} />
      <View style={[styles.triangle, styles.snow]} />

      {BUILDINGS.map((building) => (
        <View
          key={building.left}
          style={[
            styles.building,
            { left: building.left, width: building.width, height: building.height },
          ]}
        >
          <Windows width={building.width} height={building.height} />
        </View>
      ))}

      {/* Tokyo Tower */}
      <View style={[styles.leg, { left: TOWER_AXIS - TOWER_HALF_BASE / 2 - LEG_WIDTH / 2, transform: [{ rotate: `${LEG_ANGLE}deg` }] }]} />
      <View style={[styles.leg, { left: TOWER_AXIS + TOWER_HALF_BASE / 2 - LEG_WIDTH / 2, transform: [{ rotate: `${-LEG_ANGLE}deg` }] }]} />
      {[38, 62].map((height) => (
        <View
          key={height}
          style={[
            styles.platform,
            { bottom: height, width: platformWidth(height), left: TOWER_AXIS - platformWidth(height) / 2 },
          ]}
        />
      ))}
      <View style={styles.antenna} />
    </Animated.View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  skyline: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: SKYLINE_WIDTH,
    height: SKYLINE_HEIGHT,
  },
  // A triangle made from borders: a box with no size, whose bottom border is colored
  // and whose left and right borders are see-through.
  triangle: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  fuji: {
    left: 18,
    bottom: 0,
    borderLeftWidth: 80,
    borderRightWidth: 80,
    borderBottomWidth: 70,
    borderBottomColor: colors.duskLight,
  },
  snow: {
    left: 18 + 80 - 27,
    bottom: 70 - 24,
    borderLeftWidth: 27,
    borderRightWidth: 27,
    borderBottomWidth: 24,
    borderBottomColor: colors.snow,
  },
  building: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: colors.duskDark,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  window: {
    position: 'absolute',
    width: 3,
    height: 4,
    backgroundColor: colors.sun,
    opacity: 0.8,
  },
  leg: {
    position: 'absolute',
    bottom: TOWER_HEIGHT / 2 - LEG_LENGTH / 2,
    width: LEG_WIDTH,
    height: LEG_LENGTH,
    backgroundColor: colors.tower,
  },
  platform: {
    position: 'absolute',
    height: 4,
    borderRadius: 1,
    backgroundColor: colors.tower,
  },
  antenna: {
    position: 'absolute',
    left: TOWER_AXIS - 1,
    bottom: TOWER_HEIGHT,
    width: 2,
    height: 14,
    backgroundColor: colors.tower,
  },
});
