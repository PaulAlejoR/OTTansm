/**
 * useVideo Hook
 * Hook personalizado para manejo de videos con React Query
 */

'use client';

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { videoService } from '@/services/video';
import type {
  Video,
  VideoSummary,
  VideoQueryDto,
  CreateVideoDto,
  UpdateVideoDto,
  TrendingVideosDto,
  VideoStats,
  VideoForPlayer,
  PaginatedVideosResponse,
  PublishVideoDto,
} from '@/types/video.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const videoKeys = {
  all: ['videos'] as const,
  lists: () => [...videoKeys.all, 'list'] as const,
  list: (filters: VideoQueryDto) => [...videoKeys.lists(), filters] as const,
  trending: (params?: TrendingVideosDto) => [...videoKeys.all, 'trending', params] as const,
  search: (query: string, params?: Record<string, unknown>) =>
    [...videoKeys.all, 'search', query, params] as const,
  details: () => [...videoKeys.all, 'detail'] as const,
  detail: (id: string) => [...videoKeys.details(), id] as const,
  player: (id: string) => [...videoKeys.all, 'player', id] as const,
  related: (id: string) => [...videoKeys.all, 'related', id] as const,
  stats: (id: string) => [...videoKeys.all, 'stats', id] as const,
  rating: (id: string) => [...videoKeys.all, 'rating', id] as const,
  channel: (channelId: string, params?: VideoQueryDto) =>
    [...videoKeys.all, 'channel', channelId, params] as const,
  myVideos: (params?: VideoQueryDto) => [...videoKeys.all, 'my', params] as const,
};

// ============================================================================
// HELPERS
// ============================================================================

/**
 * Validar si un ID o slug es válido
 */
const isValidIdOrSlug = (value: string | undefined | null): boolean => {
  return !!value && value !== 'null' && value !== 'undefined' && value.trim() !== '';
};

// ============================================================================
// HOOKS DE CONSULTA
// ============================================================================

/**
 * Hook para obtener lista de videos con paginación
 */
