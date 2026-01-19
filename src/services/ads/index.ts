/**
 * Ads Module - Exports
 */

export { adsApi, default as AdsApi } from './ads.api';
export { adsService, default as AdsService } from './ads.service';

// Re-export utilities
export {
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
} from './ads.service';
