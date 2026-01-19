/**
 * useAds - React Query hooks para publicidad
 * Anuncios, campañas, analytics y revenue
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adsApi } from '@/services/ads/ads.api';
import type {
  IAd,
  ICampaign,
  IAdStats,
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
  CampaignStatus,
} from '@/types/ads.types';

// =============================================================================
// QUERY KEYS
// =============================================================================

export const adsKeys = {
  all: ['ads'] as const,
  
  // Anuncios
  ads: (query?: AdsQueryDto) => [...adsKeys.all, 'list', query] as const,
  ad: (adId: string) => [...adsKeys.all, 'detail', adId] as const,
  adStats: (adId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'stats', adId, query] as const,
  activeStats: () => [...adsKeys.all, 'active-stats'] as const,
  adPreview: (adId: string) => [...adsKeys.all, 'preview', adId] as const,
  
  // Campañas
  campaigns: (query?: CampaignsQueryDto) => [...adsKeys.all, 'campaigns', query] as const,
  campaign: (campaignId: string) => [...adsKeys.all, 'campaign', campaignId] as const,
  campaignAds: (campaignId: string) => [...adsKeys.all, 'campaign-ads', campaignId] as const,
  campaignStats: (campaignId: string) => [...adsKeys.all, 'campaign-stats', campaignId] as const,
  campaignBudget: (campaignId: string) => [...adsKeys.all, 'campaign-budget', campaignId] as const,
  
  // Analytics
  overview: (query?: AnalyticsQueryDto) => [...adsKeys.all, 'overview', query] as const,
  realtime: () => [...adsKeys.all, 'realtime'] as const,
  adAnalytics: (adId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'analytics', adId, query] as const,
  adTrends: (adId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'trends', adId, query] as const,
  videoAnalytics: (videoId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'video-analytics', videoId, query] as const,
  channelAnalytics: (channelId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'channel-analytics', channelId, query] as const,
  
  // Targeting
  audienceSize: (query: AudienceEstimateDto) => [...adsKeys.all, 'audience', query] as const,
  targetingSuggestions: (adId: string) => [...adsKeys.all, 'targeting-suggestions', adId] as const,
  
  // Revenue
  revenue: (query?: AnalyticsQueryDto) => [...adsKeys.all, 'revenue', query] as const,
  creatorRevenue: (channelId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'creator-revenue', channelId, query] as const,
  estimatedRevenue: (videoId: string) => [...adsKeys.all, 'estimated-revenue', videoId] as const,
  advertiserSpend: (advertiserId: string, query?: AnalyticsQueryDto) => [...adsKeys.all, 'advertiser-spend', advertiserId, query] as const,
  payoutInfo: (channelId: string) => [...adsKeys.all, 'payout', channelId] as const,
};

// =============================================================================
// AD HOOKS
// =============================================================================

/**
 * Hook para obtener lista de anuncios
 */
export function useAds(query?: AdsQueryDto) {
  return useQuery({
    queryKey: adsKeys.ads(query),
    queryFn: () => adsApi.getAds(query),
  });
}

/**
 * Hook para obtener anuncio por ID
 */
export function useAd(adId: string) {
  return useQuery({
    queryKey: adsKeys.ad(adId),
    queryFn: () => adsApi.getAdById(adId),
    enabled: !!adId,
  });
}

/**
 * Hook para crear anuncio
 */
export function useCreateAd() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAdDto) => adsApi.createAd(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adsKeys.all });
    },
  });
}

/**
 * Hook para actualizar anuncio
 */
export function useUpdateAd() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ adId, data }: { adId: string; data: UpdateAdDto }) =>
      adsApi.updateAd(adId, data),
    onSuccess: (_, { adId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.ad(adId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.ads() });
    },
  });
}

/**
 * Hook para actualizar estado de anuncio
 */
export function useUpdateAdStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ adId, data }: { adId: string; data: UpdateAdStatusDto }) =>
      adsApi.updateAdStatus(adId, data),
    onSuccess: (_, { adId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.ad(adId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.ads() });
    },
  });
}

/**
 * Hook para actualizar estado en bulk
 */
export function useBulkUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkUpdateStatusDto) => adsApi.bulkUpdateStatus(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adsKeys.all });
    },
  });
}

/**
 * Hook para eliminar anuncio
 */
export function useDeleteAd() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adId: string) => adsApi.deleteAd(adId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adsKeys.all });
    },
  });
}

/**
 * Hook para obtener estadísticas de anuncio
 */
export function useAdStats(adId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.adStats(adId, query),
    queryFn: () => adsApi.getAdStats(adId, query),
    enabled: !!adId,
  });
}

/**
 * Hook para estadísticas de anuncios activos
 */
export function useActiveAdsStats() {
  return useQuery({
    queryKey: adsKeys.activeStats(),
    queryFn: () => adsApi.getActiveAdsStats(),
  });
}

