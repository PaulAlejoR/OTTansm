// ============================================================================
// Playlist Service - Business Logic Layer
// ============================================================================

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
} from './playlist.api';

import type {
  IPlaylistResponse,
  IPaginatedPlaylists,
  IPaginatedPlaylistVideos,
  IPlaylistStats,
  ICreatePlaylistDto,
  IUpdatePlaylistDto,
  IPlaylistQueryDto,
  IUserPlaylistsQueryDto,
  IPlaylistVideosQueryDto,
  IPopularPlaylistsQueryDto,
  IAddVideoToPlaylistDto,
  IAddMultipleVideosDto,
  IReorderVideoDto,
  IBulkReorderVideosDto,
  ICopyPlaylistDto,
  IUpdateVisibilityDto,
} from '@/types/playlist.types';

// ============================================================================
// Playlist Service Class
// ============================================================================

class PlaylistService {
  // ========================================
  // Public Methods
  // ========================================
  
  /**
   * Obtener playlists públicas con filtros
   */
  async getPlaylists(query: IPlaylistQueryDto = {}): Promise<IPaginatedPlaylists> {
    return getPlaylists(query);
  }

  /**
   * Obtener playlists populares
   */
  async getPopularPlaylists(query: IPopularPlaylistsQueryDto = {}): Promise<IPlaylistResponse[]> {
    return getPopularPlaylists(query);
  }

  /**
   * Obtener estadísticas globales
   */
  async getStats(): Promise<IPlaylistStats> {
    return getPlaylistsStats();
  }

  /**
   * Obtener playlist por ID
   */
  async getById(id: string): Promise<IPlaylistResponse> {
    return getPlaylistById(id);
  }

  /**
   * Obtener videos de una playlist
   */
  async getVideos(playlistId: string, query: IPlaylistVideosQueryDto = {}): Promise<IPaginatedPlaylistVideos> {
    return getPlaylistVideos(playlistId, query);
  }

  /**
   * Obtener playlists públicas de un usuario
   */
  async getUserPlaylists(userId: string, query: IUserPlaylistsQueryDto = {}): Promise<IPaginatedPlaylists> {
    return getUserPublicPlaylists(userId, query);
  }

  // ========================================
  // Authenticated Methods
  // ========================================

  /**
   * Obtener playlists del usuario autenticado
   */
  async getMyPlaylists(query: IUserPlaylistsQueryDto = {}): Promise<IPaginatedPlaylists> {
    return getMyPlaylists(query);
  }

  /**
   * Obtener estadísticas del usuario autenticado
   */
  async getMyStats(): Promise<IPlaylistStats> {
    return getMyPlaylistStats();
  }

  /**
   * Crear nueva playlist
   */
  async create(data: ICreatePlaylistDto): Promise<IPlaylistResponse> {
    return createPlaylist(data);
  }

  /**
   * Actualizar playlist
   */
  async update(id: string, data: IUpdatePlaylistDto): Promise<IPlaylistResponse> {
    return updatePlaylist(id, data);
  }

  /**
   * Cambiar visibilidad de playlist
   */
  async updateVisibility(id: string, data: IUpdateVisibilityDto) {
    return updatePlaylistVisibility(id, data);
  }

  /**
   * Eliminar playlist
   */
  async delete(id: string): Promise<{ message: string }> {
    return deletePlaylist(id);
  }

  // ========================================
  // Video Management
  // ========================================

  /**
   * Agregar video a playlist
   */
  async addVideo(playlistId: string, data: IAddVideoToPlaylistDto) {
    return addVideoToPlaylist(playlistId, data);
  }

  /**
   * Agregar múltiples videos a playlist
   */
  async addMultipleVideos(playlistId: string, data: IAddMultipleVideosDto) {
    return addMultipleVideosToPlaylist(playlistId, data);
  }

  /**
   * Eliminar video de playlist
   */
  async removeVideo(playlistId: string, videoId: string) {
    return removeVideoFromPlaylist(playlistId, videoId);
  }

  /**
   * Reordenar video en playlist
   */
  async reorderVideo(playlistId: string, data: IReorderVideoDto) {
    return reorderVideo(playlistId, data);
  }

  /**
   * Reordenar múltiples videos
   */
  async bulkReorder(playlistId: string, data: IBulkReorderVideosDto) {
    return bulkReorderVideos(playlistId, data);
  }

  // ========================================
  // Copy
  // ========================================

  /**
   * Copiar playlist
   */
  async copy(playlistId: string, data: ICopyPlaylistDto = {}): Promise<IPlaylistResponse> {
    return copyPlaylist(playlistId, data);
  }

  // ========================================
  // Admin Methods
  // ========================================

  /**
   * [Admin] Obtener todas las playlists
   */
  async adminGetAll(query: IPlaylistQueryDto = {}): Promise<IPaginatedPlaylists> {
    return adminGetAllPlaylists(query);
  }

  /**
   * [Admin] Eliminar cualquier playlist
   */
  async adminDelete(id: string): Promise<{ message: string }> {
    return adminDeletePlaylist(id);
  }

  // ========================================
  // Utility Methods
  // ========================================

  /**
   * Calcular duración total de una playlist
   */
  calculateTotalDuration(videos: Array<{ video?: { duration?: number } }>): number {
    return videos.reduce((total, item) => total + (item.video?.duration || 0), 0);
  }

  /**
   * Formatear duración en formato legible
   */
  formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Generar nombre para copia
   */
  generateCopyName(originalName: string): string {
    return `Copia de ${originalName}`;
  }
}

// Export singleton instance
export const playlistService = new PlaylistService();
export default playlistService;
