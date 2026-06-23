import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskStatus } from '../../types';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface BadgeProps {
  status: TaskStatus;
}

const CONFIG: Record<TaskStatus, { label: string; color: string; bg: string; border: string }> = {
  pending: {
    label: 'Pending',
    color: colors.status.pending,
    bg: colors.status.pendingBg,
    border: colors.status.pendingBorder,
  },
  completed: {
    label: 'Completed',
    color: colors.status.completed,
    bg: colors.status.completedBg,
    border: colors.status.completedBorder,
  },
};

export function Badge({ status }: BadgeProps) {
  const { label, color, bg, border } = CONFIG[status];

  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: border }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs - 1,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
  },
});
