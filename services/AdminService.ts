
import { User, UserRole } from '../types';
import { RoleService } from './RoleService';

export class AdminService {
  static verifyAdmin(user: User): void {
    RoleService.assertRole(user, UserRole.ADMIN);
  }

  /**
   * Executes an action only if the user is an admin.
   */
  static adminOnlyAction<T,>(user: User, action: () => T): T {
    this.verifyAdmin(user);
    return action();
  }
}
