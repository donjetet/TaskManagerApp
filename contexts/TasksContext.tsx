import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  ReactNode,
} from 'react';
import { StorageService } from '../services/storage';
import { Task, TaskFilter, TaskStatus, TaskStats } from '../types';

interface TasksContextValue {
  tasks: Task[];
  allTasks: Task[];
  isLoading: boolean;
  searchQuery: string;
  filter: TaskFilter;
  stats: TaskStats;
  setSearchQuery: (query: string) => void;
  setFilter: (filter: TaskFilter) => void;
  addTask: (title: string, description: string) => Promise<Task>;
  updateTask: (id: string, title: string, description: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getTaskById: (id: string) => Task | undefined;
}

const TasksContext = createContext<TasksContextValue | null>(null);

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('all');

  // The latest task list, readable from async callbacks without re-creating
  // them. It is written in the same step as the state (in `commit`), not in an
  // effect, so two changes made before React re-renders both see each other.
  const allTasksRef = useRef<Task[]>([]);
  const commit = useCallback((next: Task[]) => {
    allTasksRef.current = next;
    setAllTasks(next);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const stored = await StorageService.getTasks();
        commit(stored);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [commit]);

  // Show the change at once, then save. If saving fails, undo it, but only if
  // nothing has changed since: a newer change already holds the right list.
  const persist = useCallback(
    async (updated: Task[]): Promise<void> => {
      const previous = allTasksRef.current;
      commit(updated);
      try {
        await StorageService.saveTasks(updated);
      } catch (error) {
        if (allTasksRef.current === updated) commit(previous);
        throw error;
      }
    },
    [commit],
  );

  const addTask = useCallback(
    async (title: string, description: string): Promise<Task> => {
      const newTask: Task = {
        id: generateId(),
        title: title.trim(),
        description: description.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      await persist([newTask, ...allTasksRef.current]);
      return newTask;
    },
    [persist],
  );

  const updateTask = useCallback(
    async (id: string, title: string, description: string): Promise<void> => {
      const updated = allTasksRef.current.map((t) =>
        t.id === id ? { ...t, title: title.trim(), description: description.trim() } : t,
      );
      await persist(updated);
    },
    [persist],
  );

  const toggleTask = useCallback(
    async (id: string): Promise<void> => {
      const updated = allTasksRef.current.map((t) => {
        if (t.id !== id) return t;
        const completing = t.status === 'pending';
        return {
          ...t,
          status: (completing ? 'completed' : 'pending') as TaskStatus,
          completedAt: completing ? new Date().toISOString() : undefined,
        };
      });
      await persist(updated);
    },
    [persist],
  );

  const deleteTask = useCallback(
    async (id: string): Promise<void> => {
      await persist(allTasksRef.current.filter((t) => t.id !== id));
    },
    [persist],
  );

  const getTaskById = useCallback(
    (id: string): Task | undefined => allTasks.find((t) => t.id === id),
    [allTasks],
  );

  const tasks = useMemo(
    () =>
      allTasks.filter((task) => {
        const matchesFilter = filter === 'all' || task.status === filter;
        const matchesSearch =
          searchQuery === '' ||
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    [allTasks, filter, searchQuery],
  );

  const stats = useMemo<TaskStats>(
    () => ({
      total: allTasks.length,
      completed: allTasks.filter((t) => t.status === 'completed').length,
      pending: allTasks.filter((t) => t.status === 'pending').length,
    }),
    [allTasks],
  );

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      allTasks,
      isLoading,
      searchQuery,
      filter,
      stats,
      setSearchQuery,
      setFilter,
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      getTaskById,
    }),
    [
      tasks,
      allTasks,
      isLoading,
      searchQuery,
      filter,
      stats,
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      getTaskById,
    ],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasksContext(): TasksContextValue {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error('useTasksContext must be used within a <TasksProvider>');
  }
  return ctx;
}
