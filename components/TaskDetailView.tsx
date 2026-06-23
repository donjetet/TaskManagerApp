import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Task } from '../types';
import { Badge } from './ui/Badge';
import { MetaRow } from './MetaRow';
import { formatDateTime } from '../utils/date';
import { colors, spacing, typography, borderRadius, shadows } from '../constants/theme';

interface TaskDetailViewProps {
  task: Task;
}

export function TaskDetailView({ task }: TaskDetailViewProps) {
  return (
    <>
      <View style={styles.infoCard}>
        <View style={styles.infoHeader}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <Badge status={task.status} />
        </View>
        {task.description !== '' ? (
          <Text style={styles.taskDescription}>{task.description}</Text>
        ) : (
          <Text style={styles.noDescription}>No description provided.</Text>
        )}
      </View>

      <View style={styles.metaCard}>
        <MetaRow
          icon="calendar-outline"
          label="Created"
          value={formatDateTime(task.createdAt)}
        />
        {task.completedAt && (
          <MetaRow
            icon="checkmark-circle-outline"
            label="Completed"
            value={formatDateTime(task.completedAt)}
            valueColor={colors.status.completed}
          />
        )}
        <MetaRow
          icon="flag-outline"
          label="Status"
          value={task.status === 'completed' ? 'Completed' : 'Pending'}
          valueColor={
            task.status === 'completed' ? colors.status.completed : colors.status.pending
          }
          isLast
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  infoHeader: {
    gap: spacing.sm,
  },
  taskTitle: {
    ...typography.h2,
    color: colors.text.primary,
  },
  taskDescription: {
    ...typography.body,
    color: colors.text.secondary,
    lineHeight: 26,
  },
  noDescription: {
    ...typography.bodySmall,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
  metaCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
});
