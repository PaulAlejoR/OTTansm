/**
 * Channel API Service
 * Conecta con el backend de canales según CHANNEL.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import type {
  Channel,
  ChannelStats,
  ChannelSubscription,
  CreateChannelDto,
  UpdateChannelDto,
  VerifyChannelDto,
  MonetizeChannelDto,
  SubscribeChannelDto,
  UpdateSubscriptionDto,
  ChannelQueryDto,
  PopularChannelsQueryDto,
  SubscriberQueryDto,
  MySubscriptionsQueryDto,
  PaginatedChannelsResponse,
  PaginatedSubscriptionsResponse,
  DeleteChannelResponse,
  StatusChangeResponse,
  SubscriptionResponse,
  PopularChannel,
} from '@/types/channel.types';

// API Client configurado para el backend
const channelApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

// Función para obtener el token del localStorage y configurarlo
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    // Intentar primero desde la key directa
    let token = localStorage.getItem('accessToken');
    console.log('🔑 [Channel ensureAuthToken] Direct accessToken:', token ? 'Found' : 'Not found');

    // Si no está, intentar desde auth-storage (Zustand)
    if (!token) {
      const authState = localStorage.getItem('auth-storage');
      console.log('🔑 [Channel ensureAuthToken] auth-storage:', authState ? 'Found' : 'Not found');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          token = parsed?.state?.accessToken;
          console.log(
            '🔑 [Channel ensureAuthToken] Parsed token from auth-storage:',
            token ? 'Found' : 'Not found'
          );
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
    }

    if (token) {
      console.log('🔑 [Channel ensureAuthToken] Setting token:', token.substring(0, 20) + '...');
      channelApiClient.setAuthToken(token);
    } else {
      console.debug('🔑 [Channel ensureAuthToken] No token found');
    }
  }
}

// Llamar al inicio para configurar el token
ensureAuthToken();

/**
 * Channel API Methods
 */
