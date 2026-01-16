/**
 * Config Service Layer
 * 
 * Provides business logic and higher-level operations for configuration management.
 * Wraps API calls with caching and convenience methods.
 */

import { ConfigApi } from './config.api';

// Re-export API for convenience
export { ConfigApi };

// ============================================================================
// Types
// ============================================================================

export interface ConfigServiceOptions {
  cacheEnabled?: boolean;
  cacheTTL?: number;
}

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

// ============================================================================
// Config Service Class
// ============================================================================

export class ConfigService {
  private options: Required<ConfigServiceOptions>;
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  constructor(options: ConfigServiceOptions = {}) {
    this.options = {
      cacheEnabled: true,
      cacheTTL: 5 * 60 * 1000, // 5 minutes default
      ...options,
    };
  }

  // ============ Cache Methods ============

  private getCached<T>(key: string): T | null {
    if (!this.options.cacheEnabled) return null;
    
    const entry = this.cache.get(key);
    if (!entry) return null;
    
    const isExpired = Date.now() - entry.timestamp > this.options.cacheTTL;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data as T;
  }

  private setCache<T>(key: string, data: T): void {
    if (!this.options.cacheEnabled) return;
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  public clearCache(pattern?: string): void {
    if (pattern) {
      Array.from(this.cache.keys())
        .filter(key => key.includes(pattern))
        .forEach(key => this.cache.delete(key));
    } else {
      this.cache.clear();
    }
  }

  // ============ Config Methods ============

  /**
   * Get all configuration (with caching)
   */
  async getAllConfig() {
    const cacheKey = 'all-config';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const config = await ConfigApi.getAllConfig();
    this.setCache(cacheKey, config);
    return config;
  }

  /**
   * Get site configuration (with caching)
   */
  async getSiteConfig() {
    const cacheKey = 'site-config';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const config = await ConfigApi.getSiteConfig();
    this.setCache(cacheKey, config);
    return config;
  }

  /**
   * Get SEO configuration (with caching)
   */
  async getSeoConfig() {
    const cacheKey = 'seo-config';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const config = await ConfigApi.getSeoConfig();
    this.setCache(cacheKey, config);
    return config;
  }

  /**
   * Get streaming configuration (with caching)
   */
  async getStreamingConfig() {
    const cacheKey = 'streaming-config';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const config = await ConfigApi.getStreamingConfig();
    this.setCache(cacheKey, config);
    return config;
  }

  /**
   * Get CDN configuration (with caching)
   */
  async getCdnConfig() {
    const cacheKey = 'cdn-config';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const config = await ConfigApi.getCdnConfig();
    this.setCache(cacheKey, config);
    return config;
  }

  /**
   * Get feature flags (with caching)
   */
  async getFeatureFlags() {
    const cacheKey = 'feature-flags';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    const flags = await ConfigApi.getFeatureFlags();
    this.setCache(cacheKey, flags);
    return flags;
  }

  /**
   * Check if a feature flag is enabled
   */
  async isFeatureEnabled(flagKey: string): Promise<boolean> {
    const flags = await this.getFeatureFlags();
    const flagsArray = Array.isArray(flags) ? flags : [];
    const flag = flagsArray.find((f: { key: string; enabled: boolean }) => f.key === flagKey);
    return flag?.enabled ?? false;
  }

  /**
   * Invalidate config cache after updates
   */
  invalidateConfigCache(): void {
    this.clearCache();
  }
}

// ============================================================================
// Default Instance
// ============================================================================

export const configService = new ConfigService();
