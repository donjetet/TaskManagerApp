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
import { useRouter, Stack } from 'expo-router';
import { useNewTask } from '../../hooks/useNewTask';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { colors, spacing, typography, borderRadius } from '../../constants/theme';

export default function NewTaskScreen() {
  const router = useRouter();
  const {
    title,
    description,
    errors,
    isSaving,
    descriptionRef,
    handleSave,
    onTitleChange,
    onDescriptionChange,
  } = useNewTask();

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
              <Text style={styles.headerCancel}>Cancel</Text>
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={handleSave} disabled={isSaving} activeOpacity={0.7}>
              <Text style={[styles.headerSave, isSaving && styles.headerSaveDisabled]}>Save</Text>
            </TouchableOpacity>
          ),
        }}
      />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.form}>
              <Input
                label="Title"
                required
                placeholder="What do you need to do?"
                value={title}
                onChangeText={onTitleChange}
                error={errors.title}
                returnKeyType="next"
                onSubmitEditing={() => descriptionRef.current?.focus()}
                blurOnSubmit={false}
                autoFocus
              />
              <Input
                ref={descriptionRef}
                label="Description"
                placeholder="Add a short description (optional)"
                value={description}
                onChangeText={onDescriptionChange}
                error={errors.description}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                returnKeyType="done"
                characterCount={{ current: description.length, max: 500 }}
                style={styles.descriptionInput}
              />
              <View style={styles.hint}>
                <Text style={styles.hintText}>
                  Tasks start as <Text style={styles.hintBold}>Pending</Text> and can be marked
                  complete from the list or detail view.
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button label="Create Task" onPress={handleSave} isLoading={isSaving} fullWidth size="lg" />
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  safeArea: { flex: 1 },
  scrollContent: {
    padding: spacing.md,
    flexGrow: 1,
  },
  form: {
    gap: spacing.lg,
  },
  descriptionInput: {
    minHeight: 120,
    paddingTop: spacing.sm + 4,
  },
  hint: {
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  hintText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  hintBold: {
    fontWeight: '600',
    color: colors.primary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  headerCancel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  headerSave: {
    ...typography.label,
    color: colors.primary,
    fontSize: 16,
  },
  headerSaveDisabled: {
    opacity: 0.5,
  },
});