export const channelApi = {
  // ==========================================================================
  // RUTAS PÚBLICAS (No requieren autenticación)
  // ==========================================================================

  /**
   * Obtener lista de canales activos
   * GET /channels
   */
  async getChannels(query?: ChannelQueryDto): Promise<PaginatedChannelsResponse> {
    const params = new URLSearchParams();
    if (query) {
      // Backend no acepta page y limit, los omitimos
      // if (query.page) params.append('page', String(query.page));
      // if (query.limit) params.append('limit', String(query.limit));
      if (query.search) params.append('search', query.search);
      if (query.isVerified !== undefined) params.append('isVerified', String(query.isVerified));
      if (query.isMonetized !== undefined) params.append('isMonetized', String(query.isMonetized));
      if (query.isActive !== undefined) params.append('isActive', String(query.isActive));
      if (query.minSubscribers) params.append('minSubscribers', String(query.minSubscribers));
      if (query.includeUser !== undefined) params.append('includeUser', String(query.includeUser));
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    try {
      const response = await channelApiClient.get<PaginatedChannelsResponse>(
        `/channels${params.toString() ? `?${params.toString()}` : ''}`
      );
      return response as unknown as PaginatedChannelsResponse ?? {
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
      };
    } catch (error) {
      console.error('[channelApi.getChannels] Error:', error);
      return {
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
      };
    }
  },

  /**
   * Obtener canales populares
   * GET /channels/popular
   */
  async getPopularChannels(query?: PopularChannelsQueryDto): Promise<PopularChannel[]> {
    // Backend no acepta parámetros, los omitimos
    // const params = new URLSearchParams();
    // if (query?.limit) params.append('limit', String(query.limit));
    // if (query?.days) params.append('days', String(query.days));

    try {
      const response = await channelApiClient.get<{ data: PopularChannel[] } | PopularChannel[]>(
        `/channels/popular`
      );
      // Manejar ambos formatos de respuesta: { data: [...] } o [...]
      if (Array.isArray(response)) {
        return response;
      }
      const data = response as { data: PopularChannel[] };
      return data?.data ?? [];
    } catch (error) {
      console.error('[channelApi.getPopularChannels] Error:', error);
      return [];
    }
  },

  /**
   * Obtener estadísticas de canales
   * GET /channels/stats
   */
  async getChannelStats(): Promise<ChannelStats> {
    try {
      const response = await channelApiClient.get<ChannelStats>('/channels/stats');
      return response as unknown as ChannelStats ?? {
        totalChannels: 0,
        verifiedChannels: 0,
        monetizedChannels: 0,
        totalSubscriptions: 0,
      };
    } catch (error) {
      console.error('[channelApi.getChannelStats] Error:', error);
      return {
        totalChannels: 0,
        verifiedChannels: 0,
        monetizedChannels: 0,
        totalSubscriptions: 0,
      };
    }
  },

  /**
   * Obtener canal por slug
   * GET /channels/slug/:slug
   */
  async getChannelBySlug(slug: string): Promise<Channel> {
    const response = await channelApiClient.get<Channel>(`/channels/slug/${slug}`);
    return response as unknown as Channel;
  },

  /**
   * Obtener canal por ID
   * GET /channels/:id
   */
  async getChannelById(id: string): Promise<Channel> {
    const response = await channelApiClient.get<Channel>(`/channels/${id}`);
    return response as unknown as Channel;
  },

  // ==========================================================================
  // RUTAS AUTENTICADAS (Requieren Bearer Token)
  // ==========================================================================

  /**
   * Obtener mi canal
   * GET /channels/me/channel
   */
  async getMyChannel(): Promise<Channel> {
    ensureAuthToken();
    const response = await channelApiClient.get<Channel>('/channels/me/channel');
    return response as unknown as Channel;
  },

  /**
   * Crear un nuevo canal
   * POST /channels
   */
  async createChannel(data: CreateChannelDto): Promise<Channel> {
    ensureAuthToken();
    const response = await channelApiClient.post<Channel>('/channels', data);
    return response as unknown as Channel;
  },

  /**
   * Actualizar canal propio
   * PATCH /channels/:id
   */
  async updateChannel(id: string, data: UpdateChannelDto): Promise<Channel> {
    ensureAuthToken();
    const response = await channelApiClient.patch<Channel>(`/channels/${id}`, data);
    return response as unknown as Channel;
  },

  /**
   * Eliminar canal propio
   * DELETE /channels/:id
   */
  async deleteChannel(id: string): Promise<DeleteChannelResponse> {
    ensureAuthToken();
    const response = await channelApiClient.delete<DeleteChannelResponse>(`/channels/${id}`);
    return response as unknown as DeleteChannelResponse;
  },

  // ==========================================================================
  // RUTAS DE SUSCRIPCIÓN
  // ==========================================================================

  /**
   * Suscribirse a un canal
   * POST /channels/:id/subscribe
   */
  async subscribeToChannel(
    id: string,
    data?: SubscribeChannelDto
  ): Promise<ChannelSubscription> {
    ensureAuthToken();
    const response = await channelApiClient.post<ChannelSubscription>(
      `/channels/${id}/subscribe`,
      data || {}
    );
    return response as unknown as ChannelSubscription;
  },

  /**
   * Cancelar suscripción de un canal
   * DELETE /channels/:id/subscribe
   */
  async unsubscribeFromChannel(id: string): Promise<SubscriptionResponse> {
    ensureAuthToken();
    const response = await channelApiClient.delete<SubscriptionResponse>(
      `/channels/${id}/subscribe`
    );
    return response as unknown as SubscriptionResponse;
  },

  /**
   * Actualizar configuración de suscripción
   * PATCH /channels/:id/subscribe
   */
  async updateSubscription(
    id: string,
    data: UpdateSubscriptionDto
  ): Promise<ChannelSubscription> {
    ensureAuthToken();
    const response = await channelApiClient.patch<ChannelSubscription>(
      `/channels/${id}/subscribe`,
      data
    );
    return response as unknown as ChannelSubscription;
  },

  /**
   * Obtener suscriptores del canal (solo propietario)
   * GET /channels/:id/subscribers
   */
  async getChannelSubscribers(
    id: string,
    query?: SubscriberQueryDto
  ): Promise<PaginatedSubscriptionsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.tier) params.append('tier', query.tier);

    const response = await channelApiClient.get<PaginatedSubscriptionsResponse>(
      `/channels/${id}/subscribers${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedSubscriptionsResponse;
  },

  /**
   * Obtener mis suscripciones
   * GET /channels/me/subscriptions
   */
  async getMySubscriptions(
    query?: MySubscriptionsQueryDto
  ): Promise<PaginatedSubscriptionsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.notificationsEnabled !== undefined)
      params.append('notificationsEnabled', String(query.notificationsEnabled));

    const response = await channelApiClient.get<PaginatedSubscriptionsResponse>(
      `/channels/me/subscriptions${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedSubscriptionsResponse;
  },

  // ==========================================================================
  // RUTAS DE ADMINISTRADOR
  // ==========================================================================

  /**
   * Obtener todos los canales (incluye inactivos) - Admin
   * GET /channels/admin/all
   */
  async getAllChannels(query?: ChannelQueryDto): Promise<PaginatedChannelsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();
    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.search) params.append('search', query.search);
      if (query.isVerified !== undefined) params.append('isVerified', String(query.isVerified));
      if (query.isMonetized !== undefined) params.append('isMonetized', String(query.isMonetized));
      if (query.isActive !== undefined) params.append('isActive', String(query.isActive));
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await channelApiClient.get<PaginatedChannelsResponse>(
      `/channels/admin/all${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedChannelsResponse;
  },

  /**
   * Actualizar cualquier canal - Admin
   * PATCH /channels/admin/:id
   */
  async updateChannelAdmin(id: string, data: UpdateChannelDto): Promise<Channel> {
    ensureAuthToken();
    const response = await channelApiClient.patch<Channel>(`/channels/admin/${id}`, data);
    return response as unknown as Channel;
  },

  /**
   * Verificar o desverificar un canal - Admin
   * PATCH /channels/:id/verify
   */
  async verifyChannel(id: string, data: VerifyChannelDto): Promise<StatusChangeResponse> {
    ensureAuthToken();
    const response = await channelApiClient.patch<StatusChangeResponse>(
      `/channels/${id}/verify`,
      data
    );
    return response as unknown as StatusChangeResponse;
  },

  /**
   * Monetizar o desmonetizar un canal - Admin
   * PATCH /channels/:id/monetize
   */
  async monetizeChannel(id: string, data: MonetizeChannelDto): Promise<StatusChangeResponse> {
    ensureAuthToken();
    const response = await channelApiClient.patch<StatusChangeResponse>(
      `/channels/${id}/monetize`,
      data
    );
    return response as unknown as StatusChangeResponse;
  },

  /**
   * Eliminar cualquier canal - Admin
   * DELETE /channels/admin/:id
   */
  async deleteChannelAdmin(id: string): Promise<DeleteChannelResponse> {
    ensureAuthToken();
    const response = await channelApiClient.delete<DeleteChannelResponse>(
      `/channels/admin/${id}`
    );
    return response as unknown as DeleteChannelResponse;
  },
};

export default channelApi;


