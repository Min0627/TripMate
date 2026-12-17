// A row of expense categories (Food, Transport, ...) to pick from. Used when adding or editing an expense.

import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import { ExpenseCategory } from '../types/trip';
import { EXPENSE_CATEGORIES } from '../utils/budget';
import Chip from './Chip';

interface CategoryChipsProps {
  selected: ExpenseCategory;
  onSelect: (category: ExpenseCategory) => void;
}

export default function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.row}>
      {EXPENSE_CATEGORIES.map((category) => (
        <Chip
          key={category.id}
          selected={category.id === selected}
          onPress={() => onSelect(category.id)}
          accessibilityLabel={`Category ${category.label}`}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
          <Text style={[styles.label, category.id === selected && styles.labelSelected]}>
            {category.label}
          </Text>
        </Chip>
      ))}
    </View>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emoji: {
    fontSize: 22,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
    marginTop: 2,
  },
  labelSelected: {
    color: colors.accent,
  },
});
