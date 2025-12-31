// Comment feature types

import type { User } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Comment
export interface Comment {
  id: string;
  targetType: 'video' | 'stream' | 'post' | 'channel';
  targetId: string;
  author: User;
  content: string;
  parentId?: string;
  replies?: Comment[];
  replyCount: number;
  likes: number;
  dislikes: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  isPinned: boolean;
  isEdited: boolean;
  isByCreator: boolean;
  isHighlighted: boolean;
  status: CommentStatus;
  createdAt: Date;
  updatedAt: Date;
  editedAt?: Date;
}

export enum CommentStatus {
  PUBLISHED = 'published',
  PENDING = 'pending',
  FLAGGED = 'flagged',
  HIDDEN = 'hidden',
  DELETED = 'deleted',
}

// Comment form
export interface CommentFormData {
  targetType: Comment['targetType'];
  targetId: string;
  content: string;
  parentId?: string;
}

export interface CommentUpdateRequest {
  commentId: string;
  content: string;
}

export interface CommentDeleteRequest {
  commentId: string;
}

// Comment reactions
export interface CommentReaction {
  commentId: string;
  userId: string;
  type: 'like' | 'dislike';
  createdAt: Date;
}

export interface CommentReactionRequest {
  commentId: string;
  type: CommentReaction['type'];
}

export interface RemoveCommentReactionRequest {
  commentId: string;
}

// Comment moderation
export interface CommentModerationAction {
  commentId: string;
  action: 'approve' | 'reject' | 'flag' | 'hide' | 'delete' | 'pin' | 'unpin' | 'highlight';
  reason?: string;
  notifyAuthor?: boolean;
}

export interface BulkCommentAction {
  commentIds: string[];
  action: CommentModerationAction['action'];
  reason?: string;
}

export interface CommentReport {
  id: string;
  commentId: string;
  comment: Comment;
  reportedBy: User;
  reason: CommentReportReason;
  description?: string;
  status: CommentReportStatus;
  createdAt: Date;
  resolvedAt?: Date;
  resolution?: string;
}

export enum CommentReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  INAPPROPRIATE = 'inappropriate',
  MISINFORMATION = 'misinformation',
  OTHER = 'other',
}

export enum CommentReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
}

export interface ReportCommentRequest {
  commentId: string;
  reason: CommentReportReason;
  description?: string;
}

// Comment filters
export interface CommentFilter {
  targetType?: Comment['targetType'];
  targetId?: string;
  authorId?: string;
  status?: CommentStatus[];
  isPinned?: boolean;
  isByCreator?: boolean;
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
  sortBy?: CommentSortOption;
}

export type CommentSortOption = 'newest' | 'oldest' | 'top' | 'controversial';

// Comment settings
export interface CommentSettings {
  enableComments: boolean;
  requireApproval: boolean;
  allowReplies: boolean;
  allowReactions: boolean;
  maxDepth: number;
  profanityFilter: boolean;
  linkFilter: boolean;
  blockedWords: string[];
  allowedDomains: string[];
  moderators: string[];
}

export interface UpdateCommentSettingsRequest {
  targetType: Comment['targetType'];
  targetId: string;
  settings: Partial<CommentSettings>;
}

// Comment thread
export interface CommentThread {
  comment: Comment;
  replies: Comment[];
  totalReplies: number;
  hasMore: boolean;
  nextCursor?: string;
}

export interface LoadRepliesRequest {
  commentId: string;
  cursor?: string;
  limit?: number;
}

// Comment notifications
export interface CommentNotification {
  id: string;
  type: 'new_comment' | 'reply' | 'mention' | 'like' | 'pin';
  comment: Comment;
  triggeredBy: User;
  isRead: boolean;
  createdAt: Date;
}

// Comment analytics
export interface CommentAnalytics {
  totalComments: number;
  approvedComments: number;
  pendingComments: number;
  flaggedComments: number;
  deletedComments: number;
  averageCommentsPerContent: number;
  topCommenters: TopCommenter[];
  engagementRate: number;
  sentimentAnalysis?: SentimentAnalysis;
}

export interface TopCommenter {
  user: User;
  commentCount: number;
  totalLikes: number;
  averageLikes: number;
}

export interface SentimentAnalysis {
  positive: number;
  negative: number;
  neutral: number;
  mixed: number;
}

// Comment mentions
export interface CommentMention {
  commentId: string;
  userId: string;
  position: number;
}

export interface MentionSuggestion {
  user: User;
  relevance: number;
}

export interface SearchMentionsRequest {
  query: string;
  targetType: Comment['targetType'];
  targetId: string;
  limit?: number;
}

// API responses
export type CommentsResponse = PaginatedData<Comment>;
export type CommentReportsResponse = PaginatedData<CommentReport>;
export type CommentNotificationsResponse = PaginatedData<CommentNotification>;
