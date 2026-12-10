import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Quote } from '../types';
import { colors, spacing, borderRadius, typography, shadows } from '../constants/theme';

interface QuoteCardProps {
  quote: Quote | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export function QuoteCard({ quote, isLoading, error, onRefresh }: QuoteCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.labelRow}>
          <Ionicons name="sparkles" size={14} color={colors.primary} />
          <Text style={styles.label}>Daily Inspiration</Text>
        </View>
        <TouchableOpacity
          onPress={onRefresh}
          disabled={isLoading}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel="Load another quote"
          accessibilityState={{ disabled: isLoading, busy: isLoading }}
        >
          <Ionicons
            name="refresh"
            size={16}
            color={isLoading ? colors.text.muted : colors.primary}
          />
        </TouchableOpacity>
      </View>

      {isLoading && (
        <ActivityIndicator size="small" color={colors.primary} style={styles.loader} />
      )}

      {!isLoading && error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {!isLoading && quote && (
        <>
          <Text style={styles.quote}>"{quote.quote}"</Text>
          <Text style={styles.author}>— {quote.author}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  loader: {
    paddingVertical: spacing.md,
  },
  quote: {
    ...typography.bodySmall,
    color: colors.text.primary,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  author: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  error: {
    ...typography.caption,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
});
