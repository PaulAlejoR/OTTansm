/**
 * Ads Service - Utilidades y formateadores para publicidad
 */

import {
  AdType,
  AdStatus,
  CampaignStatus,
  AdSlotType,
  DeviceType,
  IAd,
  ICampaign,
  IAdStats,
  ICampaignStats,
  ICampaignBudget,
  IAdsOverview,
  ITargetingRules,
  AD_TYPE_ICONS,
  AD_TYPE_NAMES,
  AD_STATUS_COLORS,
  AD_STATUS_NAMES,
  AD_STATUS_ICONS,
  CAMPAIGN_STATUS_NAMES,
  CAMPAIGN_STATUS_COLORS,
  SLOT_TYPE_NAMES,
  DEVICE_TYPE_NAMES,
  DEVICE_TYPE_ICONS,
} from '@/types/ads.types';

// =============================================================================
// AD TYPE UTILITIES
// =============================================================================

/**
 * Obtener icono de tipo de anuncio
 */
export function getAdTypeIcon(type: AdType): string {
  return AD_TYPE_ICONS[type] || '📢';
}

/**
 * Obtener nombre de tipo de anuncio
 */
export function getAdTypeName(type: AdType): string {
  return AD_TYPE_NAMES[type] || type;
}

/**
 * Formatear tipo de anuncio
 */
export function formatAdType(type: AdType): string {
  return `${getAdTypeIcon(type)} ${getAdTypeName(type)}`;
}

// =============================================================================
// AD STATUS UTILITIES
// =============================================================================

/**
 * Obtener nombre de estado de anuncio
 */
export function getAdStatusName(status: AdStatus): string {
  return AD_STATUS_NAMES[status] || status;
}

/**
 * Obtener color de estado de anuncio
 */
export function getAdStatusColor(status: AdStatus): string {
  return AD_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
}

/**
 * Obtener icono de estado de anuncio
 */
export function getAdStatusIcon(status: AdStatus): string {
  return AD_STATUS_ICONS[status] || '❓';
}

/**
 * Formatear estado de anuncio
 */
export function formatAdStatus(status: AdStatus): string {
  return `${getAdStatusIcon(status)} ${getAdStatusName(status)}`;
}

/**
 * Verificar si el anuncio está activo
 */
export function isAdActive(ad: IAd): boolean {
  return ad.status === AdStatus.ACTIVE;
}

/**
 * Verificar si el anuncio puede ser activado
 */
export function canActivateAd(ad: IAd): boolean {
  return ad.status === AdStatus.DRAFT || ad.status === AdStatus.PAUSED;
}

// =============================================================================
// CAMPAIGN STATUS UTILITIES
// =============================================================================

/**
 * Obtener nombre de estado de campaña
 */
export function getCampaignStatusName(status: CampaignStatus): string {
  return CAMPAIGN_STATUS_NAMES[status] || status;
}

/**
 * Obtener color de estado de campaña
 */
export function getCampaignStatusColor(status: CampaignStatus): string {
  return CAMPAIGN_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
}

/**
 * Verificar si la campaña está activa
 */
export function isCampaignActive(campaign: ICampaign): boolean {
  return campaign.status === CampaignStatus.ACTIVE;
}

// =============================================================================
// SLOT TYPE UTILITIES
// =============================================================================

/**
 * Obtener nombre de tipo de slot
 */
export function getSlotTypeName(type: AdSlotType): string {
  return SLOT_TYPE_NAMES[type] || type;
}

// =============================================================================
// DEVICE TYPE UTILITIES
// =============================================================================

/**
 * Obtener nombre de tipo de dispositivo
 */
export function getDeviceTypeName(type: DeviceType): string {
  return DEVICE_TYPE_NAMES[type] || type;
}

/**
 * Obtener icono de tipo de dispositivo
 */
export function getDeviceTypeIcon(type: DeviceType): string {
  return DEVICE_TYPE_ICONS[type] || '📱';
}

// =============================================================================
// METRICS UTILITIES
// =============================================================================

/**
 * Calcular CTR (Click-Through Rate)
 */
export function calculateCTR(clicks: number, impressions: number): number {
  if (impressions === 0) return 0;
  return (clicks / impressions) * 100;
}

/**
 * Calcular CVR (Conversion Rate)
 */
export function calculateCVR(conversions: number, clicks: number): number {
  if (clicks === 0) return 0;
  return (conversions / clicks) * 100;
}

/**
 * Calcular CPM (Cost Per Mille)
 */
export function calculateCPM(cost: number, impressions: number): number {
  if (impressions === 0) return 0;
  return (cost / impressions) * 1000;
}

/**
 * Calcular CPC (Cost Per Click)
 */
export function calculateCPC(cost: number, clicks: number): number {
  if (clicks === 0) return 0;
  return cost / clicks;
}

