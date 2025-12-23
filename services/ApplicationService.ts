
import { db } from '../database';
import { User, Application, ApplicationType, ApplicationStatus, UserRole } from '../types';
import { AdminService } from './AdminService';

export class ApplicationService {
  static submitApplication(user: User, type: ApplicationType, details: string): Application {
    // Users can't apply if they already have that role or an active application
    if (user.role === type as unknown as UserRole) {
       throw new Error(`You are already a ${type}`);
    }

    const existing = db.applications.find(a => a.userId === user.id && a.status === ApplicationStatus.PENDING);
    if (existing) throw new Error('You already have a pending application');

    const app: Application = {
      id: `app-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      type,
      status: ApplicationStatus.PENDING,
      details,
      createdAt: Date.now()
    };
    db.applications.push(app);
    return app;
  }

  static listApplications(admin: User): Application[] {
    return AdminService.adminOnlyAction(admin, () => db.applications);
  }

  static approveApplication(admin: User, appId: string): Application {
    return AdminService.adminOnlyAction(admin, () => {
      const app = db.applications.find(a => a.id === appId);
      if (!app) throw new Error('Application not found');
      
      app.status = ApplicationStatus.APPROVED;
      
      // Update user role
      const user = db.users.get(app.userId);
      if (user) {
        user.role = app.type as unknown as UserRole;
      }

      return app;
    });
  }

  static rejectApplication(admin: User, appId: string): Application {
    return AdminService.adminOnlyAction(admin, () => {
      const app = db.applications.find(a => a.id === appId);
      if (!app) throw new Error('Application not found');
      app.status = ApplicationStatus.REJECTED;
      return app;
    });
  }
}
