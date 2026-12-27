export type TopicLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Topic {
  id: string;
  title: string;
  description: string;
  level: TopicLevel;
  readTimeMinutes: number;
}
