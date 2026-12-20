import { Role } from './role.model';

export interface User {
  id: string;
  displayName: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}
