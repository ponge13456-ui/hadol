
import { db } from '../database';
import { User, Comment, UserRole } from '../types';
import { AdminService } from './AdminService';

export class CommentService {
  static addComment(user: User, videoId: string, content: string): Comment {
    const comment: Comment = {
      id: `c-${Math.random().toString(36).substr(2, 9)}`,
      videoId,
      userId: user.id,
      username: user.username,
      content,
      createdAt: Date.now()
    };
    db.comments.push(comment);
    return comment;
  }

  static getComments(videoId: string): Comment[] {
    return db.comments.filter(c => c.videoId === videoId);
  }

  static adminReply(admin: User, commentId: string, reply: string): Comment {
    return AdminService.adminOnlyAction(admin, () => {
      const comment = db.comments.find(c => c.id === commentId);
      if (!comment) throw new Error('Comment not found');
      comment.adminReply = reply;
      return comment;
    });
  }
}
