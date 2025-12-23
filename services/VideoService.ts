
import { db } from '../database';
import { User, Video, UserRole } from '../types';
import { AdminService } from './AdminService';

export class VideoService {
  static addVideo(admin: User, title: string, url: string, visibleTo: UserRole[]): Video {
    return AdminService.adminOnlyAction(admin, () => {
      const video: Video = {
        id: `v-${Math.random().toString(36).substr(2, 9)}`,
        title,
        url,
        addedBy: admin.id,
        visibleTo
      };
      db.videos.push(video);
      return video;
    });
  }

  static getVideosForRole(role: UserRole): Video[] {
    return db.videos.filter(v => v.visibleTo.includes(role));
  }

  static removeVideo(admin: User, videoId: string): void {
    AdminService.adminOnlyAction(admin, () => {
      const index = db.videos.findIndex(v => v.id === videoId);
      if (index === -1) throw new Error('Video not found');
      db.videos.splice(index, 1);
    });
  }
}
