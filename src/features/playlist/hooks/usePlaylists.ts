// ============================================================================
// Playlists Hooks - Re-export from main hooks
// ============================================================================

export {
  // Query Keys
  playlistKeys,
  
  // Public Queries
  usePlaylists,
  usePopularPlaylists,
  usePlaylistsStats,
  usePlaylist,
  usePlaylistVideos,
  useUserPlaylists,
  
  // Authenticated Queries
  useMyPlaylists,
  useMyPlaylistStats,
  
  // Mutations - CRUD
  useCreatePlaylist,
  useUpdatePlaylist,
  useUpdatePlaylistVisibility,
  useDeletePlaylist,
  
  // Mutations - Video Management
  useAddVideoToPlaylist,
  useAddMultipleVideosToPlaylist,
  useRemoveVideoFromPlaylist,
  useReorderVideo,
  useBulkReorderVideos,
  
  // Mutations - Copy
  useCopyPlaylist,
  
  // Admin
  useAdminPlaylists,
  useAdminDeletePlaylist,
} from '@/hooks/usePlaylist';
