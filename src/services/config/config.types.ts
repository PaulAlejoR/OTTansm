/**
 * Config Types
 * 
 * Re-exports all types from config API and mappers for convenient imports.
 */

// Re-export types from main types file
export type {
  SiteConfig,
  SeoConfig,
  EmailConfig,
  StreamingConfig,
  CdnConfig,
  ThemeConfig,
  FeatureFlag,
  Integration,
  AllConfigResponse,
  UpdateSiteConfigDto,
  UpdateSeoConfigDto,
  UpdateEmailConfigDto,
  CreateFeatureFlagDto,
  UpdateFeatureFlagDto,
  CreateIntegrationDto,
  UpdateIntegrationDto,
  ConfigResponse,
} from '@/types/config.types';

// Re-export display types from mappers
export type {
  SiteConfigDisplay,
  SeoConfigDisplay,
  StreamingConfigDisplay,
  CdnConfigDisplay,
  FeatureFlagDisplay,
  IntegrationDisplay,
} from './config.mappers';

// Re-export service types
export type {
  ConfigServiceOptions,
} from './config.service';
