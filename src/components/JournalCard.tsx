// A small card on the trip page: "Journal · 3 memories". The parent makes it tappable.

import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { JournalEntry } from '../types/journal';

export default function JournalCard({ entries }: { entries: JournalEntry[] }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>📖 Journal</Text>
      <Text style={styles.status}>
        {entries.length === 0 ? 'Write your first memory' : entries.length === 1 ? '1 memory' : `${entries.length} memories`}
      </Text>
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing.md,
  },
  title: { fontSize: 17, fontWeight: '800', color: colors.ink },
  status: { fontSize: 14, fontWeight: '700', color: colors.accent },
});
