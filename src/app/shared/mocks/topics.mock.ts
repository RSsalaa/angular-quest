import { Topic } from '../../core/models/topic.model';

export const MOCK_TOPICS: Topic[] = [
  {
    id: 'components',
    title: 'Components in Angular',
    description: 'Components are the building blocks of an Angular application.',
    level: 'beginner',
    readTimeMinutes: 10,
  },
  {
    id: 'templates',
    title: 'Templates and Data Binding',
    description: 'Render data and react to events with templates.',
    level: 'beginner',
    readTimeMinutes: 12,
  },
  {
    id: 'dependency-injection',
    title: 'Dependency Injection',
    description: 'Share logic and data between parts of your application.',
    level: 'intermediate',
    readTimeMinutes: 15,
  },
];
