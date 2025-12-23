
import { db } from '../database';
import { User } from '../types';

export class UserService {
  static getUserById(id: string): User {
    const user = db.users.get(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  static getAllUsers(): User[] {
    return Array.from(db.users.values());
  }

  static updateUser(userId: string, data: Partial<Omit<User, 'id' | 'role' | 'passwordHash'>>): User {
    const user = this.getUserById(userId);
    const updatedUser = { ...user, ...data };
    db.users.set(userId, updatedUser);
    return updatedUser;
  }
}
