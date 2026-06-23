import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../constants/theme';

type EmptyStateVariant = 'no-tasks' | 'no-results' | 'no-filtered';

interface EmptyStateProps {
  variant?: EmptyStateVariant;
}

const CONFIG: Record<EmptyStateVariant, { icon: keyof typeof Ionicons.glyphMap; title: string; subtitle: string }> = {
  'no-tasks': {
    icon: 'clipboard-outline',
    title: 'No tasks yet',
    subtitle: 'Tap the + button to create your first task',
  },
  'no-results': {
    icon: 'search-outline',
    title: 'No results found',
    subtitle: 'Try a different search term',
  },
  'no-filtered': {
    icon: 'filter-outline',
    title: 'No tasks here',
    subtitle: 'There are no tasks matching this filter',
  },
};

export function EmptyState({ variant = 'no-tasks' }: EmptyStateProps) {
  const { icon, title, subtitle } = CONFIG[variant];

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={48} color={colors.text.muted} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  iconWrap: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
