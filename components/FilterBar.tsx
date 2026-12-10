import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { TaskFilter, TaskStats } from '../types';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

interface FilterOption {
  key: TaskFilter;
  label: string;
  count: number;
}

interface FilterBarProps {
  activeFilter: TaskFilter;
  stats: TaskStats;
  onFilterChange: (filter: TaskFilter) => void;
}

export function FilterBar({ activeFilter, stats, onFilterChange }: FilterBarProps) {
  const options: FilterOption[] = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'pending', label: 'Pending', count: stats.pending },
    { key: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {options.map((option) => {
        const isActive = activeFilter === option.key;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onFilterChange(option.key)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`${option.label}, ${option.count}`}
            accessibilityState={{ selected: isActive }}
          >
            <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
              {option.label}
            </Text>
            <View style={[styles.countBadge, isActive && styles.countBadgeActive]}>
              <Text style={[styles.countText, isActive && styles.countTextActive]}>
                {option.count}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipLabel: {
    ...typography.label,
    color: colors.text.secondary,
    fontSize: 13,
  },
  chipLabelActive: {
    color: colors.text.inverse,
  },
  countBadge: {
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  countText: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  countTextActive: {
    color: colors.text.inverse,
  },
});
