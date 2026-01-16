/**
 * Comment Mappers
 * Transform comment data for UI
 */

import type { Comment } from './comment.api';

export interface CommentDisplay {
  id: string;
  content: string;
  authorName: string;
  authorAvatar?: string;
  createdAt: string;
  isReply: boolean;
  replies?: CommentDisplay[];
}

export function mapCommentToDisplay(comment: Comment): CommentDisplay {
  return {
    id: comment.id,
    content: comment.content,
    authorName: 'Usuario', // Would be populated from user data
    createdAt: comment.createdAt,
    isReply: !!comment.parentId,
  };
}
