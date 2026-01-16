/**
 * Comment Service
 * Business logic for comment management
 */

import * as commentApi from './comment.api';
export type { Comment, CreateCommentDto, UpdateCommentDto } from './comment.api';

export const commentService = {
  getComments: commentApi.getComments,
  createComment: commentApi.createComment,
  updateComment: commentApi.updateComment,
  deleteComment: commentApi.deleteComment,
};

export default commentService;
