/**
 * Ads API - Cliente de API para publicidad
 * Anuncios, campañas, tracking, analytics y revenue
 */

import { apiClient } from '@/lib/api/client';
import type { ApiResponse } from '@/lib/api/types';
import type {
  IAd,
  IAdImpression,
  IAdStats,
  IAdPreview,
  ICampaign,
  ICampaignStats,
  ICampaignBudget,
  IAdsOverview,
  IRealTimeMetrics,
  IAdTrends,
  IVideoAdAnalytics,
  IChannelAdAnalytics,
  IAdRevenue,
  ICreatorRevenue,
  IEstimatedRevenue,
  IAdvertiserSpend,
  IPayoutInfo,
  IAdDecisionResponse,
  IAudienceEstimate,
  ITargetingSuggestion,
  CreateAdDto,
  UpdateAdDto,
  UpdateAdStatusDto,
  BulkUpdateStatusDto,
  AdsQueryDto,
  CreateCampaignDto,
  UpdateCampaignDto,
  CampaignsQueryDto,
  RecordImpressionDto,
  RecordClickDto,
  RecordConversionDto,
  AdDecisionRequestDto,
  AnalyticsQueryDto,
  AudienceEstimateDto,
  AdsResponse,
  CampaignsResponse,
  CampaignStatus,
} from '@/types/ads.types';

// =============================================================================
// API CLIENT
// =============================================================================

const BASE_URL = '/ads';

