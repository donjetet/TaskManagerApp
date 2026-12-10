import React, { memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  AccessibilityActionEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../types';
import { Badge } from './ui/Badge';
import { colors, spacing, borderRadius, typography, shadows } from '../constants/theme';
import { timeAgo } from '../utils/date';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = memo(function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const router = useRouter();

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(task.id) },
      ],
    );
  };

  const handlePress = () => {
    router.push(`/task/${task.id}`);
  };

  const isCompleted = task.status === 'completed';

  // VoiceOver reads the whole card as one element, so the buttons inside it
  // can't be focused on their own. These actions offer the same choices on
  // the card itself.
  const accessibilityActions = [
    { name: 'activate', label: 'Open details' },
    { name: 'toggle', label: isCompleted ? 'Mark as pending' : 'Mark as completed' },
    { name: 'delete', label: 'Delete' },
  ];

  const onAccessibilityAction = (event: AccessibilityActionEvent) => {
    switch (event.nativeEvent.actionName) {
      case 'activate':
        handlePress();
        break;
      case 'toggle':
        onToggle(task.id);
        break;
      case 'delete':
        handleDelete();
        break;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, task.status === 'completed' && styles.cardCompleted]}
      onPress={handlePress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`${task.title}, ${task.status}`}
      accessibilityHint="Opens the task details"
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={onAccessibilityAction}
    >
      <View style={styles.header}>
        <Text
          style={[styles.title, task.status === 'completed' && styles.titleCompleted]}
          numberOfLines={2}
        >
          {task.title}
        </Text>
        <Badge status={task.status} />
      </View>

      {task.description !== '' && (
        <Text style={styles.description} numberOfLines={2}>
          {task.description}
        </Text>
      )}

      <View style={styles.footer}>
        <Text style={styles.timestamp}>{timeAgo(task.createdAt)}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, task.status === 'completed' && styles.actionBtnActive]}
            onPress={() => onToggle(task.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.status === 'completed' }}
            accessibilityLabel={`Mark "${task.title}" as ${task.status === 'completed' ? 'pending' : 'completed'}`}
          >
            <Ionicons
              name={task.status === 'completed' ? 'checkmark-circle' : 'checkmark-circle-outline'}
              size={22}
              color={task.status === 'completed' ? colors.status.completed : colors.text.muted}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={handleDelete}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel={`Delete "${task.title}"`}
          >
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  cardCompleted: {
    opacity: 0.85,
    borderColor: colors.status.completedBorder,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.text.primary,
    flex: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.text.secondary,
  },
  description: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  timestamp: {
    ...typography.caption,
    color: colors.text.muted,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionBtn: {
    padding: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  actionBtnActive: {
    backgroundColor: colors.status.completedBg,
  },
});
