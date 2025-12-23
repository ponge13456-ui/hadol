
import { db } from '../database';
import { User, UserRole, Session } from '../types';

export class AuthService {
  static registerUser(
    username: string, 
    email: string, 
    mobile: string, 
    passwordPlain: string,
    role: UserRole = UserRole.CUSTOMER
  ): User {
    // Uniqueness checks
    const allUsers = Array.from(db.users.values());
    if (allUsers.find(u => u.username === username)) throw new Error('Username already exists');
    if (allUsers.find(u => u.email === email)) throw new Error('Email already exists');
    if (allUsers.find(u => u.mobile === mobile)) throw new Error('Mobile number already exists');

    const newUser: User = {
      id: `u-${Math.random().toString(36).substr(2, 9)}`,
      username,
      email,
      mobile,
      role,
      passwordHash: passwordPlain, // In reality, use bcrypt
      spinsLeft: role === UserRole.CUSTOMER ? 3 : 0,
      spinResults: []
    };

    db.users.set(newUser.id, newUser);
    return newUser;
  }

  static loginUser(identifier: string, passwordPlain: string): { user: User, session: Session } {
    const user = Array.from(db.users.values()).find(
      u => (u.username === identifier || u.email === identifier) && u.passwordHash === passwordPlain
    );

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const session: Session = {
      sessionId: `sess-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      expiresAt: Date.now() + 3600000 // 1 hour
    };

    db.sessions.set(session.sessionId, session);
    return { user, session };
  }

  static validateSession(sessionId: string): User {
    const session = db.sessions.get(sessionId);
    if (!session || session.expiresAt < Date.now()) {
      if (session) db.sessions.delete(sessionId);
      throw new Error('Session expired or invalid');
    }

    const user = db.users.get(session.userId);
    if (!user) throw new Error('User no longer exists');

    return user;
  }

  static logoutUser(sessionId: string): void {
    db.sessions.delete(sessionId);
  }
}
