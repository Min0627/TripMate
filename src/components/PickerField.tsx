// A dropdown: looks like an input box, and opens a searchable list from the bottom of the screen.
// Used for destinations ("Tokyo, Japan") and currencies ("Malaysia (MYR)").

import { ReactNode, useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing, Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import BouncyPressable from './BouncyPressable';
import Icon from './Icon';

export interface PickerOption {
  id: string; // what gets saved
  label: string; // the main text, e.g. "Tokyo, Japan"
  detail?: string; // small text under it
  emoji?: string;
  keywords?: string; // extra words the search also looks at, e.g. the continent
}

interface PickerFieldProps {
  value: string; // the id of the chosen option (or custom text when allowCustom)
  valueLabel?: string; // what to show in the box. Defaults to the option's label, or the value itself
  options: PickerOption[];
  onChange: (id: string, option?: PickerOption) => void;
  placeholder: string;
  title: string; // heading of the list, e.g. "Choose a currency"
  searchPlaceholder?: string;
  allowCustom?: boolean; // let people use text that is not in the list
  hasError?: boolean;
  accessibilityLabel: string;
  leading?: ReactNode;
  // Show your own button instead of the input-like box. It gets a function that opens the list.
  renderTrigger?: (open: () => void) => ReactNode;
}

export default function PickerField({
  value,
  valueLabel,
  options,
  onChange,
  placeholder,
  title,
  searchPlaceholder = 'Search',
  allowCustom = false,
  hasError = false,
  accessibilityLabel,
  leading,
  renderTrigger,
}: PickerFieldProps) {
  const styles = useStyles(createStyles);
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const chosen = options.find((option) => option.id === value);
  const shown = valueLabel ?? chosen?.label ?? value;

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter((word) => word !== '');
    if (words.length === 0) return options;
    return options.filter((option) => {
      const text = `${option.label} ${option.detail ?? ''} ${option.keywords ?? ''}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [options, query]);

  const close = () => {
    setOpen(false);
    setQuery('');
  };
  const choose = (id: string, option?: PickerOption) => {
    onChange(id, option);
    close();
  };

  const custom = query.trim();
  const showCustom = allowCustom && custom !== '' && !options.some((option) => option.label.toLowerCase() === custom.toLowerCase());

  return (
    <>
      {renderTrigger ? (
        renderTrigger(() => setOpen(true))
      ) : (
        <Pressable
          onPress={() => setOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${accessibilityLabel}: ${shown === '' ? 'not chosen' : shown}`}
          style={[styles.field, hasError && styles.fieldError]}
        >
          {leading}
          <Text style={[styles.fieldText, shown === '' && styles.placeholder]} numberOfLines={1}>
            {shown === '' ? placeholder : shown}
          </Text>
          <Icon name="chevron-down" size={20} color={colors.muted} />
        </Pressable>
      )}

      <Modal visible={open} animationType="slide" transparent onRequestClose={close}>
        <KeyboardAvoidingView style={styles.backdrop} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable style={styles.dismiss} onPress={close} accessibilityLabel="Close list" />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
            <View style={styles.handle} />
            <View style={styles.headerRow}>
              <Text style={styles.title}>{title}</Text>
              <Pressable onPress={close} hitSlop={10} accessibilityRole="button" accessibilityLabel="Close">
                <Icon name="close" size={24} color={colors.muted} />
              </Pressable>
            </View>
            <View style={styles.searchBox}>
              <Icon name="search" size={18} color={colors.muted} />
              <TextInput
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
                placeholder={searchPlaceholder}
                placeholderTextColor={colors.muted}
                autoCorrect={false}
                autoCapitalize="none"
                accessibilityLabel="Search the list"
              />
            </View>
            <FlatList
              data={results}
              keyExtractor={(option) => option.id}
              keyboardShouldPersistTaps="handled"
              style={styles.list}
              ListHeaderComponent={
                showCustom ? (
                  <BouncyPressable
                    onPress={() => choose(custom)}
                    accessibilityRole="button"
                    accessibilityLabel={`Use ${custom}`}
                    style={styles.option}
                  >
                    <Icon name="add-circle" size={24} color={colors.accent} />
                    <Text style={styles.optionLabel}>Use “{custom}”</Text>
                  </BouncyPressable>
                ) : undefined
              }
              ListEmptyComponent={showCustom ? undefined : <Text style={styles.empty}>Nothing found. Try another word.</Text>}
              renderItem={({ item }) => {
                const selected = item.id === value;
                return (
                  <Pressable
                    onPress={() => choose(item.id, item)}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    aria-selected={selected}
                    style={[styles.option, selected && styles.optionSelected]}
                  >
                    {item.emoji !== undefined && <Text style={styles.optionEmoji}>{item.emoji}</Text>}
                    <View style={styles.optionText}>
                      <Text style={styles.optionLabel} numberOfLines={1}>{item.label}</Text>
                      {item.detail !== undefined && <Text style={styles.optionDetail} numberOfLines={1}>{item.detail}</Text>}
                    </View>
                    {selected && <Icon name="checkmark" size={20} color={colors.accent} />}
                  </Pressable>
                );
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const createStyles = ({ colors }: Theme) => StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  fieldError: { borderColor: colors.berry },
  fieldText: { flex: 1, fontSize: 16, color: colors.ink },
  placeholder: { color: colors.muted },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.45)' },
  dismiss: { flex: 1 },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.md,
    height: '78%',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.line,
    marginTop: spacing.sm,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: spacing.md },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink, letterSpacing: -0.3 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
  },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16, color: colors.ink },
  list: { marginTop: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
    paddingVertical: 12,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
  optionSelected: { backgroundColor: colors.lilac },
  optionEmoji: { fontSize: 24 },
  optionText: { flex: 1 },
  optionLabel: { fontSize: 16, fontWeight: '600', color: colors.ink },
  optionDetail: { fontSize: 13, color: colors.muted, marginTop: 1 },
  empty: { textAlign: 'center', color: colors.muted, fontSize: 15, marginTop: spacing.lg },
});
