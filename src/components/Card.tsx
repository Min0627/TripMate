// A clean white rounded box with a hairline outline and a soft shadow. Other components put their content inside it.

import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

interface CardProps {
  title?: string;
  children: ReactNode;
}

export default function Card({ title, children }: CardProps) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      {title !== undefined && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
}

const createStyles = ({ colors, shadow }: Theme) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: spacing.sm,
  },
});
