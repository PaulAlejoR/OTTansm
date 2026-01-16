import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  VideoQueryDto,
  CreateVideoDto,
  UpdateVideoDto,
  StreamQueryDto,
  CreateStreamDto,
  ChannelQueryDto,
  CategoryQueryDto,
  CreateCategoryDto,
  PlaylistQueryDto,
} from '@/types/content.types';
import * as contentApi from '@/services/content/content.api';

// ============ QUERY KEYS ============

export const contentKeys = {
  all: ['content'] as const,
  stats: () => [...contentKeys.all, 'stats'] as const,
  // Videos
  videos: (query?: VideoQueryDto) => [...contentKeys.all, 'videos', query] as const,
  video: (id: string) => [...contentKeys.all, 'video', id] as const,
  // Streams
  streams: (query?: StreamQueryDto) => [...contentKeys.all, 'streams', query] as const,
  activeStreams: () => [...contentKeys.all, 'streams', 'active'] as const,
  stream: (id: string) => [...contentKeys.all, 'stream', id] as const,
  // Channels
  channels: (query?: ChannelQueryDto) => [...contentKeys.all, 'channels', query] as const,
  channel: (id: string) => [...contentKeys.all, 'channel', id] as const,
  // Categories
  categories: (query?: CategoryQueryDto) => [...contentKeys.all, 'categories', query] as const,
  category: (id: string) => [...contentKeys.all, 'category', id] as const,
  // Playlists
  playlists: (query?: PlaylistQueryDto) => [...contentKeys.all, 'playlists', query] as const,
  playlist: (id: string) => [...contentKeys.all, 'playlist', id] as const,
};

// ============ STATS ============

/**
 * Hook para obtener estadísticas de contenido
 */
export const useContentStats = () => {
  return useQuery({
    queryKey: contentKeys.stats(),
    queryFn: contentApi.getContentStats,
    staleTime: 60 * 1000, // 1 minuto
  });
};

// ============ VIDEOS ============

/**
 * Hook para obtener lista de videos
 */
export const useVideos = (query: VideoQueryDto = {}) => {
  return useQuery({
    queryKey: contentKeys.videos(query),
    queryFn: () => contentApi.getVideos(query),
  });
};

/**
 * Hook para obtener un video específico
 */
export const useVideo = (videoId: string | undefined) => {
  return useQuery({
    queryKey: contentKeys.video(videoId || ''),
    queryFn: () => contentApi.getVideoById(videoId!),
    enabled: !!videoId,
  });
};

/**
 * Hook para crear un video
 */
export const useCreateVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateVideoDto) => contentApi.createVideo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.videos() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

/**
 * Hook para actualizar un video
 */
export const useUpdateVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ videoId, data }: { videoId: string; data: UpdateVideoDto }) =>
      contentApi.updateVideo(videoId, data),
    onSuccess: (_, { videoId }) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.video(videoId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.videos() });
    },
  });
};

/**
 * Hook para eliminar un video
 */
export const useDeleteVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) => contentApi.deleteVideo(videoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.videos() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

/**
 * Hook para publicar un video
 */
export const usePublishVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) => contentApi.publishVideo(videoId),
    onSuccess: (_, videoId) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.video(videoId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.videos() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

/**
 * Hook para despublicar un video
 */
export const useUnpublishVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) => contentApi.unpublishVideo(videoId),
    onSuccess: (_, videoId) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.video(videoId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.videos() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

// ============ STREAMS ============

/**
 * Hook para obtener lista de streams
 */
export const useStreams = (query: StreamQueryDto = {}) => {
  return useQuery({
    queryKey: contentKeys.streams(query),
    queryFn: () => contentApi.getStreams(query),
  });
};

/**
 * Hook para obtener streams activos
 */
export const useActiveStreams = () => {
  return useQuery({
    queryKey: contentKeys.activeStreams(),
    queryFn: contentApi.getActiveStreams,
    refetchInterval: 30 * 1000, // Refetch cada 30 segundos
  });
};

/**
 * Hook para obtener un stream específico
 */
export const useStream = (streamId: string | undefined) => {
  return useQuery({
    queryKey: contentKeys.stream(streamId || ''),
    queryFn: () => contentApi.getStreamById(streamId!),
    enabled: !!streamId,
  });
};

/**
 * Hook para crear un stream
 */
export const useCreateStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStreamDto) => contentApi.createStream(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.streams() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

/**
 * Hook para terminar un stream
 */
export const useEndStream = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (streamId: string) => contentApi.endStream(streamId),
    onSuccess: (_, streamId) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.stream(streamId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.streams() });
      queryClient.invalidateQueries({ queryKey: contentKeys.activeStreams() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

// ============ CHANNELS ============

/**
 * Hook para obtener lista de canales
 */
export const useChannels = (query: ChannelQueryDto = {}) => {
  return useQuery({
    queryKey: contentKeys.channels(query),
    queryFn: () => contentApi.getChannels(query),
  });
};

/**
 * Hook para obtener un canal específico
 */
export const useChannel = (channelId: string | undefined) => {
  return useQuery({
    queryKey: contentKeys.channel(channelId || ''),
    queryFn: () => contentApi.getChannelById(channelId!),
    enabled: !!channelId,
  });
};

/**
 * Hook para verificar un canal
 */
export const useVerifyChannel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (channelId: string) => contentApi.verifyChannel(channelId),
    onSuccess: (_, channelId) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.channel(channelId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.channels() });
    },
  });
};

// ============ CATEGORIES ============

/**
 * Hook para obtener lista de categorías
 */
export const useCategories = (query: CategoryQueryDto = {}) => {
  return useQuery({
    queryKey: contentKeys.categories(query),
    queryFn: () => contentApi.getCategories(query),
  });
};

/**
 * Hook para obtener una categoría específica
 */
export const useCategory = (categoryId: string | undefined) => {
  return useQuery({
    queryKey: contentKeys.category(categoryId || ''),
    queryFn: () => contentApi.getCategoryById(categoryId!),
    enabled: !!categoryId,
  });
};

/**
 * Hook para crear una categoría
 */
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCategoryDto) => contentApi.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.categories() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

/**
 * Hook para actualizar una categoría
 */
export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId, data }: { categoryId: string; data: Partial<CreateCategoryDto> }) =>
      contentApi.updateCategory(categoryId, data),
    onSuccess: (_, { categoryId }) => {
      queryClient.invalidateQueries({ queryKey: contentKeys.category(categoryId) });
      queryClient.invalidateQueries({ queryKey: contentKeys.categories() });
    },
  });
};

/**
 * Hook para eliminar una categoría
 */
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (categoryId: string) => contentApi.deleteCategory(categoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.categories() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};

// ============ PLAYLISTS ============

/**
 * Hook para obtener lista de playlists
 */
export const usePlaylists = (query: PlaylistQueryDto = {}) => {
  return useQuery({
    queryKey: contentKeys.playlists(query),
    queryFn: () => contentApi.getPlaylists(query),
  });
};

/**
 * Hook para obtener una playlist específica
 */
export const usePlaylist = (playlistId: string | undefined) => {
  return useQuery({
    queryKey: contentKeys.playlist(playlistId || ''),
    queryFn: () => contentApi.getPlaylistById(playlistId!),
    enabled: !!playlistId,
  });
};

/**
 * Hook para eliminar una playlist
 */
export const useDeletePlaylist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (playlistId: string) => contentApi.deletePlaylist(playlistId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentKeys.playlists() });
      queryClient.invalidateQueries({ queryKey: contentKeys.stats() });
    },
  });
};
