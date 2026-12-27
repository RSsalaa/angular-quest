import { Task } from '../../core/models/task.model';

export const MOCK_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'User Profile Component',
    authorName: 'john_doe',
    language: 'TypeScript',
    status: 'pending',
    submittedAt: '2026-12-17T09:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Angular Pipes Exercise',
    authorName: 'alex_kim',
    language: 'HTML',
    status: 'approved',
    submittedAt: '2026-12-16T15:30:00Z',
  },
  {
    id: 'task-3',
    title: 'Custom Directive',
    authorName: 'danny_smith',
    language: 'TypeScript',
    status: 'rejected',
    submittedAt: '2026-12-15T11:45:00Z',
  },
];