/**
 * Calcular CPA (Cost Per Acquisition)
 */
export function calculateCPA(cost: number, conversions: number): number {
  if (conversions === 0) return 0;
  return cost / conversions;
}

/**
 * Calcular ROAS (Return on Ad Spend)
 */
export function calculateROAS(revenue: number, spend: number): number {
  if (spend === 0) return 0;
  return revenue / spend;
}

/**
 * Calcular eCPM (Effective CPM)
 */
export function calculateECPM(revenue: number, impressions: number): number {
  if (impressions === 0) return 0;
  return (revenue / impressions) * 1000;
}

// =============================================================================
// FORMAT UTILITIES
// =============================================================================

/**
 * Formatear CTR para mostrar
 */
export function formatCTR(clicks: number, impressions: number): string {
  const ctr = calculateCTR(clicks, impressions);
  return `${ctr.toFixed(2)}%`;
}

/**
 * Formatear CVR para mostrar
 */
export function formatCVR(conversions: number, clicks: number): string {
  const cvr = calculateCVR(conversions, clicks);
  return `${cvr.toFixed(2)}%`;
}

/**
 * Formatear dinero
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formatear número grande
 */
export function formatNumber(num: number): string {
  if (num < 1000) return String(num);
  if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
  if (num < 1000000000) return `${(num / 1000000).toFixed(1)}M`;
  return `${(num / 1000000000).toFixed(1)}B`;
}

/**
 * Formatear número con separadores
 */
export function formatNumberWithSeparator(num: number): string {
  return num.toLocaleString('es-ES');
}

/**
 * Formatear porcentaje
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Formatear duración en segundos
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return `${hours}h ${remainingMins}m`;
}

// =============================================================================
// AD UTILITIES
// =============================================================================

/**
 * Formatear estadísticas de anuncio
 */
export function formatAdStats(stats: IAdStats): string {
  const parts: string[] = [];
  if (stats.impressions > 0) parts.push(`${formatNumber(stats.impressions)} impresiones`);
  if (stats.clicks > 0) parts.push(`${formatNumber(stats.clicks)} clicks`);
  if (stats.ctr > 0) parts.push(`${stats.ctr.toFixed(2)}% CTR`);
  return parts.join(' · ') || 'Sin estadísticas';
}

/**
 * Calcular rendimiento del anuncio
 */
export function getAdPerformance(ad: IAd): 'excellent' | 'good' | 'average' | 'poor' {
  const ctr = calculateCTR(ad.clicks, ad.impressions);
  if (ctr >= 3) return 'excellent';
  if (ctr >= 1.5) return 'good';
  if (ctr >= 0.5) return 'average';
  return 'poor';
}

/**
 * Obtener color de rendimiento
 */
export function getPerformanceColor(performance: 'excellent' | 'good' | 'average' | 'poor'): string {
  const colors = {
    excellent: 'text-green-600',
    good: 'text-blue-600',
    average: 'text-yellow-600',
    poor: 'text-red-600',
  };
  return colors[performance];
}

/**
 * Obtener nombre de rendimiento
 */
export function getPerformanceName(performance: 'excellent' | 'good' | 'average' | 'poor'): string {
  const names = {
    excellent: 'Excelente',
    good: 'Bueno',
    average: 'Promedio',
    poor: 'Bajo',
  };
  return names[performance];
}

// =============================================================================
// CAMPAIGN UTILITIES
// =============================================================================

/**
 * Formatear estadísticas de campaña
 */
export function formatCampaignStats(stats: ICampaignStats): string {
  const parts: string[] = [];
  if (stats.impressions > 0) parts.push(`${formatNumber(stats.impressions)} impresiones`);
  if (stats.clicks > 0) parts.push(`${formatNumber(stats.clicks)} clicks`);
  if (stats.spend > 0) parts.push(`${formatCurrency(stats.spend)} gastado`);
  return parts.join(' · ') || 'Sin actividad';
}

/**
 * Calcular porcentaje de presupuesto usado
 */
export function getBudgetUsagePercentage(budget: ICampaignBudget): number {
  if (budget.budget === 0) return 0;
  return (budget.spent / budget.budget) * 100;
}

/**
 * Obtener estado del presupuesto
 */
export function getBudgetStatus(budget: ICampaignBudget): 'healthy' | 'warning' | 'critical' {
  const percentage = getBudgetUsagePercentage(budget);
  if (percentage >= 90) return 'critical';
  if (percentage >= 70) return 'warning';
  return 'healthy';
}

/**
 * Obtener color del presupuesto
 */
export function getBudgetColor(status: 'healthy' | 'warning' | 'critical'): string {
  const colors = {
    healthy: 'text-green-600',
    warning: 'text-yellow-600',
    critical: 'text-red-600',
  };
  return colors[status];
}

// =============================================================================
// TARGETING UTILITIES
// =============================================================================

