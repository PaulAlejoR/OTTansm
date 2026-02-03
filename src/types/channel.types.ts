/**
 * Channel Types - Tipos principales para Canales
 * Basado en CHANNEL.md
 */

// ==================== Tipos de respuesta ====================

/**
 * Respuesta paginada genérica
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ==================== DTOs (Data Transfer Objects) ====================

/**
 * DTO para crear un nuevo canal
 */
export interface CreateChannelDto {
  name: string; // 2-100 caracteres
  slug?: string; // URL-friendly, auto-generado si no se provee
  description?: string; // Máximo 5000 caracteres
  bio?: string; // Máximo 500 caracteres
  avatarUrl?: string;
  bannerUrl?: string;
  trailerVideoId?: string; // UUID del video trailer
  socialLinks?: SocialLinksDto;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para actualizar un canal
 */
export interface UpdateChannelDto {
  name?: string;
  slug?: string;
  description?: string;
  bio?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  trailerVideoId?: string;
  socialLinks?: SocialLinksDto;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para enlaces sociales
 */
export interface SocialLinksDto {
  youtube?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  website?: string;
  discord?: string;
  twitch?: string;
}

/**
 * DTO para verificar un canal (Admin)
 */
export interface VerifyChannelDto {
  isVerified: boolean;
  reason?: string; // Máximo 500 caracteres
}

/**
 * DTO para monetizar un canal (Admin)
 */
export interface MonetizeChannelDto {
  isMonetized: boolean;
  reason?: string; // Máximo 500 caracteres
}

/**
 * DTO para suscribirse a un canal
 */
export interface SubscribeChannelDto {
  notificationsEnabled?: boolean; // default: true
}

/**
 * DTO para actualizar una suscripción
 */
export interface UpdateSubscriptionDto {
  notificationsEnabled?: boolean;
}

/**
 * DTO para consultar canales (paginación y filtros)
 */
export interface ChannelQueryDto {
  // Paginación
  page?: number; // default: 1
  limit?: number; // default: 20, max: 100

  // Filtros
  search?: string; // Buscar en nombre o descripción
  isVerified?: boolean;
  isMonetized?: boolean;
  isActive?: boolean;
  minSubscribers?: number;

  // Opciones
  includeUser?: boolean; // default: false

  // Ordenamiento
  sortBy?: ChannelSortBy; // default: createdAt
  sortOrder?: 'asc' | 'desc'; // default: desc
}

/**
 * DTO para consultar canales populares
 */
export interface PopularChannelsQueryDto {
  limit?: number; // default: 10, max: 50
  days?: number; // default: 30, max: 365
}

/**
 * DTO para consultar suscriptores
 */
export interface SubscriberQueryDto {
  page?: number; // default: 1
  limit?: number; // default: 20, max: 100
  tier?: ChannelSubscriptionTier;
}

/**
 * DTO para consultar mis suscripciones
 */
export interface MySubscriptionsQueryDto {
  page?: number; // default: 1
  limit?: number; // default: 20, max: 100
  notificationsEnabled?: boolean;
}

// ==================== Enums ====================

/**
 * Opciones de ordenamiento para canales
 */
export enum ChannelSortBy {
  NAME = 'name',
  SUBSCRIBERS = 'subscribersCount',
  VIDEOS = 'videosCount',
  VIEWS = 'totalViews',
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
}

/**
 * Niveles de suscripción a canales
 */
export enum ChannelSubscriptionTier {
  FREE = 'free',
  BASIC = 'basic',
  PREMIUM = 'premium',
}

// ==================== Entidades ====================

/**
 * Entidad principal de Canal
 */
export interface Channel {
  id: string; // UUID
  userId: string; // UUID del propietario
  name: string;
  slug?: string;
  description?: string;
  bio?: string;
  website?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  trailerVideoId?: string;
  isVerified: boolean;
  isMonetized: boolean;
  isActive: boolean;
  subscribersCount: number;
  videosCount: number;
  totalViews: number;
  totalLikes: number;
  socialLinks?: SocialLinks;
  metadata?: Record<string, unknown>;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
  deletedAt?: string; // ISO 8601
  isSubscribed?: boolean; // Si el usuario actual está suscrito
  user?: ChannelUser; // Información del usuario (si includeUser=true)

