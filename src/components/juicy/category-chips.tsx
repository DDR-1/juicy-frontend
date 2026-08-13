import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { CATEGORY_ICONS } from '@/constants/category-icons';
import { JuicyColors, JuicyFonts, JuicyRadii } from '@/constants/juicy-theme';
import type { Category, CategoryId } from '@/data/catalog';

interface CategoryChipsProps {
  categories: Category[];
  active: CategoryId;
  onSelect: (id: CategoryId) => void;
}

export function CategoryChips({ categories, active, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}>
      {categories.map((c) => {
        const Icon = CATEGORY_ICONS[c.id];
        const isActive = active === c.id;
        return (
          <Pressable
            key={c.id}
            onPress={() => onSelect(c.id)}
            style={({ pressed }) => [
              styles.chip,
              isActive && styles.chipActive,
              pressed && styles.pressed,
            ]}>
            <Icon size={15} color={isActive ? JuicyColors.white : JuicyColors.ink} />
            <Text style={[styles.label, isActive && styles.labelActive]}>{c.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingBottom: 4,
    marginBottom: 14,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: JuicyRadii.pill,
    borderWidth: 1,
    borderColor: JuicyColors.line,
    backgroundColor: JuicyColors.surface,
  },
  chipActive: {
    backgroundColor: JuicyColors.primary,
    borderColor: JuicyColors.primary,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  label: {
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 12.5,
    color: JuicyColors.ink,
  },
  labelActive: {
    color: JuicyColors.white,
    fontFamily: JuicyFonts.bodySemiBold,
  },
});
