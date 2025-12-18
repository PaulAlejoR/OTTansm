export interface Comment {
  id: string;
  contentId: string;
  contentType: 'video' | 'stream';
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  likes: number;
  dislikes: number;
  isLiked: boolean;
  isDisliked: boolean;
  isPinned: boolean;
  isEdited: boolean;
  isHidden: boolean;
  parentId?: string;
  replies?: Comment[];
  replyCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentDTO {
  contentId: string;
  contentType: 'video' | 'stream';
  content: string;
  parentId?: string;
}

export interface UpdateCommentDTO {
  content: string;
}

export interface CommentFilter {
  contentId?: string;
  contentType?: 'video' | 'stream';
  userId?: string;
  parentId?: string | null;
  isHidden?: boolean;
  sortBy?: 'createdAt' | 'likes' | 'replies';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface CommentWithUser extends Comment {
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    isVerified: boolean;
  };
}

export interface CommentModeration {
  commentId: string;
  action: 'approve' | 'hide' | 'delete';
  reason?: string;
  moderatorId: string;
  timestamp: string;
}

export interface CommentReport {
  id: string;
  commentId: string;
  reporterId: string;
  reason: ReportReason;
  description?: string;
  status: ReportStatus;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  MISINFORMATION = 'misinformation',
  VIOLENCE = 'violence',
  ADULT_CONTENT = 'adult_content',
  OTHER = 'other',
}

export enum ReportStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
}
