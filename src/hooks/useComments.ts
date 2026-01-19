/**
 * React Query Hooks para el módulo de Comentarios
 */

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { commentService } from '@/services/comment';
import {
  CommentStatus,
  ReportReason,
  ReportStatus,
  CommentSortBy,
  ReactionType,
} from '@/types/comment.types';
import type {
  ICommentWithRelations,
  ICommentReport,
  ICommentStats,
  IVideoCommentStats,
  CreateCommentDto,
  ReplyCommentDto,
  ReportCommentDto,
  CommentQueryDto,
  RepliesQueryDto,
  ReportQueryDto,
  UpdateCommentDto,
  AdminUpdateCommentDto,
  ModerationActionDto,
  BulkModerationDto,
  ResolveReportDto,
  PaginatedCommentsResponse,
  PaginatedReportsResponse,
} from '@/types/comment.types';

// =============================================================================
// Query Keys
// =============================================================================

export const commentKeys = {
  all: ['comments'] as const,
  
  // Video comments
  videoComments: (videoId: string) => [...commentKeys.all, 'video', videoId] as const,
  videoCommentList: (videoId: string, params?: CommentQueryDto) => 
    [...commentKeys.videoComments(videoId), 'list', params] as const,
  
  // Individual comments
  detail: (commentId: string) => [...commentKeys.all, 'detail', commentId] as const,
  
  // Replies
  replies: (commentId: string) => [...commentKeys.all, 'replies', commentId] as const,
  repliesList: (commentId: string, params?: RepliesQueryDto) => 
    [...commentKeys.replies(commentId), 'list', params] as const,
  
  // Reports
  reports: () => [...commentKeys.all, 'reports'] as const,
  reportList: (params?: ReportQueryDto) => [...commentKeys.reports(), 'list', params] as const,
  pendingCount: () => [...commentKeys.reports(), 'pending', 'count'] as const,
  
  // Stats
  stats: () => [...commentKeys.all, 'stats'] as const,
  videoStats: (videoId: string) => [...commentKeys.all, 'videoStats', videoId] as const,
};

// =============================================================================
// VIDEO COMMENTS HOOKS
// =============================================================================

/**
 * Hook para obtener comentarios de un video
 */
export function useVideoComments(
  videoId: string,
  params?: CommentQueryDto,
  options?: { enabled?: boolean }
) {
  return useQuery({
    queryKey: commentKeys.videoCommentList(videoId, params),
    queryFn: () => commentService.getVideoComments(videoId, params),
    enabled: !!videoId && options?.enabled !== false,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Hook para obtener comentarios con paginación infinita
 */
export function useInfiniteVideoComments(
  videoId: string,
  params?: Omit<CommentQueryDto, 'page'>,
  options?: { enabled?: boolean }
) {
  return useInfiniteQuery({
    queryKey: commentKeys.videoCommentList(videoId, params),
    queryFn: ({ pageParam = 1 }) =>
      commentService.getVideoComments(videoId, { ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasNext ? lastPage.page + 1 : undefined,
    getPreviousPageParam: (firstPage) =>
      firstPage.hasPrev ? firstPage.page - 1 : undefined,
    enabled: !!videoId && options?.enabled !== false,
  });
}

/**
 * Hook para crear comentario
 */
export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ videoId, content, parentId }: CreateCommentDto) =>
      commentService.createComment(videoId, { content, parentId }),
    onSuccess: (comment) => {
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

// =============================================================================
// INDIVIDUAL COMMENT HOOKS
// =============================================================================

/**
 * Hook para obtener un comentario por ID
 */
export function useComment(commentId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: commentKeys.detail(commentId),
    queryFn: () => commentService.getComment(commentId),
    enabled: !!commentId && options?.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook para actualizar comentario
 */
export function useUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: UpdateCommentDto }) =>
      commentService.updateComment(commentId, data),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

/**
 * Hook para eliminar comentario
 */
export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => commentService.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

// =============================================================================
// REPLIES HOOKS
// =============================================================================

/**
 * Hook para obtener respuestas de un comentario
 */
export function useReplies(
  commentId: string,
  params?: RepliesQueryDto,
  options?: { enabled?: boolean }
) {
  return useQuery({
    queryKey: commentKeys.repliesList(commentId, params),
    queryFn: () => commentService.getReplies(commentId, params),
    enabled: !!commentId && options?.enabled !== false,
    staleTime: 2 * 60 * 1000,
  });
}

/**
 * Hook para crear respuesta
 */
export function useCreateReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: ReplyCommentDto }) =>
      commentService.createReply(commentId, data),
    onSuccess: (reply, variables) => {
      queryClient.invalidateQueries({ queryKey: commentKeys.replies(variables.commentId) });
      queryClient.invalidateQueries({ queryKey: commentKeys.detail(variables.commentId) });
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(reply.videoId) });
    },
  });
}

