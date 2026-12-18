// A section heading, with an optional small action on the right ("See all").

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { spacing, Theme, type } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

interface SectionTitleProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function SectionTitle({ title, actionLabel, onAction }: SectionTitleProps) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.row}>
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      {actionLabel && onAction && (
        <Pressable onPress={onAction} accessibilityRole="button" accessibilityLabel={actionLabel} hitSlop={10}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm + 2,
  },
  title: {
    ...type.title,
    fontSize: 20,
    color: colors.ink,
  },
  action: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },
});
