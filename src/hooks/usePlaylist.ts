// ============================================================================
// Playlist React Query Hooks - Based on PLAYLIST.md documentation
// ============================================================================

import { useQuery, useMutation, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import {
  getPlaylists,
  getPopularPlaylists,
  getPlaylistsStats,
  getPlaylistById,
  getPlaylistVideos,
  getUserPublicPlaylists,
  getMyPlaylists,
  getMyPlaylistStats,
  createPlaylist,
  updatePlaylist,
  updatePlaylistVisibility,
  deletePlaylist,
  addVideoToPlaylist,
  addMultipleVideosToPlaylist,
  removeVideoFromPlaylist,
  reorderVideo,
  bulkReorderVideos,
  copyPlaylist,
  adminGetAllPlaylists,
  adminDeletePlaylist,
} from '@/services/playlist/playlist.api';

import type {
  IPlaylistResponse,
  IPaginatedPlaylists,
  IPaginatedPlaylistVideos,
  IPlaylistStats,
  IAddVideoResult,
  IAddMultipleVideosResult,
  IRemoveVideoResult,
  IReorderResult,
  IVisibilityResult,
  ICreatePlaylistDto,
  IUpdatePlaylistDto,
  IUpdateVisibilityDto,
  IAddVideoToPlaylistDto,
  IAddMultipleVideosDto,
  IReorderVideoDto,
  IBulkReorderVideosDto,
  ICopyPlaylistDto,
  IPlaylistQueryDto,
  IUserPlaylistsQueryDto,
  IPlaylistVideosQueryDto,
  IPopularPlaylistsQueryDto,
} from '@/types/playlist.types';

// ============================================================================
// Query Keys
// ============================================================================

export const playlistKeys = {
  all: ['playlists'] as const,
  lists: () => [...playlistKeys.all, 'list'] as const,
  list: (filters: IPlaylistQueryDto) => [...playlistKeys.lists(), filters] as const,
  details: () => [...playlistKeys.all, 'detail'] as const,
  detail: (id: string) => [...playlistKeys.details(), id] as const,
  videos: (playlistId: string, filters?: IPlaylistVideosQueryDto) => 
    [...playlistKeys.detail(playlistId), 'videos', filters] as const,
  popular: (filters?: IPopularPlaylistsQueryDto) => [...playlistKeys.all, 'popular', filters] as const,
  stats: () => [...playlistKeys.all, 'stats'] as const,
  userPlaylists: (userId: string, filters?: IUserPlaylistsQueryDto) => 
    [...playlistKeys.all, 'user', userId, filters] as const,
  myPlaylists: (filters?: IUserPlaylistsQueryDto) => [...playlistKeys.all, 'me', filters] as const,
  myStats: () => [...playlistKeys.all, 'me', 'stats'] as const,
  admin: () => [...playlistKeys.all, 'admin'] as const,
  adminList: (filters: IPlaylistQueryDto) => [...playlistKeys.admin(), 'list', filters] as const,
};

// ============================================================================
// PUBLIC QUERIES
// ============================================================================

/**
 * Hook para obtener playlists públicas con filtros
 */
export function usePlaylists(
  query: IPlaylistQueryDto = {},
  options?: Omit<UseQueryOptions<IPaginatedPlaylists>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.list(query),
    queryFn: () => getPlaylists(query),
    ...options,
  });
}

/**
 * Hook para obtener playlists populares
 */
export function usePopularPlaylists(
  query: IPopularPlaylistsQueryDto = {},
  options?: Omit<UseQueryOptions<IPlaylistResponse[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.popular(query),
    queryFn: () => getPopularPlaylists(query),
    ...options,
  });
}

/**
 * Hook para obtener estadísticas globales de playlists
 */
export function usePlaylistsStats(
  options?: Omit<UseQueryOptions<IPlaylistStats>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.stats(),
    queryFn: getPlaylistsStats,
    staleTime: 5 * 60 * 1000, // 5 minutos
    ...options,
  });
}

/**
 * Hook para obtener una playlist por ID
 */
export function usePlaylist(
  id: string,
  options?: Omit<UseQueryOptions<IPlaylistResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.detail(id),
    queryFn: () => getPlaylistById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para obtener videos de una playlist
 */
export function usePlaylistVideos(
  playlistId: string,
  query: IPlaylistVideosQueryDto = {},
  options?: Omit<UseQueryOptions<IPaginatedPlaylistVideos>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.videos(playlistId, query),
    queryFn: () => getPlaylistVideos(playlistId, query),
    enabled: !!playlistId,
    ...options,
  });
}

/**
 * Hook para obtener playlists públicas de un usuario
 */
export function useUserPlaylists(
  userId: string,
  query: IUserPlaylistsQueryDto = {},
  options?: Omit<UseQueryOptions<IPaginatedPlaylists>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.userPlaylists(userId, query),
    queryFn: () => getUserPublicPlaylists(userId, query),
    enabled: !!userId,
    ...options,
  });
}

// ============================================================================
// AUTHENTICATED QUERIES
// ============================================================================

/**
 * Hook para obtener mis playlists
 */
export function useMyPlaylists(
  query: IUserPlaylistsQueryDto = {},
  options?: Omit<UseQueryOptions<IPaginatedPlaylists>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.myPlaylists(query),
    queryFn: () => getMyPlaylists(query),
    ...options,
  });
}

