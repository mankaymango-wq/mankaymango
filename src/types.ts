export type Language = 'en' | 'ar';

export type PageId =
  | 'home'
  | 'varieties'
  | 'history'
  | 'ismailia'
  | 'farm'
  | 'economy'
  | 'statistics'
  | 'benefits'
  | 'games'
  | 'rewards'
  | 'account'
  | 'support';

export type BadgeId =
  | 'mango_beginner'
  | 'mango_explorer'
  | 'mango_expert'
  | 'ismailia_ambassador'
  | 'mango_master';

export type ActivityType =
  | 'guess_variety'
  | 'true_false'
  | 'multiple_choice'
  | 'match_variety'
  | 'who_am_i';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface UserAccountDoc {
  uid: string;
  fullName: string;
  username: string;
  email: string;
  photoDataUrl: string;
  preferredLanguage: Language;
  points: number;
  correctAnswers: number;
  completedGamesCount: number;
  completedQuizzesCount: number;
  discoveredVarieties: string[];
  completedActivityKeys: string[];
  unlockedBadges: BadgeId[];
  certificateUnlocked: boolean;
  certificateDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ActivityRecord {
  id?: string;
  userId: string;
  activityKey: string;
  activityType: ActivityType;
  difficulty: Difficulty;
  score: number;
  pointsEarned: number;
  correctCount: number;
  totalQuestions: number;
  completionDate?: unknown;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