export const adsApi = {
  // ===========================================================================
  // CRUD DE ANUNCIOS
  // ===========================================================================

  /**
   * Crear nuevo anuncio
   */
  createAd: async (data: CreateAdDto): Promise<ApiResponse<IAd>> => {
    return apiClient.post(BASE_URL, data);
  },

  /**
   * Obtener lista de anuncios
   */
  getAds: async (query?: AdsQueryDto): Promise<ApiResponse<AdsResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.sortBy) params.append('sortBy', query.sortBy);
    if (query?.sortOrder) params.append('sortOrder', query.sortOrder);
    if (query?.status) params.append('status', query.status);
    if (query?.adType) params.append('adType', query.adType);
    if (query?.search) params.append('search', query.search);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener anuncio por ID
   */
  getAdById: async (adId: string): Promise<ApiResponse<IAd>> => {
    return apiClient.get(`${BASE_URL}/${adId}`);
  },

  /**
   * Actualizar anuncio
   */
  updateAd: async (adId: string, data: UpdateAdDto): Promise<ApiResponse<IAd>> => {
    return apiClient.patch(`${BASE_URL}/${adId}`, data);
  },

  /**
   * Actualizar estado del anuncio
   */
  updateAdStatus: async (adId: string, data: UpdateAdStatusDto): Promise<ApiResponse<IAd>> => {
    return apiClient.patch(`${BASE_URL}/${adId}/status`, data);
  },

  /**
   * Actualizar estado de varios anuncios
   */
  bulkUpdateStatus: async (data: BulkUpdateStatusDto): Promise<ApiResponse<{ updated: number }>> => {
    return apiClient.patch(`${BASE_URL}/bulk/status`, data);
  },

  /**
   * Eliminar anuncio
   */
  deleteAd: async (adId: string): Promise<ApiResponse<void>> => {
    return apiClient.delete(`${BASE_URL}/${adId}`);
  },

  // ===========================================================================
  // AD SERVING
  // ===========================================================================

  /**
   * Solicitar anuncio para mostrar
   */
  serveAd: async (data: AdDecisionRequestDto): Promise<ApiResponse<IAdDecisionResponse>> => {
    return apiClient.post(`${BASE_URL}/serve`, data);
  },

  /**
   * Obtener VAST XML
   */
  getVastXml: async (adId: string): Promise<ApiResponse<string>> => {
    return apiClient.get(`${BASE_URL}/vast/${adId}`);
  },

  // ===========================================================================
  // TRACKING
  // ===========================================================================

  /**
   * Registrar impresión
   */
  recordImpression: async (data: RecordImpressionDto): Promise<ApiResponse<IAdImpression>> => {
    return apiClient.post(`${BASE_URL}/impression`, data);
  },

  /**
   * Registrar click
   */
  recordClick: async (data: RecordClickDto): Promise<ApiResponse<{ clicked: boolean }>> => {
    return apiClient.post(`${BASE_URL}/click`, data);
  },

  /**
   * Registrar conversión
   */
  recordConversion: async (adId: string, data: RecordConversionDto): Promise<ApiResponse<{ converted: boolean }>> => {
    return apiClient.post(`${BASE_URL}/${adId}/conversion`, data);
  },

  // ===========================================================================
  // ESTADÍSTICAS DE ANUNCIOS
  // ===========================================================================

  /**
   * Obtener estadísticas del anuncio
   */
  getAdStats: async (adId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IAdStats>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/${adId}/stats${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Estadísticas de anuncios activos
   */
  getActiveAdsStats: async (): Promise<ApiResponse<IAdStats[]>> => {
    return apiClient.get(`${BASE_URL}/stats/active`);
  },

  /**
   * Vista previa del anuncio
   */
  getAdPreview: async (adId: string): Promise<ApiResponse<IAdPreview>> => {
    return apiClient.get(`${BASE_URL}/${adId}/preview`);
  },

  // ===========================================================================
  // CAMPAÑAS
  // ===========================================================================

  /**
   * Crear campaña
   */
  createCampaign: async (data: CreateCampaignDto): Promise<ApiResponse<ICampaign>> => {
    return apiClient.post(`${BASE_URL}/campaigns`, data);
  },

  /**
   * Obtener campañas
   */
  getCampaigns: async (query?: CampaignsQueryDto): Promise<ApiResponse<CampaignsResponse>> => {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.sortBy) params.append('sortBy', query.sortBy);
    if (query?.sortOrder) params.append('sortOrder', query.sortOrder);
    if (query?.status) params.append('status', query.status);
    if (query?.search) params.append('search', query.search);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/campaigns${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener campaña por ID
   */
  getCampaignById: async (campaignId: string): Promise<ApiResponse<ICampaign>> => {
    return apiClient.get(`${BASE_URL}/campaigns/${campaignId}`);
  },

  /**
   * Actualizar campaña
   */
  updateCampaign: async (campaignId: string, data: UpdateCampaignDto): Promise<ApiResponse<ICampaign>> => {
    return apiClient.patch(`${BASE_URL}/campaigns/${campaignId}`, data);
  },

  /**
   * Eliminar campaña
   */
  deleteCampaign: async (campaignId: string): Promise<ApiResponse<void>> => {
    return apiClient.delete(`${BASE_URL}/campaigns/${campaignId}`);
  },

  /**
   * Cambiar estado de campaña
   */
  updateCampaignStatus: async (campaignId: string, status: CampaignStatus): Promise<ApiResponse<ICampaign>> => {
    return apiClient.patch(`${BASE_URL}/campaigns/${campaignId}/status`, { status });
  },

  /**
   * Pausar campaña
   */
  pauseCampaign: async (campaignId: string): Promise<ApiResponse<ICampaign>> => {
    return apiClient.patch(`${BASE_URL}/campaigns/${campaignId}/pause`);
  },

  /**
   * Reanudar campaña
   */
  resumeCampaign: async (campaignId: string): Promise<ApiResponse<ICampaign>> => {
    return apiClient.patch(`${BASE_URL}/campaigns/${campaignId}/resume`);
  },

  /**
   * Obtener anuncios de campaña
   */
  getCampaignAds: async (campaignId: string): Promise<ApiResponse<IAd[]>> => {
    return apiClient.get(`${BASE_URL}/campaigns/${campaignId}/ads`);
  },

  /**
   * Agregar anuncios a campaña
   */
  addAdsToCampaign: async (campaignId: string, adIds: string[]): Promise<ApiResponse<ICampaign>> => {
    return apiClient.post(`${BASE_URL}/campaigns/${campaignId}/ads`, { adIds });
  },

  /**
   * Remover anuncios de campaña
   */
  removeAdsFromCampaign: async (campaignId: string, adIds: string[]): Promise<ApiResponse<ICampaign>> => {
    return apiClient.delete(`${BASE_URL}/campaigns/${campaignId}/ads`, { data: { adIds } });
  },

  /**
   * Obtener estadísticas de campaña
   */
  getCampaignStats: async (campaignId: string): Promise<ApiResponse<ICampaignStats>> => {
    return apiClient.get(`${BASE_URL}/campaigns/${campaignId}/stats`);
  },

  /**
   * Obtener estado del presupuesto
   */
  getCampaignBudget: async (campaignId: string): Promise<ApiResponse<ICampaignBudget>> => {
    return apiClient.get(`${BASE_URL}/campaigns/${campaignId}/budget`);
  },

  // ===========================================================================
  // ANALYTICS
  // ===========================================================================

  /**
   * Obtener overview general
   */
  getAnalyticsOverview: async (query?: AnalyticsQueryDto): Promise<ApiResponse<IAdsOverview>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/analytics/overview${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Métricas en tiempo real
   */
  getRealTimeMetrics: async (): Promise<ApiResponse<IRealTimeMetrics>> => {
    return apiClient.get(`${BASE_URL}/analytics/realtime`);
  },

  /**
   * Analytics de un anuncio
   */
  getAdAnalytics: async (adId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IAdTrends>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);
    if (query?.granularity) params.append('granularity', query.granularity);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/analytics/${adId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Tendencias del anuncio
   */
  getAdTrends: async (adId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IAdTrends>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);
    if (query?.granularity) params.append('granularity', query.granularity);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/analytics/${adId}/trends${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Analytics de ads en un video
   */
  getVideoAdAnalytics: async (videoId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IVideoAdAnalytics>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/analytics/video/${videoId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Analytics de ads en un canal
   */
  getChannelAdAnalytics: async (channelId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IChannelAdAnalytics>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/analytics/channel/${channelId}${queryString ? `?${queryString}` : ''}`);
  },

  // ===========================================================================
  // TARGETING
  // ===========================================================================

  /**
   * Evaluar reglas de targeting
   */
  evaluateTargeting: async (data: AudienceEstimateDto): Promise<ApiResponse<{ matches: boolean; score: number }>> => {
    return apiClient.post(`${BASE_URL}/targeting/evaluate`, data);
  },

  /**
   * Estimar tamaño de audiencia
   */
  getAudienceSize: async (query: AudienceEstimateDto): Promise<ApiResponse<IAudienceEstimate>> => {
    const params = new URLSearchParams();
    if (query.countries) query.countries.forEach(c => params.append('countries', c));
    if (query.deviceTypes) query.deviceTypes.forEach(d => params.append('deviceTypes', d));
    if (query.minAge) params.append('minAge', String(query.minAge));
    if (query.maxAge) params.append('maxAge', String(query.maxAge));
    if (query.categories) query.categories.forEach(c => params.append('categories', c));

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/targeting/audience-size${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener sugerencias de targeting
   */
  getTargetingSuggestions: async (adId: string): Promise<ApiResponse<ITargetingSuggestion[]>> => {
    return apiClient.get(`${BASE_URL}/targeting/suggestions?adId=${adId}`);
  },

  // ===========================================================================
  // REVENUE
  // ===========================================================================

  /**
   * Obtener ingresos generales
   */
  getRevenue: async (query?: AnalyticsQueryDto): Promise<ApiResponse<IAdRevenue>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/targeting/revenue${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Ingresos de un creador
   */
  getCreatorRevenue: async (channelId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<ICreatorRevenue>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/targeting/revenue/creator/${channelId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Ingresos estimados de un video
   */
  getEstimatedRevenue: async (videoId: string): Promise<ApiResponse<IEstimatedRevenue>> => {
    return apiClient.get(`${BASE_URL}/targeting/revenue/estimated/${videoId}`);
  },

  /**
   * Gasto de un advertiser
   */
  getAdvertiserSpend: async (advertiserId: string, query?: AnalyticsQueryDto): Promise<ApiResponse<IAdvertiserSpend>> => {
    const params = new URLSearchParams();
    if (query?.startDate) params.append('startDate', query.startDate);
    if (query?.endDate) params.append('endDate', query.endDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/targeting/revenue/advertiser/${advertiserId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Pagos pendientes a un canal
   */
  getPayoutInfo: async (channelId: string): Promise<ApiResponse<IPayoutInfo>> => {
    return apiClient.get(`${BASE_URL}/targeting/revenue/payout/${channelId}`);
  },
};

export default adsApi;
