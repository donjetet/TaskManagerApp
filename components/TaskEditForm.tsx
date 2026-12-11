import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { TextInputInstance } from 'react-native';
import { Input } from './ui/Input';
import { spacing } from '../constants/theme';

const DESCRIPTION_MAX = 500;

interface TaskEditFormProps {
  title: string;
  description: string;
  errors: { title?: string; description?: string };
  onTitleChange: (text: string) => void;
  onDescriptionChange: (text: string) => void;
  descriptionRef: React.RefObject<TextInputInstance | null>;
}

export function TaskEditForm({
  title,
  description,
  errors,
  onTitleChange,
  onDescriptionChange,
  descriptionRef,
}: TaskEditFormProps) {
  return (
    <View style={styles.container}>
      <Input
        label="Title"
        required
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
        value={description}
        onChangeText={(text) => {
          if (text.length <= DESCRIPTION_MAX) onDescriptionChange(text);
        }}
        error={errors.description}
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        characterCount={{ current: description.length, max: DESCRIPTION_MAX }}
        style={styles.descriptionInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },
  descriptionInput: {
    minHeight: 120,
    paddingTop: spacing.sm + 4,
  },
});
