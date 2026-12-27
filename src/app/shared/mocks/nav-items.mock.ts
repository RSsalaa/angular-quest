import { NavItem } from '../../core/models/nav-item.model';

export const MOCK_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  {
    id: 'topics',
    label: 'Topics',
    icon: 'book',
    children: [
      { id: 'fundamentals', label: 'Fundamentals', icon: '' },
      { id: 'components', label: 'Components & Templates', icon: '' },
      { id: 'advanced-patterns', label: 'Advanced Angular Patterns', icon: '' },
    ],
  },
  { id: 'quizzes', label: 'Quizzes', icon: 'quiz' },
  { id: 'practice-lab', label: 'Practice Lab', icon: 'lab' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  {
    id: 'community',
    label: 'Community',
    icon: 'people',
    children: [
      { id: 'discussions', label: 'Discussions', icon: '' },
      { id: 'community-tasks', label: 'Community Tasks', icon: '' },
      { id: 'leaderboard', label: 'Leaderboard', icon: '' },
    ],
  },
  { id: 'profile', label: 'Profile', icon: 'person' },
  { id: 'admin-moderation', label: 'Admin / Moderation', icon: 'shield' },
];
