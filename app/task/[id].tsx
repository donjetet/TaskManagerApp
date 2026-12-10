import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTaskDetail } from '../../hooks/useTaskDetail';
import { Button } from '../../components/ui/Button';
import { TaskDetailView } from '../../components/TaskDetailView';
import { TaskEditForm } from '../../components/TaskEditForm';
import { colors, spacing, typography } from '../../constants/theme';

export default function TaskDetailScreen() {
  const router = useRouter();
  const { id: rawId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const {
    task,
    isEditing,
    editTitle,
    editDescription,
    editErrors,
    isSaving,
    descriptionRef,
    enterEdit,
    cancelEdit,
    handleSaveEdit,
    handleToggle,
    handleDelete,
    onTitleChange,
    onDescriptionChange,
  } = useTaskDetail(id);

  if (!task) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.text.muted} />
          <Text style={styles.notFoundText}>Task not found</Text>
          <Button label="Go Back" onPress={() => router.back()} variant="ghost" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: isEditing ? 'Edit Task' : 'Task Details',
          headerRight: () =>
            isEditing ? (
              <TouchableOpacity onPress={cancelEdit} activeOpacity={0.7}>
                <Text style={styles.headerActionText}>Cancel</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.headerActions}>
                <TouchableOpacity
                  onPress={enterEdit}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  accessibilityRole="button"
                  accessibilityLabel="Edit task"
                >
                  <Ionicons name="create-outline" size={22} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleDelete}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  accessibilityRole="button"
                  accessibilityLabel="Delete task"
                >
                  <Ionicons name="trash-outline" size={22} color={colors.danger} />
                </TouchableOpacity>
              </View>
            ),
        }}
      />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {isEditing ? (
              <TaskEditForm
                title={editTitle}
                description={editDescription}
                errors={editErrors}
                onTitleChange={onTitleChange}
                onDescriptionChange={onDescriptionChange}
                descriptionRef={descriptionRef}
              />
            ) : (
              <TaskDetailView task={task} />
            )}
          </ScrollView>

          <View style={styles.footer}>
            {isEditing ? (
              <Button label="Save Changes" onPress={handleSaveEdit} isLoading={isSaving} fullWidth size="lg" />
            ) : (
              <Button
                label={task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
                onPress={handleToggle}
                variant={task.status === 'completed' ? 'secondary' : 'primary'}
                fullWidth
                size="lg"
              />
            )}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.md,
    flexGrow: 1,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  headerActionText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  notFoundText: {
    ...typography.h3,
    color: colors.text.muted,
  },
});
