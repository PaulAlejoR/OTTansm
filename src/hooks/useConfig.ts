/**
 * Hooks de React Query para Configuración
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ConfigApi } from '@/services/config/config.api';
import type {
  UpdateSiteConfigDto,
  UpdateSeoConfigDto,
  UpdateEmailConfigDto,
  CreateFeatureFlagDto,
  UpdateFeatureFlagDto,
  CreateIntegrationDto,
  UpdateIntegrationDto,
  SiteConfig,
  SeoConfig,
  StreamingConfig,
  CdnConfig,
  ThemeConfig,
} from '@/types/config.types';

// Query Keys
export const configKeys = {
  all: ['config'] as const,
  site: () => [...configKeys.all, 'site'] as const,
  seo: () => [...configKeys.all, 'seo'] as const,
  email: () => [...configKeys.all, 'email'] as const,
  streaming: () => [...configKeys.all, 'streaming'] as const,
  cdn: () => [...configKeys.all, 'cdn'] as const,
  theme: () => [...configKeys.all, 'theme'] as const,
  features: () => [...configKeys.all, 'features'] as const,
  feature: (key: string) => [...configKeys.features(), key] as const,
  integrations: () => [...configKeys.all, 'integrations'] as const,
  integration: (id: string) => [...configKeys.integrations(), id] as const,
};

// ============ CONFIGURACIÓN GENERAL ============

export function useAllConfig() {
  return useQuery({
    queryKey: configKeys.all,
    queryFn: () => ConfigApi.getAllConfig(),
  });
}

export function useSiteConfig() {
  return useQuery({
    queryKey: configKeys.site(),
    queryFn: () => ConfigApi.getSiteConfig(),
  });
}

export function useUpdateSiteConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateSiteConfigDto) => ConfigApi.updateSiteConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.site() });
      queryClient.invalidateQueries({ queryKey: configKeys.all });
    },
  });
}

// ============ SEO ============

export function useSeoConfig() {
  return useQuery({
    queryKey: configKeys.seo(),
    queryFn: () => ConfigApi.getSeoConfig(),
  });
}

export function useUpdateSeoConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateSeoConfigDto) => ConfigApi.updateSeoConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.seo() });
    },
  });
}

export function useRegenerateSitemap() {
  return useMutation({
    mutationFn: () => ConfigApi.regenerateSitemap(),
  });
}

// ============ EMAIL ============

export function useEmailConfig() {
  return useQuery({
    queryKey: configKeys.email(),
    queryFn: () => ConfigApi.getEmailConfig(),
  });
}

export function useUpdateEmailConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateEmailConfigDto) => ConfigApi.updateEmailConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.email() });
    },
  });
}

export function useSendTestEmail() {
  return useMutation({
    mutationFn: (email: string) => ConfigApi.sendTestEmail(email),
  });
}

// ============ STREAMING ============

export function useStreamingConfig() {
  return useQuery({
    queryKey: configKeys.streaming(),
    queryFn: () => ConfigApi.getStreamingConfig(),
  });
}

export function useUpdateStreamingConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<StreamingConfig>) => ConfigApi.updateStreamingConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.streaming() });
    },
  });
}

// ============ CDN ============

export function useCdnConfig() {
  return useQuery({
    queryKey: configKeys.cdn(),
    queryFn: () => ConfigApi.getCdnConfig(),
  });
}

export function useUpdateCdnConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<CdnConfig>) => ConfigApi.updateCdnConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.cdn() });
    },
  });
}

export function usePurgeCdnCache() {
  return useMutation({
    mutationFn: (urls?: string[]) => ConfigApi.purgeCdnCache(urls),
  });
}

// ============ TEMA ============

export function useThemeConfig() {
  return useQuery({
    queryKey: configKeys.theme(),
    queryFn: () => ConfigApi.getThemeConfig(),
  });
}

export function useUpdateThemeConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<ThemeConfig>) => ConfigApi.updateThemeConfig(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.theme() });
    },
  });
}

// ============ FEATURE FLAGS ============

export function useFeatureFlags() {
  return useQuery({
    queryKey: configKeys.features(),
    queryFn: () => ConfigApi.getFeatureFlags(),
  });
}

export function useFeatureFlag(key: string) {
  return useQuery({
    queryKey: configKeys.feature(key),
    queryFn: () => ConfigApi.getFeatureFlag(key),
    enabled: !!key,
  });
}

export function useCreateFeatureFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateFeatureFlagDto) => ConfigApi.createFeatureFlag(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.features() });
    },
  });
}

export function useUpdateFeatureFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ key, data }: { key: string; data: UpdateFeatureFlagDto }) => 
      ConfigApi.updateFeatureFlag(key, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: configKeys.features() });
      queryClient.invalidateQueries({ queryKey: configKeys.feature(variables.key) });
    },
  });
}

export function useDeleteFeatureFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (key: string) => ConfigApi.deleteFeatureFlag(key),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.features() });
    },
  });
}

export function useToggleFeatureFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (key: string) => ConfigApi.toggleFeatureFlag(key),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.features() });
    },
  });
}

// ============ INTEGRACIONES ============

export function useIntegrations() {
  return useQuery({
    queryKey: configKeys.integrations(),
    queryFn: () => ConfigApi.getIntegrations(),
  });
}

export function useIntegration(id: string) {
  return useQuery({
    queryKey: configKeys.integration(id),
    queryFn: () => ConfigApi.getIntegration(id),
    enabled: !!id,
  });
}

export function useCreateIntegration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateIntegrationDto) => ConfigApi.createIntegration(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.integrations() });
    },
  });
}

export function useUpdateIntegration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateIntegrationDto }) => 
      ConfigApi.updateIntegration(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: configKeys.integrations() });
      queryClient.invalidateQueries({ queryKey: configKeys.integration(variables.id) });
    },
  });
}

export function useDeleteIntegration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ConfigApi.deleteIntegration(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.integrations() });
    },
  });
}

export function useTestIntegration() {
  return useMutation({
    mutationFn: (id: string) => ConfigApi.testIntegration(id),
  });
}

export function useSyncIntegration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ConfigApi.syncIntegration(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: configKeys.integrations() });
    },
  });
}
