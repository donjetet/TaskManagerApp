import AsyncStorage from '@react-native-async-storage/async-storage';
import { CORRUPT_BACKUP_KEY, StorageService } from './storage';

const KEY = '@taskmanager:tasks_v1';

const task = {
  id: '1',
  title: 'Write tests',
  description: '',
  status: 'pending',
  createdAt: '2026-06-01T10:00:00.000Z',
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('StorageService', () => {
  it('returns an empty list when nothing is saved', async () => {
    expect(await StorageService.getTasks()).toEqual([]);
  });

  it('reads back what it saved', async () => {
    await StorageService.saveTasks([task as never]);
    expect(await StorageService.getTasks()).toEqual([task]);
  });

  it('drops entries that are not valid tasks', async () => {
    await AsyncStorage.setItem(KEY, JSON.stringify([task, { id: 2 }, null, { ...task, status: 'done' }]));
    expect(await StorageService.getTasks()).toEqual([task]);
  });

  it('keeps unreadable data aside instead of letting the next save destroy it', async () => {
    await AsyncStorage.setItem(KEY, '{not json');

    expect(await StorageService.getTasks()).toEqual([]);
    expect(await AsyncStorage.getItem(CORRUPT_BACKUP_KEY)).toBe('{not json');
  });
});
