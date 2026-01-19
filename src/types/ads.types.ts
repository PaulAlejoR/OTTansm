/**
 * Ads Types - Tipos para el módulo de publicidad
 * Anuncios, campañas, targeting, analytics y monetización
 */

// =============================================================================
// ENUMS
// =============================================================================

/**
 * Tipo de anuncio
 */
export enum AdType {
  VIDEO = 'video',
  BANNER = 'banner',
  OVERLAY = 'overlay',
  SPONSORED = 'sponsored',
}

/**
 * Estado del anuncio
 */
export enum AdStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

/**
 * Estado de la campaña
 */
export enum CampaignStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

/**
 * Tipo de slot de anuncio
 */
export enum AdSlotType {
  PRE_ROLL = 'pre_roll',
  MID_ROLL = 'mid_roll',
  POST_ROLL = 'post_roll',
  DISPLAY = 'display',
}

/**
 * Tipo de dispositivo para targeting
 */
export enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TABLET = 'tablet',
  TV = 'tv',
  CONSOLE = 'console',
}

// =============================================================================
// INTERFACES - TARGETING
// =============================================================================

/**
 * Targeting demográfico
 */
export interface IDemographicTargeting {
  minAge?: number;
  maxAge?: number;
  genders?: string[];
  languages?: string[];
  interests?: string[];
}

/**
 * Targeting geográfico
 */
export interface IGeographicTargeting {
  countries?: string[];
  regions?: string[];
  cities?: string[];
  excludeCountries?: string[];
  excludeRegions?: string[];
}

/**
 * Targeting por dispositivo
 */
export interface IDeviceTargeting {
  deviceTypes?: DeviceType[];
  operatingSystems?: string[];
  browsers?: string[];
  minBandwidth?: string;
}

/**
 * Targeting por contenido
 */
export interface IContentTargeting {
  categories?: string[];
  channels?: string[];
  videos?: string[];
  excludeCategories?: string[];
  excludeChannels?: string[];
  minVideoLength?: number;
  maxVideoLength?: number;
}

/**
 * Targeting por horario
 */
export interface IScheduleTargeting {
  daysOfWeek?: number[];
  startHour?: number;
  endHour?: number;
  timezone?: string;
}

/**
 * Reglas de targeting completas
 */
export interface ITargetingRules {
  demographics?: IDemographicTargeting;
  geographic?: IGeographicTargeting;
  device?: IDeviceTargeting;
  content?: IContentTargeting;
  schedule?: IScheduleTargeting;
}

// =============================================================================
// INTERFACES - ANUNCIOS
// =============================================================================

/**
 * Anuncio
 */
