/**
 * Channel Service
 * Capa de servicio con caché para operaciones de canales
 */

import { channelApi } from './channel.api';
import { cache, CACHE_TTL } from '@/lib/cache';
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

export const channelService = {
  // ==========================================================================
  // RUTAS PÚBLICAS
  // ==========================================================================

  /**
   * Obtener lista de canales (con caché)
   */
  async getChannels(query?: ChannelQueryDto): Promise<PaginatedChannelsResponse> {
    const cacheKey = `channels:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedChannelsResponse>(cacheKey);
    if (cached) return cached;

    const channels = await channelApi.getChannels(query);
    cache.set(cacheKey, channels, CACHE_TTL.CHANNEL_LIST);
    return channels;
  },

  /**
   * Obtener canales populares (con caché)
   */
  async getPopularChannels(query?: PopularChannelsQueryDto): Promise<PopularChannel[]> {
    const cacheKey = `popular:${JSON.stringify(query || {})}`;
    const cached = cache.get<PopularChannel[]>(cacheKey);
    if (cached) return cached;

    const channels = await channelApi.getPopularChannels(query);
    cache.set(cacheKey, channels, CACHE_TTL.CHANNEL_POPULAR);
    return channels;
  },

  /**
   * Obtener estadísticas (con caché)
   */
  async getStats(): Promise<ChannelStats> {
    const cacheKey = 'stats';
    const cached = cache.get<ChannelStats>(cacheKey);
    if (cached) return cached;

    const stats = await channelApi.getChannelStats();
    cache.set(cacheKey, stats, CACHE_TTL.CHANNEL_STATS);
    return stats;
  },

  /**
   * Obtener canal por slug (con caché)
   */
  async getChannelBySlug(slug: string): Promise<Channel> {
    const cacheKey = `slug:${slug}`;
    const cached = cache.get<Channel>(cacheKey);
    if (cached) return cached;

    const channel = await channelApi.getChannelBySlug(slug);
    cache.set(cacheKey, channel, CACHE_TTL.CHANNEL);
    return channel;
  },

  /**
   * Obtener canal por ID (con caché)
   */
  async getChannelById(id: string): Promise<Channel> {
    const cacheKey = `id:${id}`;
    const cached = cache.get<Channel>(cacheKey);
    if (cached) return cached;

    const channel = await channelApi.getChannelById(id);
    cache.set(cacheKey, channel, CACHE_TTL.CHANNEL);
    return channel;
  },

  // ==========================================================================
  // RUTAS AUTENTICADAS
  // ==========================================================================

  /**
   * Obtener mi canal (con caché)
   */
  async getMyChannel(): Promise<Channel> {
    const cacheKey = 'my-channel';
    const cached = cache.get<Channel>(cacheKey);
    if (cached) return cached;

    const channel = await channelApi.getMyChannel();
    cache.set(cacheKey, channel, CACHE_TTL.CHANNEL);
    return channel;
  },

  /**
   * Crear canal (invalida caché)
   */
  async createChannel(data: CreateChannelDto): Promise<Channel> {
    const channel = await channelApi.createChannel(data);
    // Invalidar caché relevante
    cache.invalidatePattern(/^(channels:|stats|my-channel)/);
    return channel;
  },

  /**
   * Actualizar canal (invalida caché)
   */
  async updateChannel(id: string, data: UpdateChannelDto): Promise<Channel> {
    const channel = await channelApi.updateChannel(id, data);
    // Invalidar caché del canal específico y listados
    cache.invalidatePattern(new RegExp(`^(id:${id}|slug:|channels:|my-channel)`));
    return channel;
  },

  /**
   * Eliminar canal (invalida caché)
   */
  async deleteChannel(id: string): Promise<DeleteChannelResponse> {
    const response = await channelApi.deleteChannel(id);
    // Invalidar todo el caché de canales
    cache.invalidatePattern(/^(channels:|id:|slug:|my-channel|stats)/);
    return response;
  },

  // ==========================================================================
  // SUSCRIPCIONES
  // ==========================================================================

  /**
   * Suscribirse a canal (invalida caché)
   */
  async subscribeToChannel(
    id: string,
    data?: SubscribeChannelDto
  ): Promise<ChannelSubscription> {
    const subscription = await channelApi.subscribeToChannel(id, data);
    // Invalidar caché de suscripciones y stats del canal
    cache.invalidatePattern(new RegExp(`^(subscriptions:|id:${id}|channels:)`));
    return subscription;
  },

  /**
   * Cancelar suscripción (invalida caché)
   */
  async unsubscribeFromChannel(id: string): Promise<SubscriptionResponse> {
    const response = await channelApi.unsubscribeFromChannel(id);
    // Invalidar caché de suscripciones y stats del canal
    cache.invalidatePattern(new RegExp(`^(subscriptions:|id:${id}|channels:)`));
    return response;
  },

  /**
   * Actualizar suscripción (invalida caché)
   */
  async updateSubscription(
    id: string,
    data: UpdateSubscriptionDto
  ): Promise<ChannelSubscription> {
    const subscription = await channelApi.updateSubscription(id, data);
    // Invalidar caché de suscripciones
    cache.invalidatePattern(/^subscriptions:/);
    return subscription;
  },

  /**
   * Obtener suscriptores del canal (con caché)
   */
  async getChannelSubscribers(
    id: string,
    query?: SubscriberQueryDto
  ): Promise<PaginatedSubscriptionsResponse> {
    const cacheKey = `subscribers:${id}:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedSubscriptionsResponse>(cacheKey);
    if (cached) return cached;

    const subscribers = await channelApi.getChannelSubscribers(id, query);
    cache.set(cacheKey, subscribers, CACHE_TTL.SHORT);
    return subscribers;
  },

  /**
   * Obtener mis suscripciones (con caché)
   */
  async getMySubscriptions(
    query?: MySubscriptionsQueryDto
  ): Promise<PaginatedSubscriptionsResponse> {
    const cacheKey = `subscriptions:my:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedSubscriptionsResponse>(cacheKey);
    if (cached) return cached;

    const subscriptions = await channelApi.getMySubscriptions(query);
    cache.set(cacheKey, subscriptions, CACHE_TTL.SHORT);
    return subscriptions;
  },

  // ==========================================================================
  // ADMINISTRADOR
  // ==========================================================================

  /**
   * Obtener todos los canales (Admin, con caché)
   */
  async getAllChannels(query?: ChannelQueryDto): Promise<PaginatedChannelsResponse> {
    const cacheKey = `admin:channels:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedChannelsResponse>(cacheKey);
    if (cached) return cached;

    const channels = await channelApi.getAllChannels(query);
    cache.set(cacheKey, channels, CACHE_TTL.CHANNEL_LIST);
    return channels;
  },

  /**
   * Actualizar canal (Admin, invalida caché)
   */
  async updateChannelAdmin(id: string, data: UpdateChannelDto): Promise<Channel> {
    const channel = await channelApi.updateChannelAdmin(id, data);
    // Invalidar caché del canal y listas relacionadas
    cache.invalidatePattern(new RegExp(`^(id:${id}|slug:|channels:|admin:)`));
    return channel;
  },

  /**
   * Verificar canal (Admin, invalida caché)
   */
  async verifyChannel(id: string, data: VerifyChannelDto): Promise<StatusChangeResponse> {
    const response = await channelApi.verifyChannel(id, data);
    // Invalidar caché del canal y stats
    cache.invalidatePattern(new RegExp(`^(id:${id}|slug:|channels:|admin:|stats)`));
    return response;
  },

  /**
   * Monetizar canal (Admin, invalida caché)
   */
  async monetizeChannel(id: string, data: MonetizeChannelDto): Promise<StatusChangeResponse> {
    const response = await channelApi.monetizeChannel(id, data);
    // Invalidar caché del canal y stats
    cache.invalidatePattern(new RegExp(`^(id:${id}|slug:|channels:|admin:|stats)`));
    return response;
  },

  /**
   * Eliminar canal (Admin, invalida caché)
   */
  async deleteChannelAdmin(id: string): Promise<DeleteChannelResponse> {
    const response = await channelApi.deleteChannelAdmin(id);
    // Invalidar todo el caché
    cache.clear();
    return response;
  },
};

export default channelService;
