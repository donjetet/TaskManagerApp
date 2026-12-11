import { useState, useRef } from 'react';
import { Alert } from 'react-native';
import type { TextInputInstance } from 'react-native';
import { useRouter } from 'expo-router';
import { useTasksContext } from '../contexts/TasksContext';
import { validateTaskForm } from '../utils/validation';

const DESCRIPTION_MAX = 500;

export interface NewTaskState {
  title: string;
  description: string;
  errors: { title?: string; description?: string };
  isSaving: boolean;
  descriptionRef: React.RefObject<TextInputInstance | null>;
  handleSave: () => Promise<void>;
  onTitleChange: (text: string) => void;
  onDescriptionChange: (text: string) => void;
}

export function useNewTask(): NewTaskState {
  const router = useRouter();
  const { addTask } = useTasksContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const descriptionRef = useRef<TextInputInstance | null>(null);
  const savingRef = useRef(false);

  const handleSave = async () => {
    if (savingRef.current) return;
    const { isValid, errors: validationErrors } = validateTaskForm(title, description);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    savingRef.current = true;
    setIsSaving(true);
    try {
      await addTask(title, description);
      router.back();
    } catch {
      Alert.alert('Error', 'Failed to save task. Please try again.');
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  };

  const onTitleChange = (text: string) => {
    setTitle(text);
    if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
  };

  const onDescriptionChange = (text: string) => {
    if (text.length > DESCRIPTION_MAX) return;
    setDescription(text);
    if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
  };

  return {
    title,
    description,
    errors,
    isSaving,
    descriptionRef,
    handleSave,
    onTitleChange,
    onDescriptionChange,
  };
}
