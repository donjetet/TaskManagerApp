export type TaskStatus = 'pending' | 'completed';

export type TaskFilter = 'all' | 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
}

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface TaskStats {
  total: number;
  pending: number;
  completed: number;
}
