
import { User, Video, Comment, Application, Session } from './types';

/**
 * Singleton database for the backend logic.
 * In a real-world scenario, this would be replaced with repository patterns connecting to Postgres/MongoDB.
 */
class InMemoryDatabase {
  users: Map<string, User> = new Map();
  sessions: Map<string, Session> = new Map();
  videos: Video[] = [];
  comments: Comment[] = [];
  applications: Application[] = [];

  constructor() {
    // Seed an admin user for testing
    this.users.set('admin-001', {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@system.com',
      mobile: '1234567890',
      role: 'admin' as any,
      passwordHash: 'admin123',
      spinsLeft: 0,
      spinResults: []
    });
  }
}

export const db = new InMemoryDatabase();