// =============================================================================
// REACTION HOOKS
// =============================================================================

/**
 * Hook para agregar reacción
 */
export function useAddReaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, type }: { commentId: string; type: ReactionType }) =>
      commentService.addReaction(commentId, type),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

/**
 * Hook para quitar reacción
 */
export function useRemoveReaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => commentService.removeReaction(commentId),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

// =============================================================================
// REPORT HOOKS (Usuario)
// =============================================================================

/**
 * Hook para reportar comentario
 */
export function useReportComment() {
  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: ReportCommentDto }) =>
      commentService.reportComment(commentId, data),
  });
}

// =============================================================================
// ADMIN/MODERATION HOOKS
// =============================================================================

/**
 * Hook para obtener reportes
 */
export function useReports(params?: ReportQueryDto, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: commentKeys.reportList(params),
    queryFn: () => commentService.getReports(params),
    enabled: options?.enabled !== false,
    staleTime: 1 * 60 * 1000,
  });
}

/**
 * Hook para obtener conteo de reportes pendientes
 */
export function usePendingReportsCount(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: commentKeys.pendingCount(),
    queryFn: () => commentService.getPendingReportsCount(),
    enabled: options?.enabled !== false,
    staleTime: 30 * 1000, // 30 segundos
    refetchInterval: 60 * 1000, // refetch cada minuto
  });
}

/**
 * Hook para resolver reporte
 */
export function useResolveReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reportId, data }: { reportId: string; data: ResolveReportDto }) =>
      commentService.resolveReport(reportId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.reports() });
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

/**
 * Hook para fijar comentario
 */
export function usePinComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => commentService.pinComment(commentId),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

/**
 * Hook para desfijar comentario
 */
export function useUnpinComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => commentService.unpinComment(commentId),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

/**
 * Hook para destacar comentario
 */
export function useHighlightComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, isHighlighted }: { commentId: string; isHighlighted: boolean }) =>
      commentService.highlightComment(commentId, isHighlighted),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.videoComments(comment.videoId) });
    },
  });
}

/**
 * Hook para moderar comentario
 */
export function useModerateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: ModerationActionDto }) =>
      commentService.moderateComment(commentId, data),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

/**
 * Hook para moderación masiva
 */
export function useBulkModerate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkModerationDto) => commentService.bulkModerate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

/**
 * Hook para obtener estadísticas generales
 */
export function useCommentStats(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: commentKeys.stats(),
    queryFn: () => commentService.getStats(),
    enabled: options?.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook para obtener estadísticas de comentarios de un video
 */
export function useVideoCommentStats(videoId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: commentKeys.videoStats(videoId),
    queryFn: () => commentService.getVideoCommentStats(videoId),
    enabled: !!videoId && options?.enabled !== false,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook para actualizar comentario (admin)
 */
export function useAdminUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: AdminUpdateCommentDto }) =>
      commentService.adminUpdateComment(commentId, data),
    onSuccess: (comment) => {
      queryClient.setQueryData(commentKeys.detail(comment.id), comment);
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

/**
 * Hook para eliminar comentario (admin)
 */
export function useAdminDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => commentService.adminDeleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.all });
    },
  });
}

// =============================================================================
// UTILITY HOOKS
// =============================================================================

/**
 * Hook para formateo de comentarios
 */
export function useCommentFormatters() {
  return {
    formatCommentStatus: commentService.formatCommentStatus,
    formatReportReason: commentService.formatReportReason,
    formatReportStatus: commentService.formatReportStatus,
    formatSortBy: commentService.formatSortBy,
    formatRelativeTime: commentService.formatRelativeTime,
    calculateEngagementRatio: commentService.calculateEngagementRatio,
  };
}

// =============================================================================
// TIPOS EXPORTADOS
// =============================================================================

export type {
  ICommentWithRelations,
  ICommentReport,
  ICommentStats,
  IVideoCommentStats,
  CreateCommentDto,
  ReplyCommentDto,
  ReportCommentDto,
  CommentQueryDto,
  RepliesQueryDto,
  ReportQueryDto,
  UpdateCommentDto,
  AdminUpdateCommentDto,
  ModerationActionDto,
  BulkModerationDto,
  ResolveReportDto,
  PaginatedCommentsResponse,
  PaginatedReportsResponse,
};

export { CommentStatus, ReportReason, ReportStatus, CommentSortBy, ReactionType };
