import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const TASKS_STORAGE_KEY = '@taskmanager:tasks_v1';
/** Where unreadable data is kept, so the next save can't overwrite it for good. */
export const CORRUPT_BACKUP_KEY = `${TASKS_STORAGE_KEY}:unreadable`;

function isValidTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === 'string' &&
    typeof t.title === 'string' &&
    typeof t.description === 'string' &&
    (t.status === 'pending' || t.status === 'completed') &&
    typeof t.createdAt === 'string'
  );
}

export const StorageService = {
  async getTasks(): Promise<Task[]> {
    let raw: string | null = null;
    try {
      raw = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error('Stored tasks are not a list');
      return parsed.filter(isValidTask);
    } catch {
      // Start empty, but keep the unreadable data aside instead of letting the
      // next save replace it.
      if (raw) await AsyncStorage.setItem(CORRUPT_BACKUP_KEY, raw).catch(() => {});
      return [];
    }
  },

  async saveTasks(tasks: Task[]): Promise<void> {
    await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  },
};
