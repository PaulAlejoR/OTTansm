/**
 * Comment Mappers
 * Transform comment data for UI
 */

import type { ICommentWithRelations } from '@/types/comment.types';

export interface CommentDisplay {
  id: string;
  content: string;
  authorName: string;
  authorAvatar?: string;
  createdAt: string;
  isReply: boolean;
  replies?: CommentDisplay[];
}

export function mapCommentToDisplay(comment: ICommentWithRelations): CommentDisplay {
  return {
    id: comment.id,
    content: comment.content,
    authorName: comment.user?.username || 'Usuario',
    authorAvatar: comment.user?.avatarUrl,
    createdAt: comment.createdAt,
    isReply: !!comment.parentId,
  };
}
