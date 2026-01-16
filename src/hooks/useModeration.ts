/**
 * Hooks de React Query para Moderación
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ModerationApi } from '@/services/moderation/moderation.api';
import type {
  ReportQueryDto,
  CommentQueryDto,
  BlockedContentQueryDto,
  UpdateReportDto,
  ModerateCommentDto,
  BlockContentDto,
  BulkModerationDto,
} from '@/types/moderation.types';

// Query Keys
export const moderationKeys = {
  all: ['moderation'] as const,
  stats: () => [...moderationKeys.all, 'stats'] as const,
  reports: () => [...moderationKeys.all, 'reports'] as const,
  reportsList: (params?: ReportQueryDto) => [...moderationKeys.reports(), params] as const,
  report: (id: string) => [...moderationKeys.reports(), id] as const,
  comments: () => [...moderationKeys.all, 'comments'] as const,
  commentsList: (params?: CommentQueryDto) => [...moderationKeys.comments(), params] as const,
  blocked: () => [...moderationKeys.all, 'blocked'] as const,
  blockedList: (params?: BlockedContentQueryDto) => [...moderationKeys.blocked(), params] as const,
  logs: () => [...moderationKeys.all, 'logs'] as const,
};

// ============ ESTADÍSTICAS ============

export function useModerationStats() {
  return useQuery({
    queryKey: moderationKeys.stats(),
    queryFn: () => ModerationApi.getStats(),
    refetchInterval: 30000, // Actualizar cada 30 segundos
  });
}

// ============ REPORTES ============

export function useReports(params?: ReportQueryDto) {
  return useQuery({
    queryKey: moderationKeys.reportsList(params),
    queryFn: () => ModerationApi.getReports(params),
  });
}

export function useReport(id: string) {
  return useQuery({
    queryKey: moderationKeys.report(id),
    queryFn: () => ModerationApi.getReport(id),
    enabled: !!id,
  });
}

export function useUpdateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateReportDto }) => 
      ModerationApi.updateReport(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.reports() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useResolveReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, resolution, actionTaken }: { id: string; resolution: string; actionTaken?: string }) => 
      ModerationApi.resolveReport(id, resolution, actionTaken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.reports() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useDismissReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => 
      ModerationApi.dismissReport(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.reports() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useEscalateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => 
      ModerationApi.escalateReport(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.reports() });
    },
  });
}

export function useAssignReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, moderatorId }: { id: string; moderatorId: string }) => 
      ModerationApi.assignReport(id, moderatorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.reports() });
    },
  });
}

// ============ COMENTARIOS ============

export function usePendingComments(params?: CommentQueryDto) {
  return useQuery({
    queryKey: moderationKeys.commentsList(params),
    queryFn: () => ModerationApi.getPendingComments(params),
  });
}

export function useModerateComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ModerateCommentDto }) => 
      ModerationApi.moderateComment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.comments() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useApproveComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ModerationApi.approveComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.comments() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useRejectComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => 
      ModerationApi.rejectComment(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.comments() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useDeleteModerationComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => 
      ModerationApi.deleteComment(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.comments() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useBulkModerateComments() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ ids, action, reason }: { ids: string[]; action: 'approve' | 'reject' | 'delete'; reason?: string }) => 
      ModerationApi.bulkModerateComments(ids, action, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.comments() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

// ============ CONTENIDO BLOQUEADO ============

export function useBlockedContent(params?: BlockedContentQueryDto) {
  return useQuery({
    queryKey: moderationKeys.blockedList(params),
    queryFn: () => ModerationApi.getBlockedContent(params),
  });
}

export function useBlockContent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: BlockContentDto) => ModerationApi.blockContent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.blocked() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useUnblockContent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => 
      ModerationApi.unblockContent(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.blocked() });
      queryClient.invalidateQueries({ queryKey: moderationKeys.stats() });
    },
  });
}

export function useProcessAppeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, approved, response }: { id: string; approved: boolean; response: string }) => 
      ModerationApi.processAppeal(id, approved, response),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.blocked() });
    },
  });
}

// ============ ACCIONES EN MASA ============

export function useBulkModerationAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: BulkModerationDto) => ModerationApi.bulkAction(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: moderationKeys.all });
    },
  });
}

// ============ HISTORIAL ============

export function useModerationLogs(params?: {
  page?: number;
  limit?: number;
  moderatorId?: string;
  targetId?: string;
  action?: string;
}) {
  return useQuery({
    queryKey: [...moderationKeys.logs(), params],
    queryFn: () => ModerationApi.getModerationLogs(params),
  });
}
