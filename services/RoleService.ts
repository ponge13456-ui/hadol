
import { User, UserRole } from '../types';

export class RoleService {
  /**
   * Asserts that a user has the required role.
   * Throws an error if authorization fails.
   */
  static assertRole(user: User | null | undefined, requiredRole: UserRole | UserRole[]): void {
    if (!user) {
      throw new Error('Unauthorized: Authentication required');
    }

    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    
    if (!roles.includes(user.role)) {
      throw new Error(`Forbidden: Required role [${roles.join(', ')}] not found for user [${user.role}]`);
    }
  }

  static isAdmin(user: User | null | undefined): boolean {
    return user?.role === UserRole.ADMIN;
  }
}
