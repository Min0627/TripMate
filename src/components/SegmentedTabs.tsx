// A row of 2-4 tabs inside one pill, with a white marker that slides to the chosen tab.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

interface SegmentedTabsProps<T extends string> {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}

const PADDING = 4;

export default function SegmentedTabs<T extends string>({ tabs, value, onChange }: SegmentedTabsProps<T>) {
  const styles = useStyles(createStyles);
  const [width, setWidth] = useState(0);
  const x = useSharedValue(0);
  const segment = Math.max(0, (width - PADDING * 2) / tabs.length);
  const index = Math.max(0, tabs.findIndex((tab) => tab.id === value));

  useEffect(() => {
    x.set(withSpring(index * segment, { damping: 20, stiffness: 240 }));
  }, [index, segment, x]);

  const markerStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));

  return (
    <View style={styles.track} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {width > 0 && <Animated.View style={[styles.marker, { width: segment }, markerStyle]} />}
      {tabs.map((tab) => (
        <Pressable
          key={tab.id}
          onPress={() => onChange(tab.id)}
          style={styles.tab}
          accessibilityRole="tab"
          accessibilityLabel={tab.label}
          aria-selected={tab.id === value}
        >
          <Text style={[styles.label, tab.id === value && styles.labelActive]}>{tab.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: colors.line,
    borderRadius: 14,
    padding: PADDING,
  },
  marker: {
    position: 'absolute',
    top: PADDING,
    bottom: PADDING,
    left: PADDING,
    backgroundColor: colors.surface,
    borderRadius: 11,
    ...shadow,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.muted,
  },
  labelActive: {
    color: colors.ink,
  },
});
