/**
 * Tipos para configuración del sistema admin
 */

// ============ ENUMS ============

export enum ConfigCategory {
  GENERAL = 'general',
  SEO = 'seo',
  EMAIL = 'email',
  STREAMING = 'streaming',
  CDN = 'cdn',
  THEME = 'theme',
  FEATURES = 'features',
  INTEGRATIONS = 'integrations',
}

export enum FeatureFlagStatus {
  ENABLED = 'enabled',
  DISABLED = 'disabled',
  BETA = 'beta',
  AB_TEST = 'ab_test',
}

export enum IntegrationType {
  ANALYTICS = 'analytics',
  PAYMENT = 'payment',
  SOCIAL = 'social',
  VIDEO = 'video',
  STORAGE = 'storage',
}

// ============ INTERFACES ============

/**
 * Configuración general del sitio
 */
export interface SiteConfig {
  id: string;
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  logo?: string;
  logoUrl?: string;
  favicon?: string;
  faviconUrl?: string;
  language: string;
  timezone: string;
  maintenanceMode: boolean;
  contactEmail: string;
  supportUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Configuración SEO
 */
export interface SeoConfig {
  id: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  defaultTitle?: string;
  titleTemplate?: string;
  defaultDescription?: string;
  defaultKeywords?: string[];
  ogImage?: string;
  twitterHandle?: string;
  canonicalUrl?: string;
  robotsTxt: string;
  sitemapEnabled: boolean;
  enableSitemap?: boolean;
  enableRobots?: boolean;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
  structuredData?: Record<string, unknown>;
  updatedAt: string;
}

/**
 * Configuración de email
 */
export interface EmailConfig {
  id: string;
  provider: 'smtp' | 'sendgrid' | 'mailgun' | 'ses';
  fromName: string;
  fromEmail: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpSecure?: boolean;
  apiKey?: string;
  templates: EmailTemplate[];
  updatedAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
  variables: string[];
  isActive: boolean;
}

/**
 * Configuración de streaming
 */
export interface StreamingConfig {
  id: string;
  rtmpUrl: string;
  hlsUrl: string;
  defaultQuality: 'auto' | '1080p' | '720p' | '480p' | '360p';
  allowedQualities: string[];
  supportedQualities?: string[];
  maxBitrate: number;
  bufferSize?: number;
  latencyMode: 'normal' | 'low' | 'ultra_low';
  recordingEnabled: boolean;
  enableAdaptive?: boolean;
  enableDrm?: boolean;
  drmProvider?: string;
  dvr: boolean;
  dvrWindowMinutes: number;
  transcoding: {
    enabled: boolean;
    presets: string[];
  };
  updatedAt: string;
}

/**
 * Configuración de CDN
 */
export interface CdnConfig {
  id: string;
  provider: 'cloudflare' | 'fastly' | 'akamai' | 'cloudfront' | 'custom';
  baseUrl: string;
  videoUrl: string;
  imageUrl: string;
  cacheEnabled: boolean;
  cacheTtl: number;
  regions: string[];
  region?: string;
  enableCompression?: boolean;
  enableHttps?: boolean;
  purgeToken?: string;
  customHeaders?: Record<string, string>;
  updatedAt: string;
}

/**
 * Configuración de tema
 */
export interface ThemeConfig {
  id: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  darkMode: boolean;
  fontFamily: string;
  borderRadius: string;
  customCss?: string;
  updatedAt: string;
}

/**
 * Feature Flag
 */
export interface FeatureFlag {
  id: string;
  key: string;
  name: string;
  description?: string;
  status: FeatureFlagStatus;
  enabled?: boolean;
  percentage?: number; // Para A/B testing
  enabledForUsers?: string[];
  enabledForRoles?: string[];
  environments?: string[];
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Integración externa
 */
export interface Integration {
  id: string;
  name: string;
  type: IntegrationType;
  provider: string;
  isEnabled: boolean;
  enabled?: boolean;
  config: Record<string, unknown>;
  credentials?: {
    apiKey?: string;
    clientId?: string;
    clientSecret?: string;
    webhookUrl?: string;
  };
  webhooks?: IntegrationWebhook[];
  lastSyncAt?: string;
  lastSync?: string;
  status: 'connected' | 'disconnected' | 'error';
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IntegrationWebhook {
  id: string;
  event: string;
  url: string;
  isActive: boolean;
  secret?: string;
}

// ============ DTOs ============

export interface UpdateSiteConfigDto {
  siteName?: string;
  siteDescription?: string;
  siteUrl?: string;
  logo?: string;
  favicon?: string;
  language?: string;
  timezone?: string;
  maintenanceMode?: boolean;
  contactEmail?: string;
  supportUrl?: string;
}

export interface UpdateSeoConfigDto {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  ogImage?: string;
  twitterHandle?: string;
  canonicalUrl?: string;
  robotsTxt?: string;
  sitemapEnabled?: boolean;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
}

export interface UpdateEmailConfigDto {
  provider?: 'smtp' | 'sendgrid' | 'mailgun' | 'ses';
  fromName?: string;
  fromEmail?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPassword?: string;
  smtpSecure?: boolean;
  apiKey?: string;
}

export interface CreateFeatureFlagDto {
  key: string;
  name: string;
  description?: string;
  status: FeatureFlagStatus;
  percentage?: number;
  enabledForUsers?: string[];
  enabledForRoles?: string[];
}

export interface UpdateFeatureFlagDto {
  name?: string;
  description?: string;
  status?: FeatureFlagStatus;
  percentage?: number;
  enabledForUsers?: string[];
  enabledForRoles?: string[];
}

export interface CreateIntegrationDto {
  name: string;
  type: IntegrationType;
  provider: string;
  config: Record<string, unknown>;
  credentials?: {
    apiKey?: string;
    clientId?: string;
    clientSecret?: string;
  };
}

export interface UpdateIntegrationDto {
  name?: string;
  isEnabled?: boolean;
  config?: Record<string, unknown>;
  credentials?: {
    apiKey?: string;
    clientId?: string;
    clientSecret?: string;
  };
}

// ============ RESPONSES ============

export interface ConfigResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface AllConfigResponse {
  site: SiteConfig;
  seo: SeoConfig;
  email: EmailConfig;
  streaming: StreamingConfig;
  cdn: CdnConfig;
  theme: ThemeConfig;
}