/**
 * Hook para obtener mis estadísticas de playlists
 */
export function useMyPlaylistStats(
  options?: Omit<UseQueryOptions<IPlaylistStats>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.myStats(),
    queryFn: getMyPlaylistStats,
    ...options,
  });
}

// ============================================================================
// MUTATIONS - PLAYLIST CRUD
// ============================================================================

/**
 * Hook para crear playlist
 */
export function useCreatePlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<IPlaylistResponse, Error, ICreatePlaylistDto>({
    mutationFn: createPlaylist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myPlaylists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myStats() });
    },
  });
}

/**
 * Hook para actualizar playlist
 */
export function useUpdatePlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IPlaylistResponse,
    Error,
    { id: string; data: IUpdatePlaylistDto }
  >({
    mutationFn: ({ id, data }) => updatePlaylist(id, data),
    onSuccess: (data) => {
      queryClient.setQueryData(playlistKeys.detail(data.id), data);
      queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myPlaylists() });
    },
  });
}

/**
 * Hook para cambiar visibilidad de playlist
 */
export function useUpdatePlaylistVisibility() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IVisibilityResult,
    Error,
    { id: string; data: IUpdateVisibilityDto }
  >({
    mutationFn: ({ id, data }) => updatePlaylistVisibility(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: playlistKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myPlaylists() });
    },
  });
}

/**
 * Hook para eliminar playlist
 */
export function useDeletePlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<{ message: string }, Error, string>({
    mutationFn: deletePlaylist,
    onSuccess: (_, deletedId) => {
      queryClient.removeQueries({ queryKey: playlistKeys.detail(deletedId) });
      queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myPlaylists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myStats() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.stats() });
    },
  });
}

// ============================================================================
// MUTATIONS - VIDEO MANAGEMENT
// ============================================================================

/**
 * Hook para agregar video a playlist
 */
export function useAddVideoToPlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IAddVideoResult,
    Error,
    { playlistId: string; data: IAddVideoToPlaylistDto }
  >({
    mutationFn: ({ playlistId, data }) => addVideoToPlaylist(playlistId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.videos(variables.playlistId) 
      });
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.detail(variables.playlistId) 
      });
    },
  });
}

/**
 * Hook para agregar múltiples videos a playlist
 */
export function useAddMultipleVideosToPlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IAddMultipleVideosResult,
    Error,
    { playlistId: string; data: IAddMultipleVideosDto }
  >({
    mutationFn: ({ playlistId, data }) => addMultipleVideosToPlaylist(playlistId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.videos(variables.playlistId) 
      });
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.detail(variables.playlistId) 
      });
    },
  });
}

/**
 * Hook para eliminar video de playlist
 */
export function useRemoveVideoFromPlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IRemoveVideoResult,
    Error,
    { playlistId: string; videoId: string }
  >({
    mutationFn: ({ playlistId, videoId }) => removeVideoFromPlaylist(playlistId, videoId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.videos(variables.playlistId) 
      });
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.detail(variables.playlistId) 
      });
    },
  });
}

/**
 * Hook para reordenar un video en playlist
 */
export function useReorderVideo() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IReorderResult,
    Error,
    { playlistId: string; data: IReorderVideoDto }
  >({
    mutationFn: ({ playlistId, data }) => reorderVideo(playlistId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.videos(variables.playlistId) 
      });
    },
  });
}

/**
 * Hook para reordenar múltiples videos en playlist
 */
export function useBulkReorderVideos() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IReorderResult,
    Error,
    { playlistId: string; data: IBulkReorderVideosDto }
  >({
    mutationFn: ({ playlistId, data }) => bulkReorderVideos(playlistId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: playlistKeys.videos(variables.playlistId) 
      });
    },
  });
}

// ============================================================================
// MUTATIONS - COPY
// ============================================================================

/**
 * Hook para copiar una playlist
 */
export function useCopyPlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<
    IPlaylistResponse,
    Error,
    { playlistId: string; data?: ICopyPlaylistDto }
  >({
    mutationFn: ({ playlistId, data }) => copyPlaylist(playlistId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: playlistKeys.myPlaylists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.myStats() });
    },
  });
}

// ============================================================================
// ADMIN QUERIES & MUTATIONS
// ============================================================================

/**
 * Hook para obtener todas las playlists (admin)
 */
export function useAdminPlaylists(
  query: IPlaylistQueryDto = {},
  options?: Omit<UseQueryOptions<IPaginatedPlaylists>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: playlistKeys.adminList(query),
    queryFn: () => adminGetAllPlaylists(query),
    ...options,
  });
}

/**
 * Hook para eliminar cualquier playlist (admin)
 */
export function useAdminDeletePlaylist() {
  const queryClient = useQueryClient();
  
  return useMutation<{ message: string }, Error, string>({
    mutationFn: adminDeletePlaylist,
    onSuccess: (_, deletedId) => {
      queryClient.removeQueries({ queryKey: playlistKeys.detail(deletedId) });
      queryClient.invalidateQueries({ queryKey: playlistKeys.admin() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
      queryClient.invalidateQueries({ queryKey: playlistKeys.stats() });
    },
  });
}
