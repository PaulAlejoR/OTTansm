import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  StreamQueryDto,
  CreateStreamDto,
  ScheduleStreamDto,
  UpdateStreamDto,
  UpdateStreamStatusDto,
  StreamStatus,
} from '@/types/stream.types';
import * as streamApi from '@/services/stream/stream.api';

// ============ QUERY KEYS ============

export const streamKeys = {
  all: ['streams'] as const,
  lists: () => [...streamKeys.all, 'list'] as const,
  list: (query?: StreamQueryDto) => [...streamKeys.lists(), query] as const,
  live: (query?: StreamQueryDto) => [...streamKeys.all, 'live', query] as const,
  scheduled: (query?: StreamQueryDto) => [...streamKeys.all, 'scheduled', query] as const,
  detail: (id: string) => [...streamKeys.all, 'detail', id] as const,
  stats: (id: string) => [...streamKeys.all, 'stats', id] as const,
  analytics: (id: string) => [...streamKeys.all, 'analytics', id] as const,
  health: (id: string) => [...streamKeys.all, 'health', id] as const,
  key: (id: string) => [...streamKeys.all, 'key', id] as const,
  channel: (channelId: string, query?: StreamQueryDto) =>
    [...streamKeys.all, 'channel', channelId, query] as const,
  myStreams: (query?: StreamQueryDto) => [...streamKeys.all, 'my', query] as const,
  platform: () => [...streamKeys.all, 'platform'] as const,
  admin: (query?: StreamQueryDto) => [...streamKeys.all, 'admin', query] as const,
};

// ============ PUBLIC QUERIES ============

/**
 * Hook para obtener streams con filtros
 */
export const useStreams = (query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: streamKeys.list(query),
    queryFn: () => streamApi.getStreams(query),
  });
};

/**
 * Hook para obtener streams en vivo
 */
export const useLiveStreams = (query: Omit<StreamQueryDto, 'isLive'> = {}) => {
  return useQuery({
    queryKey: streamKeys.live(query),
    queryFn: () => streamApi.getLiveStreams(query),
    refetchInterval: 30 * 1000, // Refetch cada 30 segundos
  });
};

/**
 * Hook para obtener streams programados
 */
export const useScheduledStreams = (query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: streamKeys.scheduled(query),
    queryFn: () => streamApi.getScheduledStreams(query),
  });
};

/**
 * Hook para obtener estadísticas de la plataforma
 */
export const usePlatformStreamStats = () => {
  return useQuery({
    queryKey: streamKeys.platform(),
    queryFn: streamApi.getPlatformStreamStats,
    staleTime: 30 * 1000, // 30 segundos
    refetchInterval: 60 * 1000, // 1 minuto
  });
};

/**
 * Hook para obtener un stream específico
 */
export const useStream = (streamId: string | undefined) => {
  return useQuery({
    queryKey: streamKeys.detail(streamId || ''),
    queryFn: () => streamApi.getStreamById(streamId!),
    enabled: !!streamId,
  });
};

/**
 * Hook para obtener estadísticas de un stream
 */
export const useStreamStats = (streamId: string | undefined) => {
  return useQuery({
    queryKey: streamKeys.stats(streamId || ''),
    queryFn: () => streamApi.getStreamStats(streamId!),
    enabled: !!streamId,
    refetchInterval: 10 * 1000, // 10 segundos para streams activos
  });
};

/**
 * Hook para obtener streams de un canal
 */
export const useChannelStreams = (channelId: string | undefined, query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: streamKeys.channel(channelId || '', query),
    queryFn: () => streamApi.getChannelStreams(channelId!, query),
    enabled: !!channelId,
  });
};

/**
 * Hook para obtener mis streams
 */
export const useMyStreams = (query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: streamKeys.myStreams(query),
    queryFn: () => streamApi.getMyStreams(query),
  });
};

/**
 * Hook para obtener analytics de un stream
 */
export const useStreamAnalytics = (streamId: string | undefined) => {
  return useQuery({
    queryKey: streamKeys.analytics(streamId || ''),
    queryFn: () => streamApi.getStreamAnalytics(streamId!),
    enabled: !!streamId,
  });
};

/**
 * Hook para obtener la salud de un stream
 */
export const useStreamHealth = (streamId: string | undefined, enabled: boolean = true) => {
  return useQuery({
    queryKey: streamKeys.health(streamId || ''),
    queryFn: () => streamApi.getStreamHealth(streamId!),
    enabled: !!streamId && enabled,
    refetchInterval: 5 * 1000, // 5 segundos
  });
};

