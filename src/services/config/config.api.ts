/**
 * API Service para Configuración del Sistema
 */

import { apiClient } from '@/lib/api/client';
import type {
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

const BASE_URL = '/admin/config';

// Helper to extract data from ApiResponse
const extractData = <T>(response: { data?: T } | T): T => {
  if (response && typeof response === 'object' && 'data' in response) {
    return response.data as T;
  }
  return response as T;
};

export const ConfigApi = {
  // ============ CONFIGURACIÓN GENERAL ============

  /**
   * Obtener toda la configuración
   */
  async getAllConfig(): Promise<AllConfigResponse> {
    const response = await apiClient.get<AllConfigResponse>(`${BASE_URL}`);
    return extractData(response);
  },

  /**
   * Obtener configuración del sitio
   */
  async getSiteConfig(): Promise<SiteConfig> {
    const response = await apiClient.get<SiteConfig>(`${BASE_URL}/site`);
    return extractData(response);
  },

  /**
   * Actualizar configuración del sitio
   */
  async updateSiteConfig(data: UpdateSiteConfigDto): Promise<ConfigResponse<SiteConfig>> {
    const response = await apiClient.patch<ConfigResponse<SiteConfig>>(`${BASE_URL}/site`, data);
    return extractData(response);
  },

  // ============ SEO ============

  /**
   * Obtener configuración SEO
   */
  async getSeoConfig(): Promise<SeoConfig> {
    const response = await apiClient.get<SeoConfig>(`${BASE_URL}/seo`);
    return extractData(response);
  },

  /**
   * Actualizar configuración SEO
   */
  async updateSeoConfig(data: UpdateSeoConfigDto): Promise<ConfigResponse<SeoConfig>> {
    const response = await apiClient.patch<ConfigResponse<SeoConfig>>(`${BASE_URL}/seo`, data);
    return extractData(response);
  },

  /**
   * Regenerar sitemap
   */
  async regenerateSitemap(): Promise<{ success: boolean; url: string }> {
    const response = await apiClient.post<{ success: boolean; url: string }>(`${BASE_URL}/seo/sitemap/regenerate`);
    return extractData(response);
  },

  // ============ EMAIL ============

  /**
   * Obtener configuración de email
   */
  async getEmailConfig(): Promise<EmailConfig> {
    const response = await apiClient.get<EmailConfig>(`${BASE_URL}/email`);
    return extractData(response);
  },

  /**
   * Actualizar configuración de email
   */
  async updateEmailConfig(data: UpdateEmailConfigDto): Promise<ConfigResponse<EmailConfig>> {
    const response = await apiClient.patch<ConfigResponse<EmailConfig>>(`${BASE_URL}/email`, data);
    return extractData(response);
  },

  /**
   * Enviar email de prueba
   */
  async sendTestEmail(email: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(`${BASE_URL}/email/test`, { email });
    return extractData(response);
  },

  // ============ STREAMING ============

  /**
   * Obtener configuración de streaming
   */
  async getStreamingConfig(): Promise<StreamingConfig> {
    const response = await apiClient.get<StreamingConfig>(`${BASE_URL}/streaming`);
    return extractData(response);
  },

  /**
   * Actualizar configuración de streaming
   */
  async updateStreamingConfig(data: Partial<StreamingConfig>): Promise<ConfigResponse<StreamingConfig>> {
    const response = await apiClient.patch<ConfigResponse<StreamingConfig>>(`${BASE_URL}/streaming`, data);
    return extractData(response);
  },

  // ============ CDN ============

  /**
   * Obtener configuración de CDN
   */
  async getCdnConfig(): Promise<CdnConfig> {
    const response = await apiClient.get<CdnConfig>(`${BASE_URL}/cdn`);
    return extractData(response);
  },

  /**
   * Actualizar configuración de CDN
   */
  async updateCdnConfig(data: Partial<CdnConfig>): Promise<ConfigResponse<CdnConfig>> {
    const response = await apiClient.patch<ConfigResponse<CdnConfig>>(`${BASE_URL}/cdn`, data);
    return extractData(response);
  },

  /**
   * Purgar cache de CDN
   */
  async purgeCdnCache(urls?: string[]): Promise<{ success: boolean; purgedCount: number }> {
    const response = await apiClient.post<{ success: boolean; purgedCount: number }>(`${BASE_URL}/cdn/purge`, { urls });
    return extractData(response);
  },

  // ============ TEMA ============

  /**
   * Obtener configuración de tema
   */
  async getThemeConfig(): Promise<ThemeConfig> {
    const response = await apiClient.get<ThemeConfig>(`${BASE_URL}/theme`);
    return extractData(response);
  },

  /**
   * Actualizar configuración de tema
   */
  async updateThemeConfig(data: Partial<ThemeConfig>): Promise<ConfigResponse<ThemeConfig>> {
    const response = await apiClient.patch<ConfigResponse<ThemeConfig>>(`${BASE_URL}/theme`, data);
    return extractData(response);
  },

  // ============ FEATURE FLAGS ============

  /**
   * Obtener todos los feature flags
   */
  async getFeatureFlags(): Promise<FeatureFlag[]> {
    const response = await apiClient.get<FeatureFlag[]>(`${BASE_URL}/features`);
    return extractData(response);
  },

  /**
   * Obtener un feature flag
   */
  async getFeatureFlag(key: string): Promise<FeatureFlag> {
    const response = await apiClient.get<FeatureFlag>(`${BASE_URL}/features/${key}`);
    return extractData(response);
  },

  /**
   * Crear feature flag
   */
  async createFeatureFlag(data: CreateFeatureFlagDto): Promise<FeatureFlag> {
    const response = await apiClient.post<FeatureFlag>(`${BASE_URL}/features`, data);
    return extractData(response);
  },

  /**
   * Actualizar feature flag
   */
  async updateFeatureFlag(key: string, data: UpdateFeatureFlagDto): Promise<FeatureFlag> {
    const response = await apiClient.patch<FeatureFlag>(`${BASE_URL}/features/${key}`, data);
    return extractData(response);
  },

  /**
   * Eliminar feature flag
   */
  async deleteFeatureFlag(key: string): Promise<void> {
    await apiClient.delete(`${BASE_URL}/features/${key}`);
  },

  /**
   * Toggle feature flag
   */
  async toggleFeatureFlag(key: string): Promise<FeatureFlag> {
    const response = await apiClient.post<FeatureFlag>(`${BASE_URL}/features/${key}/toggle`);
    return extractData(response);
  },

  // ============ INTEGRACIONES ============

  /**
   * Obtener todas las integraciones
   */
  async getIntegrations(): Promise<Integration[]> {
    const response = await apiClient.get<Integration[]>(`${BASE_URL}/integrations`);
    return extractData(response);
  },

  /**
   * Obtener una integración
   */
  async getIntegration(id: string): Promise<Integration> {
    const response = await apiClient.get<Integration>(`${BASE_URL}/integrations/${id}`);
    return extractData(response);
  },

  /**
   * Crear integración
   */
  async createIntegration(data: CreateIntegrationDto): Promise<Integration> {
    const response = await apiClient.post<Integration>(`${BASE_URL}/integrations`, data);
    return extractData(response);
  },

  /**
   * Actualizar integración
   */
  async updateIntegration(id: string, data: UpdateIntegrationDto): Promise<Integration> {
    const response = await apiClient.patch<Integration>(`${BASE_URL}/integrations/${id}`, data);
    return extractData(response);
  },

  /**
   * Eliminar integración
   */
  async deleteIntegration(id: string): Promise<void> {
    await apiClient.delete(`${BASE_URL}/integrations/${id}`);
  },

  /**
   * Probar conexión de integración
   */
  async testIntegration(id: string): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<{ success: boolean; message: string }>(`${BASE_URL}/integrations/${id}/test`);
    return extractData(response);
  },

  /**
   * Sincronizar integración
   */
  async syncIntegration(id: string): Promise<{ success: boolean; syncedAt: string }> {
    const response = await apiClient.post<{ success: boolean; syncedAt: string }>(`${BASE_URL}/integrations/${id}/sync`);
    return extractData(response);
  },
};

export default ConfigApi;

