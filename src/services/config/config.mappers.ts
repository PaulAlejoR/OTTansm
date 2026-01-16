/**
 * Config Mappers
 * 
 * Utility functions for transforming configuration data for UI display.
 * Provides consistent formatting and mapping across components.
 */

import type {
  SiteConfig,
  SeoConfig,
  EmailConfig,
  StreamingConfig,
  CdnConfig,
  ThemeConfig,
  FeatureFlag,
  Integration,
} from '@/types/config.types';

// ============================================================================
// Display Types
// ============================================================================

export interface SiteConfigDisplay {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
  maintenanceMode: boolean;
  maintenanceModeLabel: string;
  contactEmail: string;
  supportUrl: string | null;
}

export interface SeoConfigDisplay {
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultKeywords: string[];
  ogImage: string | null;
  twitterHandle: string | null;
  enableSitemap: boolean;
  enableRobots: boolean;
}

export interface StreamingConfigDisplay {
  maxBitrate: string;
  maxBitrateValue: number;
  supportedQualities: string[];
  defaultQuality: string;
  bufferSize: string;
  enableAdaptive: boolean;
  enableDrm: boolean;
  drmProvider: string | null;
}

export interface CdnConfigDisplay {
  provider: string;
  baseUrl: string;
  region: string;
  cacheEnabled: boolean;
  cacheTtl: string;
  enableCompression: boolean;
  enableHttps: boolean;
}

export interface FeatureFlagDisplay {
  id: string;
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  enabledLabel: string;
  enabledColor: string;
  enabledBgColor: string;
  percentage: number;
  percentageLabel: string;
  environments: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IntegrationDisplay {
  id: string;
  name: string;
  type: string;
  typeLabel: string;
  enabled: boolean;
  enabledLabel: string;
  statusColor: string;
  statusBgColor: string;
  lastSync: string | null;
  lastSyncRelative: string | null;
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Format bytes to human readable string
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Format bitrate to human readable string
 */
function formatBitrate(bps: number): string {
  if (bps >= 1000000) {
    return `${(bps / 1000000).toFixed(1)} Mbps`;
  }
  if (bps >= 1000) {
    return `${(bps / 1000).toFixed(0)} Kbps`;
  }
  return `${bps} bps`;
}

/**
 * Format seconds to human readable duration
 */
function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)}h`;
  return `${Math.round(seconds / 86400)}d`;
}

/**
 * Format date to relative time string
 */
function formatRelativeTime(dateString: string | null): string | null {
  if (!dateString) return null;
  
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  
  if (diffSecs < 60) return 'just now';
  if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
  if (diffSecs < 86400) return `${Math.floor(diffSecs / 3600)}h ago`;
  return `${Math.floor(diffSecs / 86400)}d ago`;
}

/**
 * Get integration type label
 */
function getIntegrationTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    payment: 'Payment',
    analytics: 'Analytics',
    email: 'Email',
    cdn: 'CDN',
    storage: 'Storage',
    auth: 'Authentication',
    social: 'Social',
    advertising: 'Advertising',
  };
  return labels[type] || type;
}

// ============================================================================
// Mapper Functions
// ============================================================================

/**
 * Map site config to display format
 */
export function mapSiteConfigToDisplay(config: SiteConfig): SiteConfigDisplay {
  return {
    siteName: config.siteName,
    siteDescription: config.siteDescription || '',
    siteUrl: config.siteUrl,
    logoUrl: config.logoUrl || null,
    faviconUrl: config.faviconUrl || null,
    primaryColor: config.primaryColor || '#000000',
    secondaryColor: config.secondaryColor || '#ffffff',
    maintenanceMode: config.maintenanceMode || false,
    maintenanceModeLabel: config.maintenanceMode ? 'Enabled' : 'Disabled',
    contactEmail: config.contactEmail || '',
    supportUrl: config.supportUrl || null,
  };
}

/**
 * Map SEO config to display format
 */
export function mapSeoConfigToDisplay(config: SeoConfig): SeoConfigDisplay {
  return {
    defaultTitle: config.defaultTitle || '',
    titleTemplate: config.titleTemplate || '%s',
    defaultDescription: config.defaultDescription || '',
    defaultKeywords: config.defaultKeywords || [],
    ogImage: config.ogImage || null,
    twitterHandle: config.twitterHandle || null,
    enableSitemap: config.enableSitemap ?? true,
    enableRobots: config.enableRobots ?? true,
  };
}

/**
 * Map streaming config to display format
 */
export function mapStreamingConfigToDisplay(config: StreamingConfig): StreamingConfigDisplay {
  return {
    maxBitrate: formatBitrate(config.maxBitrate || 0),
    maxBitrateValue: config.maxBitrate || 0,
    supportedQualities: config.supportedQualities || [],
    defaultQuality: config.defaultQuality || 'auto',
    bufferSize: formatBytes(config.bufferSize || 0),
    enableAdaptive: config.enableAdaptive ?? true,
    enableDrm: config.enableDrm ?? false,
    drmProvider: config.drmProvider || null,
  };
}

/**
 * Map CDN config to display format
 */
export function mapCdnConfigToDisplay(config: CdnConfig): CdnConfigDisplay {
  return {
    provider: config.provider || 'default',
    baseUrl: config.baseUrl || '',
    region: config.region || 'global',
    cacheEnabled: config.cacheEnabled ?? true,
    cacheTtl: formatDuration(config.cacheTtl || 0),
    enableCompression: config.enableCompression ?? true,
    enableHttps: config.enableHttps ?? true,
  };
}

/**
 * Map feature flag to display format
 */
export function mapFeatureFlagToDisplay(flag: FeatureFlag): FeatureFlagDisplay {
  return {
    id: flag.id,
    key: flag.key,
    name: flag.name,
    description: flag.description || '',
    enabled: flag.enabled ?? false,
    enabledLabel: flag.enabled ? 'Enabled' : 'Disabled',
    enabledColor: flag.enabled ? 'text-green-600' : 'text-gray-600',
    enabledBgColor: flag.enabled ? 'bg-green-100' : 'bg-gray-100',
    percentage: flag.percentage || 100,
    percentageLabel: `${flag.percentage || 100}%`,
    environments: flag.environments || [],
    createdAt: new Date(flag.createdAt).toLocaleString(),
    updatedAt: new Date(flag.updatedAt).toLocaleString(),
  };
}

/**
 * Map integration to display format
 */
export function mapIntegrationToDisplay(integration: Integration): IntegrationDisplay {
  return {
    id: integration.id,
    name: integration.name,
    type: integration.type,
    typeLabel: getIntegrationTypeLabel(integration.type),
    enabled: integration.enabled ?? false,
    enabledLabel: integration.enabled ? 'Active' : 'Inactive',
    statusColor: integration.enabled ? 'text-green-600' : 'text-gray-600',
    statusBgColor: integration.enabled ? 'bg-green-100' : 'bg-gray-100',
    lastSync: integration.lastSync ? new Date(integration.lastSync).toLocaleString() : null,
    lastSyncRelative: formatRelativeTime(integration.lastSync || null),
  };
}

/**
 * Map array of feature flags to display format
 */
export function mapFeatureFlagsToDisplay(flags: FeatureFlag[]): FeatureFlagDisplay[] {
  return flags.map(mapFeatureFlagToDisplay);
}

/**
 * Map array of integrations to display format
 */
export function mapIntegrationsToDisplay(integrations: Integration[]): IntegrationDisplay[] {
  return integrations.map(mapIntegrationToDisplay);
}