export function useVideos(params?: VideoQueryDto) {
  return useQuery({
    queryKey: videoKeys.list(params || {}),
    queryFn: () => videoService.getVideos(params, { useCache: false }),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener videos con scroll infinito
 */
export function useInfiniteVideos(params?: Omit<VideoQueryDto, 'page'>) {
  return useInfiniteQuery({
    queryKey: videoKeys.list(params || {}),
    queryFn: ({ pageParam = 1 }) =>
      videoService.getVideos({ ...params, page: pageParam }, { useCache: false }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}

/**
 * Hook para obtener videos en tendencia
 */
export function useTrendingVideos(params?: TrendingVideosDto) {
  return useQuery({
    queryKey: videoKeys.trending(params),
    queryFn: () => videoService.getTrendingVideos(params),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para buscar videos
 */
export function useSearchVideos(query: string, params?: Omit<VideoQueryDto, 'search'>) {
  return useQuery({
    queryKey: videoKeys.search(query, params),
    queryFn: () => videoService.searchVideos(query, params),
    enabled: query.length > 0,
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener un video específico
 */
export function useVideo(idOrSlug: string) {
  return useQuery({
    queryKey: videoKeys.detail(idOrSlug),
    queryFn: () => videoService.getVideo(idOrSlug),
    enabled: isValidIdOrSlug(idOrSlug),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener video por slug
 */
export function useVideoBySlug(slug: string) {
  return useQuery({
    queryKey: videoKeys.detail(slug),
    queryFn: () => videoService.getVideoBySlug(slug),
    enabled: isValidIdOrSlug(slug),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener video preparado para el player
 */
export function useVideoPlayer(id: string) {
  return useQuery({
    queryKey: videoKeys.player(id),
    queryFn: () => videoService.getVideoForPlayer(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para obtener videos relacionados
 */
export function useRelatedVideos(videoId: string, limit: number = 10) {
  return useQuery({
    queryKey: videoKeys.related(videoId),
    queryFn: () => videoService.getRelatedVideos(videoId, limit),
    enabled: !!videoId,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener estadísticas del video
 */
export function useVideoStats(id: string) {
  return useQuery({
    queryKey: videoKeys.stats(id),
    queryFn: () => videoService.getStats(id),
    enabled: !!id,
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener calificación del usuario
 */
export function useUserVideoRating(id: string) {
  return useQuery({
    queryKey: videoKeys.rating(id),
    queryFn: () => videoService.getUserRating(id),
    enabled: !!id,
  });
}

/**
 * Hook para obtener videos de un canal
 */
export function useChannelVideos(channelId: string, params?: VideoQueryDto) {
  return useQuery({
    queryKey: videoKeys.channel(channelId, params),
    queryFn: () => videoService.getChannelVideos(channelId, params),
    enabled: !!channelId,
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener mis videos
 */
export function useMyVideos(params?: VideoQueryDto) {
  return useQuery({
    queryKey: videoKeys.myVideos(params),
    queryFn: () => videoService.getMyVideos(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

// ============================================================================
// HOOKS DE MUTACIÓN
// ============================================================================

/**
 * Hook para crear video
 */
export function useCreateVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateVideoDto) => videoService.createVideo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: videoKeys.myVideos() });
    },
  });
}

/**
 * Hook para subir video con progreso
 */
export function useUploadVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      file,
      metadata,
      onProgress,
    }: {
      file: File;
      metadata: Omit<CreateVideoDto, 'url'>;
      onProgress?: (progress: number) => void;
    }) => videoService.uploadVideo(file, metadata, onProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: videoKeys.myVideos() });
    },
  });
}

/**
 * Hook para actualizar video
 */
export function useUpdateVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateVideoDto }) =>
      videoService.updateVideo(id, data),
    onSuccess: (video) => {
      queryClient.invalidateQueries({ queryKey: videoKeys.detail(video.id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
    },
  });
}

/**
 * Hook para publicar video
 */
export function usePublishVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, options }: { id: string; options?: PublishVideoDto }) =>
      videoService.publishVideo(id, options),
    onSuccess: (video) => {
      queryClient.invalidateQueries({ queryKey: videoKeys.detail(video.id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: videoKeys.trending() });
    },
  });
}

/**
 * Hook para despublicar video
 */
export function useUnpublishVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => videoService.unpublishVideo(id),
    onSuccess: (video) => {
      queryClient.invalidateQueries({ queryKey: videoKeys.detail(video.id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
    },
  });
}

/**
 * Hook para dar like/dislike
 */
export function useRateVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, rating }: { id: string; rating: 1 | -1 | 0 }) => {
      if (rating === 1) return videoService.likeVideo(id);
      if (rating === -1) return videoService.dislikeVideo(id);
      return videoService.removeRating(id);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: videoKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.rating(id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.stats(id) });
    },
  });
}

/**
 * Hook para registrar vista
 */
export function useRecordView() {
  return useMutation({
    mutationFn: ({ id, unique = true }: { id: string; unique?: boolean }) =>
      videoService.recordView(id, unique),
  });
}

/**
 * Hook para eliminar video
 */
export function useDeleteVideo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, permanent = false }: { id: string; permanent?: boolean }) =>
      permanent ? videoService.permanentlyDeleteVideo(id) : videoService.deleteVideo(id),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: videoKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: videoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: videoKeys.myVideos() });
    },
  });
}

// ============================================================================
// HOOK COMBINADO
// ============================================================================

/**
 * Hook principal que combina todas las funcionalidades de video
 */
export function useVideoActions(videoId?: string) {
  const queryClient = useQueryClient();

  const video = useVideo(videoId || '');
  const stats = useVideoStats(videoId || '');
  const userRating = useUserVideoRating(videoId || '');
  const related = useRelatedVideos(videoId || '');

  const rateMutation = useRateVideo();
  const recordViewMutation = useRecordView();
  const updateMutation = useUpdateVideo();
  const deleteMutation = useDeleteVideo();

  return {
    // Datos
    video: video.data,
    stats: stats.data,
    userRating: userRating.data,
    relatedVideos: related.data,

    // Estados de carga
    isLoading: video.isLoading,
    isStatsLoading: stats.isLoading,
    isRelatedLoading: related.isLoading,

    // Errores
    error: video.error,
    statsError: stats.error,

    // Acciones
    like: () => videoId && rateMutation.mutate({ id: videoId, rating: 1 }),
    dislike: () => videoId && rateMutation.mutate({ id: videoId, rating: -1 }),
    removeRating: () => videoId && rateMutation.mutate({ id: videoId, rating: 0 }),
    recordView: (unique = true) => videoId && recordViewMutation.mutate({ id: videoId, unique }),
    update: (data: UpdateVideoDto) => videoId && updateMutation.mutate({ id: videoId, data }),
    delete: (permanent = false) => videoId && deleteMutation.mutate({ id: videoId, permanent }),

    // Estados de mutación
    isRating: rateMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,

    // Refetch
    refetch: () => {
      video.refetch();
      stats.refetch();
      userRating.refetch();
    },

    // Invalidar caché
    invalidate: () => {
      if (videoId) {
        queryClient.invalidateQueries({ queryKey: videoKeys.detail(videoId) });
      }
    },
  };
}

// ============================================================================
// UTILIDADES
// ============================================================================

/**
 * Prefetch video para navegación optimizada
 */
export function usePrefetchVideo() {
  const queryClient = useQueryClient();

  return (idOrSlug: string) => {
    queryClient.prefetchQuery({
      queryKey: videoKeys.detail(idOrSlug),
      queryFn: () => videoService.getVideo(idOrSlug),
      staleTime: 1000 * 60 * 5,
    });
  };
}

/**
 * Formatear duración
 */
export function useFormatDuration() {
  return (seconds: number) => videoService.formatDuration(seconds);
}

/**
 * Formatear vistas
 */
export function useFormatViews() {
  return (views: number) => videoService.formatViews(views);
}