/**
 * Hook para obtener la stream key
 */
export const useStreamKey = (streamId: string | undefined) => {
  return useQuery({
    queryKey: streamKeys.key(streamId || ''),
    queryFn: () => streamApi.getStreamKey(streamId!),
    enabled: !!streamId,
    staleTime: Infinity, // No refetch automático por seguridad
  });
};

// ============ ADMIN QUERIES ============

/**
 * Hook para obtener streams (admin)
 */
export const useAdminStreams = (query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: streamKeys.admin(query),
    queryFn: () => streamApi.getAdminStreams(query),
  });
};

// ============ MUTATIONS ============

/**
 * Hook para crear un stream
 */
export const useCreateStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStreamDto) => streamApi.createStream(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: streamKeys.lists() });
      queryClient.invalidateQueries({ queryKey: streamKeys.myStreams() });
    },
  });
};

/**
 * Hook para programar un stream
 */
export const useScheduleStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ScheduleStreamDto) => streamApi.scheduleStream(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: streamKeys.scheduled() });
      queryClient.invalidateQueries({ queryKey: streamKeys.myStreams() });
      queryClient.invalidateQueries({ queryKey: streamKeys.platform() });
    },
  });
};

/**
 * Hook para actualizar un stream
 */
export const useUpdateStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ streamId, data }: { streamId: string; data: UpdateStreamDto }) =>
      streamApi.updateStream(streamId, data),
    onSuccess: (_, { streamId }) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.lists() });
    },
  });
};

/**
 * Hook para eliminar un stream
 */
export const useDeleteStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.deleteStream(streamId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: streamKeys.all });
    },
  });
};

// ============ STREAM KEY MUTATIONS ============

/**
 * Hook para generar stream key
 */
export const useGenerateStreamKey = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.generateStreamKey(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.key(streamId) });
    },
  });
};

/**
 * Hook para revocar stream key
 */
export const useRevokeStreamKey = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.revokeStreamKey(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.key(streamId) });
    },
  });
};

// ============ STREAM LIFECYCLE MUTATIONS ============

/**
 * Hook para iniciar un stream
 */
export const useStartStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.startStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.live() });
      queryClient.invalidateQueries({ queryKey: streamKeys.platform() });
    },
  });
};

/**
 * Hook para finalizar un stream
 */
export const useEndStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ streamId, reason }: { streamId: string; reason?: string }) =>
      streamApi.endStream(streamId, reason),
    onSuccess: (_, { streamId }) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.live() });
      queryClient.invalidateQueries({ queryKey: streamKeys.platform() });
      queryClient.invalidateQueries({ queryKey: streamKeys.lists() });
    },
  });
};

/**
 * Hook para pausar un stream
 */
export const usePauseStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.pauseStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
    },
  });
};

/**
 * Hook para reanudar un stream
 */
export const useResumeStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.resumeStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
    },
  });
};

// ============ INTERACTION MUTATIONS ============

/**
 * Hook para dar/quitar like
 */
export const useLikeStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.likeStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.stats(streamId) });
    },
  });
};

export const useUnlikeStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.unlikeStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.stats(streamId) });
    },
  });
};

/**
 * Hook para dar/quitar dislike
 */
export const useDislikeStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.dislikeStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.stats(streamId) });
    },
  });
};

export const useUndislikeStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.undislikeStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.stats(streamId) });
    },
  });
};

// ============ ADMIN MUTATIONS ============

/**
 * Hook para actualizar estado (Admin)
 */
export const useUpdateStreamStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ streamId, data }: { streamId: string; data: UpdateStreamStatusDto }) =>
      streamApi.updateStreamStatus(streamId, data),
    onSuccess: (_, { streamId }) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.live() });
      queryClient.invalidateQueries({ queryKey: streamKeys.admin() });
    },
  });
};

/**
 * Hook para eliminar permanentemente (Admin)
 */
export const usePermanentlyDeleteStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.permanentlyDeleteStream(streamId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: streamKeys.all });
    },
  });
};

/**
 * Hook para restaurar stream (Admin)
 */
export const useRestoreStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => streamApi.restoreStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: streamKeys.detail(streamId) });
      queryClient.invalidateQueries({ queryKey: streamKeys.admin() });
    },
  });
};

/**
 * Hook para finalizar múltiples streams (Admin)
 */
export const useBulkEndStreams = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ streamIds, reason }: { streamIds: string[]; reason?: string }) =>
      streamApi.bulkEndStreams(streamIds, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: streamKeys.all });
    },
  });
};
