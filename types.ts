
export enum UserRole {
  CUSTOMER = 'customer',
  INFLUENCER = 'influencer',
  SELLER = 'seller',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  username: string;
  email: string;
  mobile: string;
  role: UserRole;
  passwordHash: string; // Simulated
  spinsLeft: number;
  spinResults: SpinOutcome[];
}

export interface Video {
  id: string;
  title: string;
  url: string;
  addedBy: string; // admin user id
  visibleTo: UserRole[];
}

export interface Comment {
  id: string;
  videoId: string;
  userId: string;
  username: string;
  content: string;
  adminReply?: string;
  createdAt: number;
}

export enum ApplicationType {
  INFLUENCER = 'influencer',
  SELLER = 'seller'
}

export enum ApplicationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export interface Application {
  id: string;
  userId: string;
  type: ApplicationType;
  status: ApplicationStatus;
  details: string;
  createdAt: number;
}

export enum SpinOutcome {
  PREMIUM_CARD = 'Premium Card',
  PLATINUM_CARD = 'Platinum Card (20% OFF)',
  GOLD_CARD = 'Gold Card (10% OFF)',
  THREE_MORE_CHANCES = '3 More Chances',
  TRY_ONE_MORE_TIME = 'Try One More Time',
  BAD_LUCK = 'Bad Luck',
  MYSTERY = 'Mystery',
  NONE = 'None'
}

export interface Session {
  sessionId: string;
  userId: string;
  expiresAt: number;
}