/**
 * Hook para preview de anuncio
 */
export function useAdPreview(adId: string) {
  return useQuery({
    queryKey: adsKeys.adPreview(adId),
    queryFn: () => adsApi.getAdPreview(adId),
    enabled: !!adId,
  });
}

// =============================================================================
// AD SERVING HOOKS
// =============================================================================

/**
 * Hook para solicitar anuncio
 */
export function useServeAd() {
  return useMutation({
    mutationFn: (data: AdDecisionRequestDto) => adsApi.serveAd(data),
  });
}

/**
 * Hook para registrar impresión
 */
export function useRecordImpression() {
  return useMutation({
    mutationFn: (data: RecordImpressionDto) => adsApi.recordImpression(data),
  });
}

/**
 * Hook para registrar click
 */
export function useRecordClick() {
  return useMutation({
    mutationFn: (data: RecordClickDto) => adsApi.recordClick(data),
  });
}

/**
 * Hook para registrar conversión
 */
export function useRecordConversion() {
  return useMutation({
    mutationFn: ({ adId, data }: { adId: string; data: RecordConversionDto }) =>
      adsApi.recordConversion(adId, data),
  });
}

// =============================================================================
// CAMPAIGN HOOKS
// =============================================================================

/**
 * Hook para obtener campañas
 */
export function useCampaigns(query?: CampaignsQueryDto) {
  return useQuery({
    queryKey: adsKeys.campaigns(query),
    queryFn: () => adsApi.getCampaigns(query),
  });
}

/**
 * Hook para obtener campaña por ID
 */
export function useCampaign(campaignId: string) {
  return useQuery({
    queryKey: adsKeys.campaign(campaignId),
    queryFn: () => adsApi.getCampaignById(campaignId),
    enabled: !!campaignId,
  });
}

/**
 * Hook para crear campaña
 */
export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCampaignDto) => adsApi.createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para actualizar campaña
 */
export function useUpdateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ campaignId, data }: { campaignId: string; data: UpdateCampaignDto }) =>
      adsApi.updateCampaign(campaignId, data),
    onSuccess: (_, { campaignId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para eliminar campaña
 */
export function useDeleteCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (campaignId: string) => adsApi.deleteCampaign(campaignId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para cambiar estado de campaña
 */
export function useUpdateCampaignStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ campaignId, status }: { campaignId: string; status: CampaignStatus }) =>
      adsApi.updateCampaignStatus(campaignId, status),
    onSuccess: (_, { campaignId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para pausar campaña
 */
export function usePauseCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (campaignId: string) => adsApi.pauseCampaign(campaignId),
    onSuccess: (_, campaignId) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para reanudar campaña
 */
export function useResumeCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (campaignId: string) => adsApi.resumeCampaign(campaignId),
    onSuccess: (_, campaignId) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaigns() });
    },
  });
}

/**
 * Hook para obtener anuncios de campaña
 */
export function useCampaignAds(campaignId: string) {
  return useQuery({
    queryKey: adsKeys.campaignAds(campaignId),
    queryFn: () => adsApi.getCampaignAds(campaignId),
    enabled: !!campaignId,
  });
}

/**
 * Hook para agregar anuncios a campaña
 */
export function useAddAdsToCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ campaignId, adIds }: { campaignId: string; adIds: string[] }) =>
      adsApi.addAdsToCampaign(campaignId, adIds),
    onSuccess: (_, { campaignId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaignAds(campaignId) });
    },
  });
}

/**
 * Hook para remover anuncios de campaña
 */
export function useRemoveAdsFromCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ campaignId, adIds }: { campaignId: string; adIds: string[] }) =>
      adsApi.removeAdsFromCampaign(campaignId, adIds),
    onSuccess: (_, { campaignId }) => {
      queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });
      queryClient.invalidateQueries({ queryKey: adsKeys.campaignAds(campaignId) });
    },
  });
}

/**
 * Hook para estadísticas de campaña
 */
export function useCampaignStats(campaignId: string) {
  return useQuery({
    queryKey: adsKeys.campaignStats(campaignId),
    queryFn: () => adsApi.getCampaignStats(campaignId),
    enabled: !!campaignId,
  });
}

/**
 * Hook para estado del presupuesto
 */
export function useCampaignBudget(campaignId: string) {
  return useQuery({
    queryKey: adsKeys.campaignBudget(campaignId),
    queryFn: () => adsApi.getCampaignBudget(campaignId),
    enabled: !!campaignId,
  });
}

// =============================================================================
// ANALYTICS HOOKS
// =============================================================================

/**
 * Hook para overview de analytics
 */
export function useAdsOverview(query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.overview(query),
    queryFn: () => adsApi.getAnalyticsOverview(query),
  });
}

/**
 * Hook para métricas en tiempo real
 */
export function useRealTimeMetrics() {
  return useQuery({
    queryKey: adsKeys.realtime(),
    queryFn: () => adsApi.getRealTimeMetrics(),
    refetchInterval: 30000, // Refrescar cada 30 segundos
  });
}

