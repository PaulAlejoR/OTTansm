/**
 * Recommendation API Client
 * Cliente API para el sistema de recomendaciones
 */

import { apiClient, type ApiResponse } from '@/lib/api/client';
import type {
  Recommendation,
  RecommendationItem,
  TrendingContent,
  TrendingItem,
  PersonalizationProfile,
  DiscoveryFeed,
  ContentCollection,
  ABTest,
  AlgorithmConfig,
} from '@/types/recommendation.types';

// ============================================================================
// TIPOS ADICIONALES PARA API
// ============================================================================

export interface IRecommendationVideo {
  id: string;
  title: string;
  thumbnailUrl?: string;
  duration: number;
  views: number;
  channelId?: string;
  likes?: number;
  publishedAt?: string;
  channel?: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
}

export interface IRecommendationEntity {
  id: string;
  userId: string;
  videoId: string;
  source: string;
  algorithm?: string;
  score: number;
  rank?: number;
  context?: string;
  isViewed: boolean;
  viewedAt?: string;
  isClicked: boolean;
  clickedAt?: string;
  metadata: Record<string, any>;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  video?: IRecommendationVideo;
}

export interface ISimilarVideo extends IRecommendationVideo {
  similarityScore: number;
}

export interface IRecommendationAnalytics {
  totalRecommendations: number;
  viewedCount: number;
  clickedCount: number;
  viewRate: number;
  clickThroughRate: number;
  byAlgorithm: Record<string, { count: number; viewRate: number; clickRate: number }>;
  byContext: Record<string, { count: number; viewRate: number; clickRate: number }>;
  topPerformingVideos: Array<{ videoId: string; title: string; clickRate: number }>;
}

// DTOs
export interface CreateRecommendationDto {
  userId: string;
  videoId: string;
  source: string;
  algorithm?: string;
  score: number;
  rank?: number;
  context?: string;
  metadata?: Record<string, any>;
  expiresAt?: string;
}

export interface BulkCreateRecommendationsDto {
  userId: string;
  source: string;
  algorithm?: string;
  context?: string;
  expiresAt?: string;
  recommendations: Array<{
    videoId: string;
    score: number;
    rank?: number;
    metadata?: Record<string, any>;
  }>;
}

export interface GenerateRecommendationsDto {
  userId?: string;
  algorithm?: 'collaborative_filtering' | 'content_based' | 'hybrid' | 'trending' | 'similar_users';
  context?: 'homepage' | 'video_page' | 'search_results' | 'category' | 'channel';
  limit?: number;
  categoryId?: string;
  includeWatched?: boolean;
}

export interface UpdateRecommendationDto {
  score?: number;
  rank?: number;
  context?: string;
  metadata?: Record<string, any>;
  expiresAt?: string;
}

export interface RecommendationFeedbackDto {
  helpful: boolean;
  reason?: string;
}

export interface UserRecommendationsQueryDto {
  page?: number;
  limit?: number;
  context?: string;
  algorithm?: string;
  minScore?: number;
  includeViewed?: boolean;
  includeExpired?: boolean;
}

export interface SimilarVideosQueryDto {
  limit?: number;
  excludeWatched?: boolean;
  categoryId?: string;
}

export interface TrendingQueryDto {
  limit?: number;
  timeframe?: 'day' | 'week' | 'month';
  categoryId?: string;
  region?: string;
}

// ============================================================================
// API BASE URL
// ============================================================================

const RECOMMENDATIONS_BASE = '/recommendations';

// ============================================================================
// RUTAS PÚBLICAS
// ============================================================================

/**
 * Obtener videos en tendencia
 */
export async function getTrending(
  query?: TrendingQueryDto
): Promise<ApiResponse<{ data: TrendingItem[]; meta: { timeframe: string; region: string } }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/trending`, { params: query });
}

/**
 * Obtener videos similares
 */
export async function getSimilarVideos(
  videoId: string,
  query?: SimilarVideosQueryDto
): Promise<ApiResponse<{ data: ISimilarVideo[]; sourceVideoId: string }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/similar/${videoId}`, { params: query });
}

// ============================================================================
// RUTAS DE USUARIO
// ============================================================================

/**
 * Obtener mis recomendaciones
 */
export async function getMyRecommendations(
  query?: UserRecommendationsQueryDto
): Promise<ApiResponse<{ data: IRecommendationEntity[]; meta: { page: number; limit: number; total: number } }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/me`, { params: query });
}

/**
 * Generar nuevas recomendaciones
 */
export async function generateRecommendations(
  data: GenerateRecommendationsDto
): Promise<ApiResponse<{ generated: number; algorithm: string; context: string; message: string }>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/generate`, data);
}

/**
 * Marcar recomendación como vista
 */
export async function markAsViewed(recommendationId: string): Promise<ApiResponse<IRecommendationEntity>> {
  return apiClient.patch(`${RECOMMENDATIONS_BASE}/${recommendationId}/viewed`);
}

/**
 * Marcar recomendación como clickeada
 */
export async function markAsClicked(recommendationId: string): Promise<ApiResponse<IRecommendationEntity>> {
  return apiClient.patch(`${RECOMMENDATIONS_BASE}/${recommendationId}/clicked`);
}

/**
 * Enviar feedback de recomendación
 */