/**
 * Formatear reglas de targeting
 */
export function formatTargetingRules(rules: ITargetingRules): string[] {
  const parts: string[] = [];
  
  if (rules.demographics) {
    if (rules.demographics.minAge || rules.demographics.maxAge) {
      const ageRange = `${rules.demographics.minAge || 0}-${rules.demographics.maxAge || '∞'} años`;
      parts.push(`👤 ${ageRange}`);
    }
    if (rules.demographics.languages?.length) {
      parts.push(`🌐 ${rules.demographics.languages.join(', ')}`);
    }
  }
  
  if (rules.geographic?.countries?.length) {
    parts.push(`📍 ${rules.geographic.countries.join(', ')}`);
  }
  
  if (rules.device?.deviceTypes?.length) {
    const devices = rules.device.deviceTypes.map(d => getDeviceTypeIcon(d)).join(' ');
    parts.push(devices);
  }
  
  if (rules.schedule) {
    if (rules.schedule.startHour !== undefined && rules.schedule.endHour !== undefined) {
      parts.push(`🕐 ${rules.schedule.startHour}:00 - ${rules.schedule.endHour}:00`);
    }
  }
  
  return parts;
}

/**
 * Verificar si el targeting está configurado
 */
export function hasTargetingRules(rules?: ITargetingRules): boolean {
  if (!rules) return false;
  return !!(
    rules.demographics?.minAge ||
    rules.demographics?.maxAge ||
    rules.demographics?.genders?.length ||
    rules.demographics?.languages?.length ||
    rules.geographic?.countries?.length ||
    rules.device?.deviceTypes?.length ||
    rules.content?.categories?.length ||
    rules.schedule?.daysOfWeek?.length
  );
}

// =============================================================================
// DATE UTILITIES
// =============================================================================

/**
 * Formatear fecha relativa
 */
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'Ahora mismo';
  if (diffMins < 60) return `Hace ${diffMins} ${diffMins === 1 ? 'minuto' : 'minutos'}`;
  if (diffHours < 24) return `Hace ${diffHours} ${diffHours === 1 ? 'hora' : 'horas'}`;
  if (diffDays < 7) return `Hace ${diffDays} ${diffDays === 1 ? 'día' : 'días'}`;
  
  return then.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formatear fecha completa
 */
export function formatFullDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Formatear rango de fechas
 */
export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate).toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric',
  });
  const end = new Date(endDate).toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${start} - ${end}`;
}

/**
 * Verificar si la fecha está en el pasado
 */
export function isDatePast(date: string): boolean {
  return new Date(date) < new Date();
}

/**
 * Verificar si la fecha está en el futuro
 */
export function isDateFuture(date: string): boolean {
  return new Date(date) > new Date();
}

/**
 * Calcular días restantes
 */
export function getDaysRemaining(endDate: string): number {
  const now = new Date();
  const end = new Date(endDate);
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

// =============================================================================
// OVERVIEW UTILITIES
// =============================================================================

/**
 * Formatear overview de ads
 */
export function formatAdsOverview(overview: IAdsOverview): string {
  const parts: string[] = [];
  parts.push(`${formatNumber(overview.totalImpressions)} impresiones`);
  parts.push(`${formatCurrency(overview.totalRevenue)} ingresos`);
  parts.push(`${overview.activeAds} anuncios activos`);
  return parts.join(' · ');
}

// =============================================================================
// EXPORT SERVICE
// =============================================================================

export const adsService = {
  // Ad Type
  getAdTypeIcon,
  getAdTypeName,
  formatAdType,

  // Ad Status
  getAdStatusName,
  getAdStatusColor,
  getAdStatusIcon,
  formatAdStatus,
  isAdActive,
  canActivateAd,

  // Campaign Status
  getCampaignStatusName,
  getCampaignStatusColor,
  isCampaignActive,

  // Slot Type
  getSlotTypeName,

  // Device Type
  getDeviceTypeName,
  getDeviceTypeIcon,

  // Metrics
  calculateCTR,
  calculateCVR,
  calculateCPM,
  calculateCPC,
  calculateCPA,
  calculateROAS,
  calculateECPM,

  // Format
  formatCTR,
  formatCVR,
  formatCurrency,
  formatNumber,
  formatNumberWithSeparator,
  formatPercentage,
  formatDuration,

  // Ad
  formatAdStats,
  getAdPerformance,
  getPerformanceColor,
  getPerformanceName,

  // Campaign
  formatCampaignStats,
  getBudgetUsagePercentage,
  getBudgetStatus,
  getBudgetColor,

  // Targeting
  formatTargetingRules,
  hasTargetingRules,

  // Date
  formatRelativeTime,
  formatFullDate,
  formatDateRange,
  isDatePast,
  isDateFuture,
  getDaysRemaining,

  // Overview
  formatAdsOverview,
};

export default adsService;