/**
 * Hook para analytics de anuncio
 */
export function useAdAnalytics(adId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.adAnalytics(adId, query),
    queryFn: () => adsApi.getAdAnalytics(adId, query),
    enabled: !!adId,
  });
}

/**
 * Hook para tendencias de anuncio
 */
export function useAdTrends(adId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.adTrends(adId, query),
    queryFn: () => adsApi.getAdTrends(adId, query),
    enabled: !!adId,
  });
}

/**
 * Hook para analytics de video
 */
export function useVideoAdAnalytics(videoId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.videoAnalytics(videoId, query),
    queryFn: () => adsApi.getVideoAdAnalytics(videoId, query),
    enabled: !!videoId,
  });
}

/**
 * Hook para analytics de canal
 */
export function useChannelAdAnalytics(channelId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.channelAnalytics(channelId, query),
    queryFn: () => adsApi.getChannelAdAnalytics(channelId, query),
    enabled: !!channelId,
  });
}

// =============================================================================
// TARGETING HOOKS
// =============================================================================

/**
 * Hook para evaluar targeting
 */
export function useEvaluateTargeting() {
  return useMutation({
    mutationFn: (data: AudienceEstimateDto) => adsApi.evaluateTargeting(data),
  });
}

/**
 * Hook para estimar tamaño de audiencia
 */
export function useAudienceSize(query: AudienceEstimateDto) {
  return useQuery({
    queryKey: adsKeys.audienceSize(query),
    queryFn: () => adsApi.getAudienceSize(query),
    enabled: !!(query.countries?.length || query.deviceTypes?.length || query.categories?.length),
  });
}

/**
 * Hook para sugerencias de targeting
 */
export function useTargetingSuggestions(adId: string) {
  return useQuery({
    queryKey: adsKeys.targetingSuggestions(adId),
    queryFn: () => adsApi.getTargetingSuggestions(adId),
    enabled: !!adId,
  });
}

// =============================================================================
// REVENUE HOOKS
// =============================================================================

/**
 * Hook para ingresos generales
 */
export function useAdRevenue(query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.revenue(query),
    queryFn: () => adsApi.getRevenue(query),
  });
}

/**
 * Hook para ingresos de creador
 */
export function useCreatorRevenue(channelId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.creatorRevenue(channelId, query),
    queryFn: () => adsApi.getCreatorRevenue(channelId, query),
    enabled: !!channelId,
  });
}

/**
 * Hook para ingresos estimados
 */
export function useEstimatedRevenue(videoId: string) {
  return useQuery({
    queryKey: adsKeys.estimatedRevenue(videoId),
    queryFn: () => adsApi.getEstimatedRevenue(videoId),
    enabled: !!videoId,
  });
}

/**
 * Hook para gasto de advertiser
 */
export function useAdvertiserSpend(advertiserId: string, query?: AnalyticsQueryDto) {
  return useQuery({
    queryKey: adsKeys.advertiserSpend(advertiserId, query),
    queryFn: () => adsApi.getAdvertiserSpend(advertiserId, query),
    enabled: !!advertiserId,
  });
}

/**
 * Hook para información de payout
 */
export function usePayoutInfo(channelId: string) {
  return useQuery({
    queryKey: adsKeys.payoutInfo(channelId),
    queryFn: () => adsApi.getPayoutInfo(channelId),
    enabled: !!channelId,
  });
}

// =============================================================================
// EXPORT ALL HOOKS
// =============================================================================

export const useAdsHooks = {
  // Keys
  keys: adsKeys,

  // Ads
  useAds,
  useAd,
  useCreateAd,
  useUpdateAd,
  useUpdateAdStatus,
  useBulkUpdateStatus,
  useDeleteAd,
  useAdStats,
  useActiveAdsStats,
  useAdPreview,

  // Ad Serving
  useServeAd,
  useRecordImpression,
  useRecordClick,
  useRecordConversion,

  // Campaigns
  useCampaigns,
  useCampaign,
  useCreateCampaign,
  useUpdateCampaign,
  useDeleteCampaign,
  useUpdateCampaignStatus,
  usePauseCampaign,
  useResumeCampaign,
  useCampaignAds,
  useAddAdsToCampaign,
  useRemoveAdsFromCampaign,
  useCampaignStats,
  useCampaignBudget,

  // Analytics
  useAdsOverview,
  useRealTimeMetrics,
  useAdAnalytics,
  useAdTrends,
  useVideoAdAnalytics,
  useChannelAdAnalytics,

  // Targeting
  useEvaluateTargeting,
  useAudienceSize,
  useTargetingSuggestions,

  // Revenue
  useAdRevenue,
  useCreatorRevenue,
  useEstimatedRevenue,
  useAdvertiserSpend,
  usePayoutInfo,
};

export default useAdsHooks;
