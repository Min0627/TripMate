// A round "+" button that floats in the bottom corner of a screen.

import { StyleSheet } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon from './Icon';

interface FabProps {
  label: string; // read out by screen readers, e.g. "Add plan"
  onPress: () => void;
}

export default function Fab({ label, onPress }: FabProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  return (
    <Animated.View entering={ZoomIn.delay(300).springify().damping(12)} style={styles.wrap} pointerEvents="box-none">
      <BouncyPressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.button}>
        <Icon name="add" size={30} color={colors.onDusk} />
      </BouncyPressable>
    </Animated.View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: 20,
    bottom: 24,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.dusk,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
  },
});
