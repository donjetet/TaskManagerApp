import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { TasksProvider, useTasksContext } from './TasksContext';
import { StorageService } from '../services/storage';
import { Task } from '../types';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <TasksProvider>{children}</TasksProvider>
);

const saved = (overrides: Partial<Task>): Task => ({
  id: 'x',
  title: 'Task',
  description: '',
  status: 'pending',
  createdAt: '2026-06-01T10:00:00.000Z',
  ...overrides,
});

async function renderTasks(initial: Task[] = []) {
  await StorageService.saveTasks(initial);
  const hook = await renderHook(() => useTasksContext(), { wrapper });
  await waitFor(() => expect(hook.result.current.isLoading).toBe(false));
  return hook;
}

const storedTasks = () => StorageService.getTasks();

beforeEach(async () => {
  jest.restoreAllMocks();
  await AsyncStorage.clear();
});

describe('TasksContext', () => {
  it('loads the saved tasks on start', async () => {
    const { result } = await renderTasks([saved({ id: 'a', title: 'Saved task' })]);
    expect(result.current.allTasks.map((t) => t.title)).toEqual(['Saved task']);
  });

  it('adds a trimmed task to the top of the list and saves it', async () => {
    const { result } = await renderTasks([saved({ id: 'a' })]);

    await act(() => result.current.addTask('  New task  ', '  details '));

    expect(result.current.allTasks[0]).toMatchObject({
      title: 'New task',
      description: 'details',
      status: 'pending',
    });
    expect((await storedTasks()).map((t) => t.title)).toEqual(['New task', 'Task']);
  });

  it('marks a task completed with a timestamp, and pending again without one', async () => {
    const { result } = await renderTasks([saved({ id: 'a' })]);

    await act(() => result.current.toggleTask('a'));
    expect(result.current.allTasks[0].status).toBe('completed');
    expect(result.current.allTasks[0].completedAt).toEqual(expect.any(String));

    await act(() => result.current.toggleTask('a'));
    expect(result.current.allTasks[0].status).toBe('pending');
    expect(result.current.allTasks[0].completedAt).toBeUndefined();
  });

  it('keeps both changes when two are made before the screen re-renders', async () => {
    const { result } = await renderTasks([saved({ id: 'a' }), saved({ id: 'b' })]);

    // Both start from the same render, like two quick taps.
    const { toggleTask } = result.current;
    await act(() => Promise.all([toggleTask('a'), toggleTask('b')]));

    expect(result.current.allTasks.map((t) => t.status)).toEqual(['completed', 'completed']);
    expect((await storedTasks()).map((t) => t.status)).toEqual(['completed', 'completed']);
  });

  it('undoes a change that could not be saved', async () => {
    const { result } = await renderTasks([saved({ id: 'a' })]);
    jest.spyOn(StorageService, 'saveTasks').mockRejectedValueOnce(new Error('disk full'));

    await act(async () => {
      await expect(result.current.deleteTask('a')).rejects.toThrow('disk full');
    });

    expect(result.current.allTasks.map((t) => t.id)).toEqual(['a']);
  });

  it('does not let a failed save undo a newer change', async () => {
    const { result } = await renderTasks([saved({ id: 'a' }), saved({ id: 'b' })]);
    let failFirstSave!: (error: Error) => void;
    jest
      .spyOn(StorageService, 'saveTasks')
      .mockImplementationOnce(() => new Promise((_, reject) => (failFirstSave = reject)))
      .mockResolvedValueOnce(undefined);

    const { toggleTask } = result.current;
    await act(async () => {
      const first = toggleTask('a');
      await toggleTask('b');
      failFirstSave(new Error('disk full'));
      await expect(first).rejects.toThrow('disk full');
    });

    // The newer list (both completed) was saved, so it stays on screen.
    expect(result.current.allTasks.map((t) => t.status)).toEqual(['completed', 'completed']);
  });

  it('filters by status and searches titles and descriptions', async () => {
    const { result } = await renderTasks([
      saved({ id: 'a', title: 'Pay rent', status: 'completed' }),
      saved({ id: 'b', title: 'Groceries', description: 'Milk and RENT receipt' }),
      saved({ id: 'c', title: 'Call mum' }),
    ]);

    await act(() => result.current.setSearchQuery('rent'));
    expect(result.current.tasks.map((t) => t.id)).toEqual(['a', 'b']);

    await act(() => result.current.setFilter('pending'));
    expect(result.current.tasks.map((t) => t.id)).toEqual(['b']);

    expect(result.current.stats).toEqual({ total: 3, completed: 1, pending: 2 });
  });
});
