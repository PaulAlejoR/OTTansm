// ============================================================================
// Playlist API Service - Based on PLAYLIST.md documentation
// ============================================================================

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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============================================================================
// Helper Functions
// ============================================================================

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `HTTP Error: ${response.status}`);
  }
  return response.json();
}

function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  
  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

// ============================================================================
// PUBLIC ENDPOINTS
// ============================================================================

/**
 * Obtener playlists públicas con filtros
 */
export async function getPlaylists(query: IPlaylistQueryDto = {}): Promise<IPaginatedPlaylists> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedPlaylists>(response);
}

/**
 * Obtener playlists populares
 */
export async function getPopularPlaylists(
  query: IPopularPlaylistsQueryDto = {}
): Promise<IPlaylistResponse[]> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists/popular${queryString}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await handleResponse<{ data: IPlaylistResponse[] }>(response);
  return result.data;
}

/**
 * Obtener estadísticas globales de playlists
 */
export async function getPlaylistsStats(): Promise<IPlaylistStats> {
  const response = await fetch(`${API_BASE_URL}/playlists/stats`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<IPlaylistStats>(response);
}

/**
 * Obtener una playlist por ID
 */
export async function getPlaylistById(id: string): Promise<IPlaylistResponse> {
  const response = await fetch(`${API_BASE_URL}/playlists/${id}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPlaylistResponse>(response);
}

/**
 * Obtener videos de una playlist
 */
export async function getPlaylistVideos(
  playlistId: string,
  query: IPlaylistVideosQueryDto = {}
): Promise<IPaginatedPlaylistVideos> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedPlaylistVideos>(response);
}

/**
 * Obtener playlists públicas de un usuario
 */
export async function getUserPublicPlaylists(
  userId: string,
  query: IUserPlaylistsQueryDto = {}
): Promise<IPaginatedPlaylists> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists/user/${userId}${queryString}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<IPaginatedPlaylists>(response);
}

// ============================================================================
// AUTHENTICATED ENDPOINTS
// ============================================================================

/**
 * Obtener mis playlists
 */
export async function getMyPlaylists(
  query: IUserPlaylistsQueryDto = {}
): Promise<IPaginatedPlaylists> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists/me/playlists${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedPlaylists>(response);
}

/**
 * Obtener mis estadísticas de playlists
 */
export async function getMyPlaylistStats(): Promise<IPlaylistStats> {
  const response = await fetch(`${API_BASE_URL}/playlists/me/stats`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPlaylistStats>(response);
}

/**
 * Crear una nueva playlist
 */
export async function createPlaylist(data: ICreatePlaylistDto): Promise<IPlaylistResponse> {
  const response = await fetch(`${API_BASE_URL}/playlists`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IPlaylistResponse>(response);
}

/**
 * Actualizar una playlist
 */
export async function updatePlaylist(
  id: string,
  data: IUpdatePlaylistDto
): Promise<IPlaylistResponse> {
  const response = await fetch(`${API_BASE_URL}/playlists/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IPlaylistResponse>(response);
}

/**
 * Cambiar visibilidad de una playlist
 */
export async function updatePlaylistVisibility(
  id: string,
  data: IUpdateVisibilityDto
): Promise<IVisibilityResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${id}/visibility`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IVisibilityResult>(response);
}

/**
 * Eliminar una playlist
 */
export async function deletePlaylist(id: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/playlists/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ message: string }>(response);
}

// ============================================================================
// VIDEO MANAGEMENT ENDPOINTS
// ============================================================================

/**
 * Agregar video a playlist
 */
export async function addVideoToPlaylist(
  playlistId: string,
  data: IAddVideoToPlaylistDto
): Promise<IAddVideoResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IAddVideoResult>(response);
}

/**
 * Agregar múltiples videos a playlist
 */
export async function addMultipleVideosToPlaylist(
  playlistId: string,
  data: IAddMultipleVideosDto
): Promise<IAddMultipleVideosResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos/bulk`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IAddMultipleVideosResult>(response);
}

/**
 * Eliminar video de playlist
 */
export async function removeVideoFromPlaylist(
  playlistId: string,
  videoId: string
): Promise<IRemoveVideoResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos/${videoId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<IRemoveVideoResult>(response);
}

/**
 * Reordenar un video en la playlist
 */
export async function reorderVideo(
  playlistId: string,
  data: IReorderVideoDto
): Promise<IReorderResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos/reorder`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IReorderResult>(response);
}

/**
 * Reordenar múltiples videos en la playlist
 */
export async function bulkReorderVideos(
  playlistId: string,
  data: IBulkReorderVideosDto
): Promise<IReorderResult> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/videos/reorder/bulk`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IReorderResult>(response);
}

// ============================================================================
// COPY & CLONE
// ============================================================================

/**
 * Copiar una playlist
 */
export async function copyPlaylist(
  playlistId: string,
  data: ICopyPlaylistDto = {}
): Promise<IPlaylistResponse> {
  const response = await fetch(`${API_BASE_URL}/playlists/${playlistId}/copy`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IPlaylistResponse>(response);
}

// ============================================================================
// ADMIN ENDPOINTS
// ============================================================================

/**
 * [Admin] Obtener todas las playlists
 */
export async function adminGetAllPlaylists(
  query: IPlaylistQueryDto = {}
): Promise<IPaginatedPlaylists> {
  const queryString = buildQueryString(query as Record<string, unknown>);
  const response = await fetch(`${API_BASE_URL}/playlists/admin/all${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedPlaylists>(response);
}

/**
 * [Admin] Eliminar cualquier playlist
 */
export async function adminDeletePlaylist(id: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/playlists/admin/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ message: string }>(response);
}

// ============================================================================
// EXPORT API OBJECT
// ============================================================================

export const playlistApi = {
  // Public
  getPlaylists,
  getPopularPlaylists,
  getPlaylistsStats,
  getPlaylistById,
  getPlaylistVideos,
  getUserPublicPlaylists,
  
  // Authenticated
  getMyPlaylists,
  getMyPlaylistStats,
  createPlaylist,
  updatePlaylist,
  updatePlaylistVisibility,
  deletePlaylist,
  
  // Video Management
  addVideoToPlaylist,
  addMultipleVideosToPlaylist,
  removeVideoFromPlaylist,
  reorderVideo,
  bulkReorderVideos,
  
  // Copy
  copyPlaylist,
  
  // Admin
  adminGetAllPlaylists,
  adminDeletePlaylist,
};

export default playlistApi;
