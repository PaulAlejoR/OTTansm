/**
 * Social API - Cliente de API para funciones sociales
 * Follows, blocks, shares, reactions, feed, menciones
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import type { ApiResponse } from '@/lib/api/types';
import type {
  IFollow,
  IBlock,
  IShare,
  IReaction,
  IActivity,
  IMention,
  ISocialStats,
  IReactionCounts,
  IFollowStats,
  IShareStats,
  FollowQueryDto,
  FeedQueryDto,
  ShareContentDto,
  AddReactionDto,
  MentionQueryDto,
  BlockUserDto,
  FollowersResponse,
  BlocksResponse,
  SharesResponse,
  ReactionsResponse,
  ActivityFeedResponse,
  MentionsResponse,
  TargetType,
} from '@/types/social.types';

// =============================================================================
// API CLIENT
// =============================================================================

const BASE_URL = '/social';

export const socialApi = {
  // ===========================================================================
  // FOLLOWS
  // ===========================================================================

  /**
   * Seguir a un usuario
   */
  followUser: async (userId: string): Promise<ApiResponse<IFollow>> => {
    return apiClient.post(`${BASE_URL}/follow/${userId}`);
  },

  /**
   * Dejar de seguir a un usuario
   */
  unfollowUser: async (userId: string): Promise<ApiResponse<void>> => {
    return apiClient.delete(`${BASE_URL}/follow/${userId}`);
  },

  /**
   * Obtener mis seguidores
   */
  getMyFollowers: async (query?: FollowQueryDto): Promise<ApiResponse<FollowersResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.search) params.append('search', query.search);
    if (query?.status) params.append('status', query.status);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/followers${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener a quienes sigo
   */
  getMyFollowing: async (query?: FollowQueryDto): Promise<ApiResponse<FollowersResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.search) params.append('search', query.search);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/following${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener seguidores de un usuario
   */
  getUserFollowers: async (userId: string, query?: FollowQueryDto): Promise<ApiResponse<FollowersResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/followers/${userId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener seguidos de un usuario
   */
  getUserFollowing: async (userId: string, query?: FollowQueryDto): Promise<ApiResponse<FollowersResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/following/${userId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Toggle notificaciones de un follow
   */
  toggleFollowNotifications: async (userId: string, enabled: boolean): Promise<ApiResponse<IFollow>> => {
    return apiClient.patch(`${BASE_URL}/follow/${userId}/notifications`, { enabled });
  },

  /**
   * Obtener solicitudes de seguimiento pendientes
   */
  getFollowRequests: async (query?: FollowQueryDto): Promise<ApiResponse<FollowersResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/follow/requests${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Aceptar solicitud de seguimiento
   */
  acceptFollowRequest: async (requestId: string): Promise<ApiResponse<IFollow>> => {
    return apiClient.patch(`${BASE_URL}/follow/requests/${requestId}/accept`);
  },

  /**
   * Rechazar solicitud de seguimiento
   */
  rejectFollowRequest: async (requestId: string): Promise<ApiResponse<IFollow>> => {
    return apiClient.patch(`${BASE_URL}/follow/requests/${requestId}/reject`);
  },

  /**
   * Obtener estadísticas de follows
   */
  getFollowStats: async (userId?: string): Promise<ApiResponse<IFollowStats>> => {
    const url = userId ? `${BASE_URL}/follow/stats/${userId}` : `${BASE_URL}/follow/stats`;
    return apiClient.get(url);
  },

  // ===========================================================================
  // BLOCKS
  // ===========================================================================

  /**
   * Bloquear usuario
   */
  blockUser: async (userId: string, data?: BlockUserDto): Promise<ApiResponse<IBlock>> => {
    return apiClient.post(`${BASE_URL}/block/${userId}`, data || {});
  },

  /**
   * Desbloquear usuario
   */
  unblockUser: async (userId: string): Promise<ApiResponse<void>> => {
    return apiClient.delete(`${BASE_URL}/block/${userId}`);
  },

  /**
   * Obtener lista de bloqueados
   */
  getBlockedUsers: async (query?: { page?: number; limit?: number }): Promise<ApiResponse<BlocksResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/blocks${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Verificar si un usuario está bloqueado
   */
  checkIfBlocked: async (userId: string): Promise<ApiResponse<{ isBlocked: boolean; block?: IBlock }>> => {
    return apiClient.get(`${BASE_URL}/blocks/check/${userId}`);
  },

  // ===========================================================================
  // SHARES
  // ===========================================================================

  /**
   * Compartir contenido
   */
  shareContent: async (data: ShareContentDto): Promise<ApiResponse<IShare>> => {
    return apiClient.post(`${BASE_URL}/share`, data);
  },

  /**
   * Obtener mis compartidos
   */
  getMyShares: async (query?: { page?: number; limit?: number; platform?: string }): Promise<ApiResponse<SharesResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.platform) params.append('platform', query.platform);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/shares${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener shares de un recurso
   */
  getResourceShares: async (
    targetType: TargetType,
    targetId: string,
    query?: { page?: number; limit?: number }
  ): Promise<ApiResponse<SharesResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/shares/${targetType}/${targetId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Registrar click en share
   */
  recordShareClick: async (shareId: string): Promise<ApiResponse<{ clicks: number }>> => {
    return apiClient.post(`${BASE_URL}/shares/${shareId}/click`);
  },

  /**
   * Obtener estadísticas de un share
   */
  getShareStats: async (shareId: string): Promise<ApiResponse<IShareStats>> => {
    return apiClient.get(`${BASE_URL}/shares/${shareId}/stats`);
  },

  // ===========================================================================
  // REACTIONS
  // ===========================================================================

  /**
   * Agregar reacción
   */
  addReaction: async (data: AddReactionDto): Promise<ApiResponse<IReaction>> => {
    return apiClient.post(`${BASE_URL}/reactions`, data);
  },

  /**
   * Quitar reacción
   */
  removeReaction: async (targetType: TargetType, targetId: string): Promise<ApiResponse<void>> => {
    return apiClient.delete(`${BASE_URL}/reactions/${targetType}/${targetId}`);
  },

  /**
   * Obtener reacciones de un recurso
   */
  getResourceReactions: async (
    targetType: TargetType,
    targetId: string,
    query?: { page?: number; limit?: number }
  ): Promise<ApiResponse<ReactionsResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/reactions/${targetType}/${targetId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener conteo de reacciones
   */
  getReactionCounts: async (targetType: TargetType, targetId: string): Promise<ApiResponse<IReactionCounts>> => {
    return apiClient.get(`${BASE_URL}/reactions/${targetType}/${targetId}/counts`);
  },

  /**
   * Obtener mis reacciones
   */
  getMyReactions: async (query?: { page?: number; limit?: number }): Promise<ApiResponse<ReactionsResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/reactions/me${queryString ? `?${queryString}` : ''}`);
  },

  // ===========================================================================
  // ACTIVITY FEED
  // ===========================================================================

  /**
   * Obtener mi feed
   */
  getMyFeed: async (query?: FeedQueryDto): Promise<ApiResponse<ActivityFeedResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.types) query.types.forEach(t => params.append('type', t));
    if (query?.includeFollowing !== undefined) params.append('includeFollowing', String(query.includeFollowing));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/feed${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener feed de un usuario
   */
  getUserFeed: async (userId: string, query?: FeedQueryDto): Promise<ApiResponse<ActivityFeedResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.types) query.types.forEach(t => params.append('type', t));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/feed/${userId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener mi actividad
   */
  getMyActivity: async (query?: FeedQueryDto): Promise<ApiResponse<ActivityFeedResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.types) query.types.forEach(t => params.append('type', t));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/activity${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener actividad de un usuario
   */
  getUserActivity: async (userId: string, query?: FeedQueryDto): Promise<ApiResponse<ActivityFeedResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.types) query.types.forEach(t => params.append('type', t));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/activity/${userId}${queryString ? `?${queryString}` : ''}`);
  },

  // ===========================================================================
  // MENTIONS
  // ===========================================================================

  /**
   * Obtener mis menciones
   */
  getMyMentions: async (query?: MentionQueryDto): Promise<ApiResponse<MentionsResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.isRead !== undefined) params.append('isRead', String(query.isRead));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/mentions${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Marcar mención como leída
   */
  markMentionAsRead: async (mentionId: string): Promise<ApiResponse<IMention>> => {
    return apiClient.patch(`${BASE_URL}/mentions/${mentionId}/read`);
  },

  /**
   * Marcar todas las menciones como leídas
   */
  markAllMentionsAsRead: async (): Promise<ApiResponse<{ count: number }>> => {
    return apiClient.patch(`${BASE_URL}/mentions/read-all`);
  },

  /**
   * Obtener conteo de menciones no leídas
   */
  getUnreadMentionsCount: async (): Promise<ApiResponse<{ count: number }>> => {
    return apiClient.get(`${BASE_URL}/mentions/unread/count`);
  },

  // ===========================================================================
  // STATS
  // ===========================================================================

  /**
   * Obtener mis estadísticas sociales
   */
  getMyStats: async (): Promise<ApiResponse<ISocialStats>> => {
    return apiClient.get(`${BASE_URL}/stats`);
  },

  /**
   * Obtener estadísticas de un usuario
   */
  getUserStats: async (userId: string): Promise<ApiResponse<ISocialStats>> => {
    return apiClient.get(`${BASE_URL}/stats/${userId}`);
  },
};

export default socialApi;

