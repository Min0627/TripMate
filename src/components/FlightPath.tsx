// The dotted "tear line" of the boarding pass, bent into a gentle flight arc,
// with a little plane that flies along it from right to left, over and over.
//
// How it works: the arc is a "quadratic Bezier curve", which is just a smooth bend
// defined by a start point, an end point and one "pull" point in the middle.
// We place each dot on the curve, and move the plane along the same curve over time.

import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

const DOT_COUNT = 20;
const DOT_SIZE = 5;
const PATH_HEIGHT = 48; // height of the area the arc lives in
const SIDE_PADDING = 18; // empty space left and right of the arc
const BASE_Y = 40; // how far down the two ends of the arc sit
const ARC_LIFT = 36; // how hard the middle is pulled up (the visible arch is half of this)
const PLANE_SIZE = 22;
const FLIGHT_MS = 5000; // one flight, right to left
const PAUSE_MS = 1500; // rest before the next flight

interface PathPoint {
  x: number;
  y: number;
  angle: number; // direction of travel in degrees
}

// Where is the curve at moment t? (t = 0 is the right end, t = 1 is the left end.)
// 'worklet' lets Reanimated run this on the UI thread while animating.
function pointAt(t: number, width: number): PathPoint {
  'worklet';
  const startX = width - SIDE_PADDING;
  const endX = SIDE_PADDING;
  const pullX = width / 2;
  const pullY = BASE_Y - ARC_LIFT;
  const u = 1 - t;

  const x = u * u * startX + 2 * u * t * pullX + t * t * endX;
  const y = u * u * BASE_Y + 2 * u * t * pullY + t * t * BASE_Y;

  // The slope of the curve at this point tells us which way the plane should point.
  const dx = 2 * u * (pullX - startX) + 2 * t * (endX - pullX);
  const dy = 2 * u * (pullY - BASE_Y) + 2 * t * (BASE_Y - pullY);

  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

export default function FlightPath() {
  const styles = useStyles(createStyles);
  const [width, setWidth] = useState(0); // used to place the dots
  const widthValue = useSharedValue(0); // the same width, readable by the animation
  const progress = useSharedValue(0); // 0 = plane at the right end, 1 = at the left end
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      // Accessibility: no movement. Park the plane in the middle of the arc.
      progress.set(0.5);
      return;
    }
    progress.set(
      withRepeat(
        withSequence(
          withTiming(1, { duration: FLIGHT_MS, easing: Easing.inOut(Easing.quad) }),
          withDelay(PAUSE_MS, withTiming(0, { duration: 0 })), // hidden while it jumps back
        ),
        -1, // forever
      ),
    );
  }, [progress, reduceMotion]);

  const planeStyle = useAnimatedStyle(() => {
    const w = widthValue.get();
    const p = pointAt(progress.get(), w);
    return {
      // Fade in after takeoff and out before landing. Hidden until we know the width.
      opacity: w === 0 ? 0 : interpolate(progress.get(), [0, 0.06, 0.94, 1], [0, 1, 1, 0]),
      transform: [
        { translateX: p.x - PLANE_SIZE / 2 },
        { translateY: p.y - PLANE_SIZE / 2 - 2 },
        // The plane emoji points up-right. We mirror it (scaleX -1) so it points up-left,
        // then turn it to follow the curve. 135 is the angle that lines the nose up with it.
        { rotate: `${p.angle + 135}deg` },
        { scaleX: -1 },
      ],
    };
  });

  return (
    <View
      style={styles.path}
      onLayout={(event) => {
        const measured = event.nativeEvent.layout.width;
        setWidth(measured);
        widthValue.set(measured);
      }}
      // Decorative only: screen readers should skip it.
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {width > 0 &&
        Array.from({ length: DOT_COUNT }, (_, i) => {
          const p = pointAt(i / (DOT_COUNT - 1), width);
          return (
            <View
              key={i}
              style={[styles.dot, { left: p.x - DOT_SIZE / 2, top: p.y - DOT_SIZE / 2 }]}
            />
          );
        })}
      <Animated.Text style={[styles.plane, planeStyle]}>✈️</Animated.Text>
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  path: {
    height: PATH_HEIGHT,
  },
  dot: {
    position: 'absolute',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: colors.onDusk,
    opacity: 0.45,
  },
  plane: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: PLANE_SIZE,
    height: PLANE_SIZE,
    fontSize: 18,
    lineHeight: PLANE_SIZE,
    textAlign: 'center',
  },
});