export async function sendFeedback(
  recommendationId: string,
  data: RecommendationFeedbackDto
): Promise<ApiResponse<{ id: string; feedbackReceived: boolean; message: string }>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/${recommendationId}/feedback`, data);
}

/**
 * Limpiar mis recomendaciones
 */
export async function clearMyRecommendations(): Promise<ApiResponse<{ deleted: number; message: string }>> {
  return apiClient.delete(`${RECOMMENDATIONS_BASE}/me`);
}

// ============================================================================
// RUTAS DE ADMINISTRADOR
// ============================================================================

/**
 * Obtener recomendaciones de un usuario
 */
export async function getUserRecommendations(
  userId: string,
  query?: UserRecommendationsQueryDto
): Promise<ApiResponse<{ data: IRecommendationEntity[]; meta: { page: number; limit: number; total: number } }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/user/${userId}`, { params: query });
}

/**
 * Generar recomendaciones para un usuario
 */
export async function generateForUser(
  userId: string,
  data: GenerateRecommendationsDto
): Promise<ApiResponse<{ generated: number; algorithm: string; context: string; message: string }>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/admin/generate/${userId}`, data);
}

/**
 * Crear una recomendación
 */
export async function createRecommendation(
  data: CreateRecommendationDto
): Promise<ApiResponse<IRecommendationEntity>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/admin`, data);
}

/**
 * Crear recomendaciones en bulk
 */
export async function bulkCreateRecommendations(
  data: BulkCreateRecommendationsDto
): Promise<ApiResponse<{ created: number; message: string }>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/admin/bulk`, data);
}

/**
 * Obtener recomendación por ID
 */
export async function getRecommendationById(id: string): Promise<ApiResponse<IRecommendationEntity>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/admin/${id}`);
}

/**
 * Actualizar recomendación
 */
export async function updateRecommendation(
  id: string,
  data: UpdateRecommendationDto
): Promise<ApiResponse<IRecommendationEntity>> {
  return apiClient.put(`${RECOMMENDATIONS_BASE}/admin/${id}`, data);
}

/**
 * Eliminar recomendación
 */
export async function deleteRecommendation(id: string): Promise<ApiResponse<void>> {
  return apiClient.delete(`${RECOMMENDATIONS_BASE}/admin/${id}`);
}

/**
 * Eliminar recomendaciones de un usuario
 */
export async function deleteUserRecommendations(userId: string): Promise<ApiResponse<{ deleted: number; message: string }>> {
  return apiClient.delete(`${RECOMMENDATIONS_BASE}/admin/user/${userId}`);
}

/**
 * Obtener analytics de recomendaciones
 */
export async function getAnalytics(query?: {
  startDate?: string;
  endDate?: string;
  algorithm?: string;
  context?: string;
}): Promise<ApiResponse<IRecommendationAnalytics>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/analytics`, { params: query });
}

/**
 * Limpiar recomendaciones expiradas
 */
export async function cleanupExpired(): Promise<ApiResponse<{ deleted: number; message: string }>> {
  return apiClient.post(`${RECOMMENDATIONS_BASE}/admin/cleanup`);
}

// ============================================================================
// DISCOVERY & FEEDS
// ============================================================================

/**
 * Obtener feed de descubrimiento
 */
export async function getDiscoveryFeed(params?: {
  cursor?: string;
  limit?: number;
}): Promise<ApiResponse<DiscoveryFeed>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/discovery/feed`, { params });
}

/**
 * Obtener colecciones
 */
export async function getCollections(params?: {
  page?: number;
  limit?: number;
  featured?: boolean;
}): Promise<ApiResponse<{ data: ContentCollection[]; meta: { page: number; limit: number; total: number } }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/collections`, { params });
}

/**
 * Obtener colección por ID
 */
export async function getCollectionById(id: string): Promise<ApiResponse<ContentCollection>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/collections/${id}`);
}

// ============================================================================
// PERSONALIZACIÓN
// ============================================================================

/**
 * Obtener perfil de personalización
 */
export async function getPersonalizationProfile(userId?: string): Promise<ApiResponse<PersonalizationProfile>> {
  const endpoint = userId
    ? `${RECOMMENDATIONS_BASE}/personalization/${userId}`
    : `${RECOMMENDATIONS_BASE}/personalization/me`;
  return apiClient.get(endpoint);
}

/**
 * Actualizar preferencias de personalización
 */
export async function updatePersonalizationPreferences(
  preferences: Partial<PersonalizationProfile['preferences']>
): Promise<ApiResponse<PersonalizationProfile>> {
  return apiClient.patch(`${RECOMMENDATIONS_BASE}/personalization/preferences`, preferences);
}

// ============================================================================
// A/B TESTING
// ============================================================================

/**
 * Obtener tests A/B activos
 */
export async function getABTests(params?: {
  status?: string;
}): Promise<ApiResponse<{ data: ABTest[]; meta: { total: number } }>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/ab-tests`, { params });
}

/**
 * Obtener test A/B por ID
 */
export async function getABTestById(id: string): Promise<ApiResponse<ABTest>> {
  return apiClient.get(`${RECOMMENDATIONS_BASE}/ab-tests/${id}`);
}

// ============================================================================
// EXPORT CONSOLIDADO
// ============================================================================

export const recommendationApi = {
  // Públicas
  getTrending,
  getSimilarVideos,

  // Usuario
  getMyRecommendations,
  generateRecommendations,
  markAsViewed,
  markAsClicked,
  sendFeedback,
  clearMyRecommendations,

  // Admin
  getUserRecommendations,
  generateForUser,
  createRecommendation,
  bulkCreateRecommendations,
  getRecommendationById,
  updateRecommendation,
  deleteRecommendation,
  deleteUserRecommendations,
  getAnalytics,
  cleanupExpired,

  // Discovery
  getDiscoveryFeed,
  getCollections,
  getCollectionById,

  // Personalización
  getPersonalizationProfile,
  updatePersonalizationPreferences,

  // A/B Testing
  getABTests,
  getABTestById,
};

export default recommendationApi;
