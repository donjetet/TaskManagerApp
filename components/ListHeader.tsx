import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Quote, TaskFilter, TaskStats } from '../types';
import { QuoteCard } from './QuoteCard';
import { FilterBar } from './FilterBar';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

interface ListHeaderProps {
  quote: Quote | null;
  quoteLoading: boolean;
  quoteError: string | null;
  onRefreshQuote: () => void;
  filter: TaskFilter;
  stats: TaskStats;
  visibleStats: TaskStats;
  onFilterChange: (filter: TaskFilter) => void;
}

function StatPill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.statPill}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export const ListHeader = memo(function ListHeader({
  quote,
  quoteLoading,
  quoteError,
  onRefreshQuote,
  filter,
  stats,
  visibleStats,
  onFilterChange,
}: ListHeaderProps) {
  return (
    <View style={styles.container}>
      <QuoteCard
        quote={quote}
        isLoading={quoteLoading}
        error={quoteError}
        onRefresh={onRefreshQuote}
      />
      <FilterBar activeFilter={filter} stats={stats} onFilterChange={onFilterChange} />
      {visibleStats.total > 0 && (
        <View style={styles.statsRow}>
          <StatPill label="Total" value={visibleStats.total} color={colors.text.secondary} />
          <StatPill label="Pending" value={visibleStats.pending} color={colors.status.pending} />
          <StatPill label="Done" value={visibleStats.completed} color={colors.status.completed} />
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statPill: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
});