export interface IAd {
  id: string;
  title: string;
  description?: string;
  adType: AdType;
  videoUrl?: string;
  imageUrl?: string;
  clickUrl: string;
  durationSeconds?: number;
  targetingRules?: ITargetingRules;
  budget?: number;
  cpc?: number;
  cpm?: number;
  status: AdStatus;
  startsAt?: string;
  endsAt?: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Impresión de anuncio
 */
export interface IAdImpression {
  id: string;
  adId: string;
  userId?: string;
  videoId?: string;
  clicked: boolean;
  converted: boolean;
  deviceType?: string;
  ipAddress?: string;
  userAgent?: string;
  country?: string;
  cost?: number;
  createdAt: string;
  clickedAt?: string;
  convertedAt?: string;
}

/**
 * Estadísticas de anuncio
 */
export interface IAdStats {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cvr: number;
  avgCpc: number;
  avgCpm: number;
}

/**
 * Preview de anuncio
 */
export interface IAdPreview {
  ad: IAd;
  vastUrl?: string;
  previewUrl?: string;
}

// =============================================================================
// INTERFACES - CAMPAÑAS
// =============================================================================

/**
 * Campaña publicitaria
 */
export interface ICampaign {
  id: string;
  name: string;
  description?: string;
  budget: number;
  dailyBudget?: number;
  spent: number;
  status: CampaignStatus;
  startsAt: string;
  endsAt: string;
  targetingRules?: ITargetingRules;
  adIds: string[];
  ads?: IAd[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Estadísticas de campaña
 */
export interface ICampaignStats {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cvr: number;
}

/**
 * Estado del presupuesto de campaña
 */
export interface ICampaignBudget {
  budget: number;
  spent: number;
  remaining: number;
  percentUsed: number;
  dailyBudget?: number;
  dailySpent?: number;
}

// =============================================================================
// INTERFACES - ANALYTICS
// =============================================================================

/**
 * Overview de analytics
 */
export interface IAdsOverview {
  totalImpressions: number;
  totalClicks: number;
  totalConversions: number;
  totalSpend: number;
  totalRevenue: number;
  avgCtr: number;
  avgCvr: number;
  activeAds: number;
  activeCampaigns: number;
}

/**
 * Métricas en tiempo real
 */
export interface IRealTimeMetrics {
  currentImpressions: number;
  currentClicks: number;
  currentSpend: number;
  impressionsPerMinute: number;
  clicksPerMinute: number;
  activeUsers: number;
  topAds: IAdStats[];
}

/**
 * Tendencias de anuncio
 */
export interface IAdTrends {
  adId: string;
  period: string;
  data: {
    date: string;
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    ctr: number;
  }[];
}

/**
 * Analytics por video
 */
export interface IVideoAdAnalytics {
  videoId: string;
  impressions: number;
  clicks: number;
  revenue: number;
  fillRate: number;
  avgCpm: number;
}

/**
 * Analytics por canal
 */
export interface IChannelAdAnalytics {
  channelId: string;
  totalImpressions: number;
  totalClicks: number;
  totalRevenue: number;
  avgCpm: number;
  topVideos: IVideoAdAnalytics[];
}

// =============================================================================
// INTERFACES - REVENUE
// =============================================================================

/**
 * Ingresos generales
 */
export interface IAdRevenue {
  totalRevenue: number;
  platformShare: number;
  creatorShare: number;
  period: string;
  breakdown: {
    date: string;
    revenue: number;
    impressions: number;
    clicks: number;
  }[];
}

/**
 * Ingresos de creador
 */
export interface ICreatorRevenue {
  channelId: string;
  totalRevenue: number;
  pendingPayout: number;
  lastPayout?: number;
  lastPayoutDate?: string;
  breakdown: {
    videoId: string;
    videoTitle: string;
    revenue: number;
    impressions: number;
  }[];
}

/**
 * Ingresos estimados
 */
export interface IEstimatedRevenue {
  videoId: string;
  estimatedImpressions: number;
  estimatedRevenue: number;
  estimatedCpm: number;
}

/**
 * Gasto de advertiser
 */
export interface IAdvertiserSpend {
  advertiserId: string;
  totalSpend: number;
  totalImpressions: number;
  totalClicks: number;
  campaigns: {
    campaignId: string;
    campaignName: string;
    spend: number;
  }[];
}

/**
 * Información de payout
 */
export interface IPayoutInfo {
  channelId: string;
  pendingAmount: number;
  minimumPayout: number;
  nextPayoutDate?: string;
  paymentMethod?: string;
  history: {
    date: string;
    amount: number;
    status: string;
  }[];
}

// =============================================================================
// INTERFACES - AD SERVING
// =============================================================================

/**
 * Respuesta del ad server
 */
export interface IAdDecisionResponse {
  ads: IAd[];
  vastUrl?: string;
  trackingUrls: {
    impression: string;
    click: string;
    complete?: string;
    skip?: string;
  };
}

/**
 * Estimación de audiencia
 */
export interface IAudienceEstimate {
  estimatedSize: number;
  reachPercentage: number;
  demographics: {
    ageGroups: Record<string, number>;
    genders: Record<string, number>;
    countries: Record<string, number>;
  };
}

/**
 * Sugerencia de targeting
 */
export interface ITargetingSuggestion {
  type: string;
  suggestion: string;
  estimatedImpact: number;
  confidence: number;
}

// =============================================================================
// DTOs - ANUNCIOS
// =============================================================================

/**
 * DTO para crear anuncio
 */
export interface CreateAdDto {
  title: string;
  description?: string;
  adType: AdType;
  videoUrl?: string;
  imageUrl?: string;
  clickUrl: string;
  durationSeconds?: number;
  targeting?: ITargetingRules;
  budget?: number;
  cpc?: number;
  cpm?: number;
  startsAt?: string;
  endsAt?: string;
}

/**
 * DTO para actualizar anuncio
 */
export interface UpdateAdDto {
  title?: string;
  description?: string;
  videoUrl?: string;
  imageUrl?: string;
  clickUrl?: string;
  durationSeconds?: number;
  targeting?: ITargetingRules;
  budget?: number;
  cpc?: number;
  cpm?: number;
  startsAt?: string;
  endsAt?: string;
}

/**
 * DTO para actualizar estado
 */
export interface UpdateAdStatusDto {
  status: AdStatus;
}

/**
 * DTO para actualizar estado en bulk
 */
export interface BulkUpdateStatusDto {
  adIds: string[];
  status: AdStatus;
}

/**
 * DTO para query de anuncios
 */
export interface AdsQueryDto {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: AdStatus;
  adType?: AdType;
  search?: string;
}

// =============================================================================
// DTOs - CAMPAÑAS
// =============================================================================

/**
 * DTO para crear campaña
 */
export interface CreateCampaignDto {
  name: string;
  description?: string;
  budget: number;
  dailyBudget?: number;
  startsAt: string;
  endsAt: string;
  targeting?: ITargetingRules;
  adIds?: string[];
}

/**
 * DTO para actualizar campaña
 */
export interface UpdateCampaignDto {
  name?: string;
  description?: string;
  budget?: number;
  dailyBudget?: number;
  startsAt?: string;
  endsAt?: string;
  targeting?: ITargetingRules;
}

/**
 * DTO para query de campañas
 */
export interface CampaignsQueryDto {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: CampaignStatus;
  search?: string;
}

// =============================================================================
// DTOs - TRACKING
// =============================================================================

/**
 * DTO para registrar impresión
 */
export interface RecordImpressionDto {
  adId: string;
  userId?: string;
  videoId?: string;
  deviceType?: string;
  ipAddress?: string;
  userAgent?: string;
  country?: string;
}

/**
 * DTO para registrar click
 */
export interface RecordClickDto {
  impressionId: string;
}

/**
 * DTO para registrar conversión
 */
export interface RecordConversionDto {
  impressionId: string;
  value?: number;
}

// =============================================================================
// DTOs - AD SERVING
// =============================================================================

/**
 * DTO para solicitar anuncio
 */
export interface AdDecisionRequestDto {
  videoId: string;
  userId?: string;
  deviceType?: string;
  country?: string;
  language?: string;
  ipAddress?: string;
  userAgent?: string;
  slotType: AdSlotType;
  maxAds?: number;
  maxDuration?: number;
  excludeAds?: string[];
}

// =============================================================================
// DTOs - ANALYTICS
// =============================================================================

/**
 * DTO para query de analytics
 */
export interface AnalyticsQueryDto {
  startDate?: string;
  endDate?: string;
  granularity?: 'hour' | 'day' | 'week' | 'month';
}

/**
 * DTO para estimar audiencia
 */
export interface AudienceEstimateDto {
  countries?: string[];
  deviceTypes?: DeviceType[];
  minAge?: number;
  maxAge?: number;
  categories?: string[];
}

// =============================================================================
// RESPONSES
// =============================================================================

/**
 * Respuesta paginada de anuncios
 */
export interface AdsResponse {
  data: IAd[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Respuesta paginada de campañas
 */
export interface CampaignsResponse {
  data: ICampaign[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Respuesta paginada de impresiones
 */
export interface ImpressionsResponse {
  data: IAdImpression[];
  total: number;
  page: number;
  limit: number;
}

// =============================================================================
// CONSTANTS
// =============================================================================

/**
 * Iconos por tipo de anuncio
 */
export const AD_TYPE_ICONS: Record<AdType, string> = {
  [AdType.VIDEO]: '🎬',
  [AdType.BANNER]: '🖼️',
  [AdType.OVERLAY]: '📺',
  [AdType.SPONSORED]: '⭐',
};

/**
 * Nombres de tipos de anuncio
 */
export const AD_TYPE_NAMES: Record<AdType, string> = {
  [AdType.VIDEO]: 'Video',
  [AdType.BANNER]: 'Banner',
  [AdType.OVERLAY]: 'Overlay',
  [AdType.SPONSORED]: 'Patrocinado',
};

/**
 * Colores por estado de anuncio
 */
export const AD_STATUS_COLORS: Record<AdStatus, string> = {
  [AdStatus.DRAFT]: 'bg-gray-100 text-gray-700',
  [AdStatus.ACTIVE]: 'bg-green-100 text-green-700',
  [AdStatus.PAUSED]: 'bg-yellow-100 text-yellow-700',
  [AdStatus.COMPLETED]: 'bg-blue-100 text-blue-700',
  [AdStatus.CANCELLED]: 'bg-red-100 text-red-700',
};

/**
 * Nombres de estados de anuncio
 */
export const AD_STATUS_NAMES: Record<AdStatus, string> = {
  [AdStatus.DRAFT]: 'Borrador',
  [AdStatus.ACTIVE]: 'Activo',
  [AdStatus.PAUSED]: 'Pausado',
  [AdStatus.COMPLETED]: 'Completado',
  [AdStatus.CANCELLED]: 'Cancelado',
};

/**
 * Iconos por estado de anuncio
 */
export const AD_STATUS_ICONS: Record<AdStatus, string> = {
  [AdStatus.DRAFT]: '📝',
  [AdStatus.ACTIVE]: '✅',
  [AdStatus.PAUSED]: '⏸️',
  [AdStatus.COMPLETED]: '🏁',
  [AdStatus.CANCELLED]: '❌',
};

/**
 * Nombres de estados de campaña
 */
export const CAMPAIGN_STATUS_NAMES: Record<CampaignStatus, string> = {
  [CampaignStatus.DRAFT]: 'Borrador',
  [CampaignStatus.ACTIVE]: 'Activa',
  [CampaignStatus.PAUSED]: 'Pausada',
  [CampaignStatus.COMPLETED]: 'Completada',
  [CampaignStatus.CANCELLED]: 'Cancelada',
};

/**
 * Colores de estados de campaña
 */
export const CAMPAIGN_STATUS_COLORS: Record<CampaignStatus, string> = {
  [CampaignStatus.DRAFT]: 'bg-gray-100 text-gray-700',
  [CampaignStatus.ACTIVE]: 'bg-green-100 text-green-700',
  [CampaignStatus.PAUSED]: 'bg-yellow-100 text-yellow-700',
  [CampaignStatus.COMPLETED]: 'bg-blue-100 text-blue-700',
  [CampaignStatus.CANCELLED]: 'bg-red-100 text-red-700',
};

/**
 * Nombres de tipos de slot
 */
export const SLOT_TYPE_NAMES: Record<AdSlotType, string> = {
  [AdSlotType.PRE_ROLL]: 'Pre-roll',
  [AdSlotType.MID_ROLL]: 'Mid-roll',
  [AdSlotType.POST_ROLL]: 'Post-roll',
  [AdSlotType.DISPLAY]: 'Display',
};

/**
 * Nombres de tipos de dispositivo
 */
export const DEVICE_TYPE_NAMES: Record<DeviceType, string> = {
  [DeviceType.MOBILE]: 'Móvil',
  [DeviceType.DESKTOP]: 'Escritorio',
  [DeviceType.TABLET]: 'Tablet',
  [DeviceType.TV]: 'TV',
  [DeviceType.CONSOLE]: 'Consola',
};

/**
 * Iconos de tipos de dispositivo
 */
export const DEVICE_TYPE_ICONS: Record<DeviceType, string> = {
  [DeviceType.MOBILE]: '📱',
  [DeviceType.DESKTOP]: '🖥️',
  [DeviceType.TABLET]: '📲',
  [DeviceType.TV]: '📺',
  [DeviceType.CONSOLE]: '🎮',
};
