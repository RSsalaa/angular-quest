export type TaskStatus = 'pending' | 'approved' | 'rejected';
export type TaskLanguage = 'TypeScript' | 'HTML';

export interface Task {
  id: string;
  title: string;
  authorName: string;
  language: TaskLanguage;
  status: TaskStatus;
  submittedAt: string;
}