  // Aliases and additional properties for compatibility
  ownerId?: string; // Alias for userId
  subscriberCount?: number; // Alias for subscribersCount
  videoCount?: number; // Alias for videosCount
  location?: string;
  contactEmail?: string;
  websiteUrl?: string; // Alias for website
  country?: string;
  language?: string;
  team?: unknown[];
  achievements?: unknown[];
}

/**
 * Información del usuario del canal
 */
export interface ChannelUser {
  id: string;
  username: string;
  email?: string;
  avatarUrl?: string;
}

/**
 * Enlaces sociales del canal
 */
export interface SocialLinks {
  youtube?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  website?: string;
  discord?: string;
  twitch?: string;
}

/**
 * Entidad de suscripción a canal
 */
export interface ChannelSubscription {
  id: string; // UUID
  channelId: string; // UUID
  userId: string; // UUID
  notificationsEnabled: boolean;
  tier: ChannelSubscriptionTier;
  createdAt: string; // ISO 8601
  updatedAt?: string; // ISO 8601
  channel?: Channel; // Información del canal (en mis suscripciones)
  user?: ChannelUser; // Información del usuario (en suscriptores)
}

/**
 * Estadísticas de canales
 */
export interface ChannelStats {
  totalChannels: number;
  verifiedChannels: number;
  monetizedChannels: number;
  totalSubscriptions: number;
  activeChannels?: number;
  inactiveChannels?: number;
}

/**
 * Canal resumido (para listas)
 */
export interface ChannelSummary {
  id: string;
  name: string;
  slug?: string;
  avatarUrl?: string;
  isVerified: boolean;
  subscribersCount: number;
  videosCount: number;
}

/**
 * Canal popular
 */
export interface PopularChannel {
  id: string;
  name: string;
  slug?: string;
  avatarUrl?: string;
  isVerified: boolean;
  subscribersCount: number;
  videosCount: number;
  totalViews: number;
  growthRate?: number; // Tasa de crecimiento en el período
  description?: string;
}

// ==================== Respuestas ====================

/**
 * Respuesta paginada de canales
 */
export type PaginatedChannelsResponse = PaginatedResponse<Channel>;

/**
 * Respuesta paginada de suscripciones
 */
export type PaginatedSubscriptionsResponse = PaginatedResponse<ChannelSubscription>;

/**
 * Respuesta de eliminación de canal
 */
export interface DeleteChannelResponse {
  message: string;
}

/**
 * Respuesta de estado cambiado
 */
export interface StatusChangeResponse {
  id: string;
  name: string;
  isVerified?: boolean;
  isMonetized?: boolean;
  updatedAt: string;
}

/**
 * Respuesta de suscripción/desuscripción
 */
export interface SubscriptionResponse {
  message?: string;
  subscription?: ChannelSubscription;
}

// ==================== Query Keys ====================

/**
 * Keys para React Query cache
 */
export const channelKeys = {
  all: ['channels'] as const,
  lists: () => [...channelKeys.all, 'list'] as const,
  list: (filters: ChannelQueryDto) => [...channelKeys.lists(), filters] as const,
  details: () => [...channelKeys.all, 'detail'] as const,
  detail: (id: string) => [...channelKeys.details(), id] as const,
  bySlug: (slug: string) => [...channelKeys.all, 'slug', slug] as const,
  myChannel: () => [...channelKeys.all, 'my-channel'] as const,
  popular: (query: PopularChannelsQueryDto) => [...channelKeys.all, 'popular', query] as const,
  stats: () => [...channelKeys.all, 'stats'] as const,
  subscribers: (channelId: string, query: SubscriberQueryDto) =>
    [...channelKeys.all, 'subscribers', channelId, query] as const,
  mySubscriptions: (query: MySubscriptionsQueryDto) =>
    [...channelKeys.all, 'my-subscriptions', query] as const,
  adminAll: (filters: ChannelQueryDto) => [...channelKeys.all, 'admin', filters] as const,
};
