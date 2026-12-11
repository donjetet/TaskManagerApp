import { useState, useRef, useCallback } from 'react';
import { Alert } from 'react-native';
import type { TextInputInstance } from 'react-native';
import { useRouter } from 'expo-router';
import { Task } from '../types';
import { useTasksContext } from '../contexts/TasksContext';
import { validateTaskForm } from '../utils/validation';

const DESCRIPTION_MAX = 500;

interface EditErrors {
  title?: string;
  description?: string;
}

export interface TaskDetailState {
  task: Task | undefined;
  isEditing: boolean;
  editTitle: string;
  editDescription: string;
  editErrors: EditErrors;
  isSaving: boolean;
  descriptionRef: React.RefObject<TextInputInstance | null>;
  enterEdit: () => void;
  cancelEdit: () => void;
  handleSaveEdit: () => Promise<void>;
  handleToggle: () => Promise<void>;
  handleDelete: () => void;
  onTitleChange: (text: string) => void;
  onDescriptionChange: (text: string) => void;
}

export function useTaskDetail(id: string): TaskDetailState {
  const router = useRouter();
  const { getTaskById, toggleTask, deleteTask, updateTask } = useTasksContext();

  const task = getTaskById(id);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editErrors, setEditErrors] = useState<EditErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  const descriptionRef = useRef<TextInputInstance | null>(null);
  const savingRef = useRef(false);

  const enterEdit = useCallback(() => {
    if (!task) return;
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditErrors({});
    setIsEditing(true);
  }, [task]);

  const cancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditErrors({});
  }, []);

  const handleSaveEdit = useCallback(async () => {
    if (savingRef.current || !task) return;
    const { isValid, errors } = validateTaskForm(editTitle, editDescription);
    if (!isValid) {
      setEditErrors(errors);
      return;
    }
    savingRef.current = true;
    setIsSaving(true);
    try {
      await updateTask(task.id, editTitle, editDescription);
      setIsEditing(false);
    } catch {
      Alert.alert('Error', 'Failed to update task. Please try again.');
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }, [task, editTitle, editDescription, updateTask]);

  const handleToggle = useCallback(async () => {
    if (!task) return;
    try {
      await toggleTask(task.id);
    } catch {
      Alert.alert('Error', 'Failed to update task status. Please try again.');
    }
  }, [task, toggleTask]);

  const handleDelete = useCallback(() => {
    if (!task) return;
    Alert.alert('Delete Task', `Delete "${task.title}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(task.id);
            router.back();
          } catch {
            Alert.alert('Error', 'Failed to delete task. Please try again.');
          }
        },
      },
    ]);
  }, [task, deleteTask, router]);

  const onTitleChange = useCallback((text: string) => {
    setEditTitle(text);
    setEditErrors((p) => p.title ? { ...p, title: undefined } : p);
  }, []);

  const onDescriptionChange = useCallback((text: string) => {
    if (text.length > DESCRIPTION_MAX) return;
    setEditDescription(text);
    setEditErrors((p) => p.description ? { ...p, description: undefined } : p);
  }, []);

  return {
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
  };
}
