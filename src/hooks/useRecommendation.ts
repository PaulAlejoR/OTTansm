/**
 * Recommendation Hooks
 * React Query hooks para el sistema de recomendaciones
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  recommendationApi,
  type IRecommendationEntity,
  type IRecommendationAnalytics,
  type ISimilarVideo,
  type CreateRecommendationDto,
  type BulkCreateRecommendationsDto,
  type GenerateRecommendationsDto,
  type UpdateRecommendationDto,
  type RecommendationFeedbackDto,
  type UserRecommendationsQueryDto,
  type SimilarVideosQueryDto,
  type TrendingQueryDto,
} from '@/services/recommendation';
import type {
  TrendingItem,
  DiscoveryFeed,
  ContentCollection,
  PersonalizationProfile,
  ABTest,
} from '@/types/recommendation.types';
import { extractData } from '@/lib/api/helpers';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const recommendationKeys = {
  all: ['recommendations'] as const,
  
  // Públicas
  trending: (query?: TrendingQueryDto) =>
    [...recommendationKeys.all, 'trending', query] as const,
  similar: (videoId: string, query?: SimilarVideosQueryDto) =>
    [...recommendationKeys.all, 'similar', videoId, query] as const,

  // Usuario
  my: (query?: UserRecommendationsQueryDto) =>
    [...recommendationKeys.all, 'my', query] as const,

  // Admin
  user: (userId: string, query?: UserRecommendationsQueryDto) =>
    [...recommendationKeys.all, 'user', userId, query] as const,
  detail: (id: string) => [...recommendationKeys.all, 'detail', id] as const,
  analytics: (query?: { startDate?: string; endDate?: string; algorithm?: string; context?: string }) =>
    [...recommendationKeys.all, 'analytics', query] as const,

  // Discovery
  discoveryFeed: (params?: { cursor?: string; limit?: number }) =>
    [...recommendationKeys.all, 'discovery', params] as const,
  collections: (params?: { page?: number; limit?: number; featured?: boolean }) =>
    [...recommendationKeys.all, 'collections', params] as const,
  collection: (id: string) => [...recommendationKeys.all, 'collection', id] as const,

  // Personalización
  personalization: (userId?: string) =>
    [...recommendationKeys.all, 'personalization', userId] as const,

  // A/B Tests
  abTests: (params?: { status?: string }) =>
    [...recommendationKeys.all, 'ab-tests', params] as const,
  abTest: (id: string) => [...recommendationKeys.all, 'ab-test', id] as const,
};

// ============================================================================
// HOOKS PÚBLICOS
// ============================================================================

/**
 * Hook para obtener videos en tendencia
 */
export function useTrending(
  query?: TrendingQueryDto,
  options?: Omit<UseQueryOptions<{ data: TrendingItem[]; meta: { timeframe: string; region: string } }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.trending(query),
    queryFn: async () => extractData(await recommendationApi.getTrending(query)),
    staleTime: 5 * 60 * 1000, // 5 minutos
    ...options,
  });
}

/**
 * Hook para obtener videos similares
 */
export function useSimilarVideos(
  videoId: string,
  query?: SimilarVideosQueryDto,
  options?: Omit<UseQueryOptions<{ data: ISimilarVideo[]; sourceVideoId: string }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.similar(videoId, query),
    queryFn: async () => extractData(await recommendationApi.getSimilarVideos(videoId, query)),
    enabled: !!videoId,
    staleTime: 10 * 60 * 1000, // 10 minutos
    ...options,
  });
}

// ============================================================================
// HOOKS DE USUARIO
// ============================================================================

/**
 * Hook para obtener mis recomendaciones
 */
export function useMyRecommendations(
  query?: UserRecommendationsQueryDto,
  options?: Omit<UseQueryOptions<{ data: IRecommendationEntity[]; meta: { page: number; limit: number; total: number } }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.my(query),
    queryFn: async () => extractData(await recommendationApi.getMyRecommendations(query)),
    ...options,
  });
}

/**
 * Hook para generar recomendaciones
 */
export function useGenerateRecommendations(
  options?: UseMutationOptions<
    { generated: number; algorithm: string; context: string; message: string },
    Error,
    GenerateRecommendationsDto
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: GenerateRecommendationsDto) =>
      extractData(await recommendationApi.generateRecommendations(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.my() });
    },
    ...options,
  });
}

/**
 * Hook para marcar como vista
 */
export function useMarkAsViewed(
  options?: UseMutationOptions<IRecommendationEntity, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (recommendationId: string) =>
      extractData(await recommendationApi.markAsViewed(recommendationId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.my() });
    },
    ...options,
  });
}

/**
 * Hook para marcar como clickeada
 */
export function useMarkAsClicked(
  options?: UseMutationOptions<IRecommendationEntity, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (recommendationId: string) =>
      extractData(await recommendationApi.markAsClicked(recommendationId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.my() });
    },
    ...options,
  });
}

/**
 * Hook para enviar feedback
 */
export function useSendFeedback(
  options?: UseMutationOptions<
    { id: string; feedbackReceived: boolean; message: string },
    Error,
    { recommendationId: string; data: RecommendationFeedbackDto }
  >
) {
  return useMutation({
    mutationFn: async ({ recommendationId, data }) =>
      extractData(await recommendationApi.sendFeedback(recommendationId, data)),
    ...options,
  });
}

/**
 * Hook para limpiar mis recomendaciones
 */
export function useClearMyRecommendations(
  options?: UseMutationOptions<{ deleted: number; message: string }, Error, void>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => extractData(await recommendationApi.clearMyRecommendations()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.my() });
    },
    ...options,
  });
}

// ============================================================================
// HOOKS DE ADMINISTRADOR
// ============================================================================

/**
 * Hook para obtener recomendaciones de un usuario
 */
export function useUserRecommendations(
  userId: string,
  query?: UserRecommendationsQueryDto,
  options?: Omit<UseQueryOptions<{ data: IRecommendationEntity[]; meta: { page: number; limit: number; total: number } }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.user(userId, query),
    queryFn: async () => extractData(await recommendationApi.getUserRecommendations(userId, query)),
    enabled: !!userId,
    ...options,
  });
}

/**
 * Hook para generar recomendaciones para un usuario
 */
export function useGenerateForUser(
  options?: UseMutationOptions<
    { generated: number; algorithm: string; context: string; message: string },
    Error,
    { userId: string; data: GenerateRecommendationsDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, data }) =>
      extractData(await recommendationApi.generateForUser(userId, data)),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.user(userId) });
    },
    ...options,
  });
}

/**
 * Hook para crear una recomendación
 */
export function useCreateRecommendation(
  options?: UseMutationOptions<IRecommendationEntity, Error, CreateRecommendationDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateRecommendationDto) =>
      extractData(await recommendationApi.createRecommendation(data)),
    onSuccess: (_, data) => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.user(data.userId) });
    },
    ...options,
  });
}

/**
 * Hook para crear recomendaciones en bulk
 */
export function useBulkCreateRecommendations(
  options?: UseMutationOptions<
    { created: number; message: string },
    Error,
    BulkCreateRecommendationsDto
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BulkCreateRecommendationsDto) =>
      extractData(await recommendationApi.bulkCreateRecommendations(data)),
    onSuccess: (_, data) => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.user(data.userId) });
    },
    ...options,
  });
}

/**
 * Hook para obtener una recomendación por ID
 */
export function useRecommendation(
  id: string,
  options?: Omit<UseQueryOptions<IRecommendationEntity>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.detail(id),
    queryFn: async () => extractData(await recommendationApi.getRecommendationById(id)),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para actualizar una recomendación
 */
export function useUpdateRecommendation(
  options?: UseMutationOptions<
    IRecommendationEntity,
    Error,
    { id: string; data: UpdateRecommendationDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => extractData(await recommendationApi.updateRecommendation(id, data)),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: recommendationKeys.all });
    },
    ...options,
  });
}

/**
 * Hook para eliminar una recomendación
 */
export function useDeleteRecommendation(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => extractData(await recommendationApi.deleteRecommendation(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.all });
    },
    ...options,
  });
}

/**
 * Hook para eliminar recomendaciones de un usuario
 */
export function useDeleteUserRecommendations(
  options?: UseMutationOptions<{ deleted: number; message: string }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) =>
      extractData(await recommendationApi.deleteUserRecommendations(userId)),
    onSuccess: (_, userId) => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.user(userId) });
    },
    ...options,
  });
}

/**
 * Hook para obtener analytics
 */
export function useRecommendationAnalytics(
  query?: { startDate?: string; endDate?: string; algorithm?: string; context?: string },
  options?: Omit<UseQueryOptions<IRecommendationAnalytics>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.analytics(query),
    queryFn: async () => extractData(await recommendationApi.getAnalytics(query)),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para limpiar recomendaciones expiradas
 */
export function useCleanupExpired(
  options?: UseMutationOptions<{ deleted: number; message: string }, Error, void>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => extractData(await recommendationApi.cleanupExpired()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.all });
    },
    ...options,
  });
}

// ============================================================================
// HOOKS DE DISCOVERY
// ============================================================================

/**
 * Hook para obtener feed de descubrimiento
 */
export function useDiscoveryFeed(
  params?: { cursor?: string; limit?: number },
  options?: Omit<UseQueryOptions<DiscoveryFeed>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.discoveryFeed(params),
    queryFn: async () => extractData(await recommendationApi.getDiscoveryFeed(params)),
    ...options,
  });
}

/**
 * Hook para obtener colecciones
 */
export function useCollections(
  params?: { page?: number; limit?: number; featured?: boolean },
  options?: Omit<UseQueryOptions<{ data: ContentCollection[]; meta: { page: number; limit: number; total: number } }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.collections(params),
    queryFn: async () => extractData(await recommendationApi.getCollections(params)),
    ...options,
  });
}

/**
 * Hook para obtener una colección por ID
 */
export function useCollection(
  id: string,
  options?: Omit<UseQueryOptions<ContentCollection>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.collection(id),
    queryFn: async () => extractData(await recommendationApi.getCollectionById(id)),
    enabled: !!id,
    ...options,
  });
}

// ============================================================================
// HOOKS DE PERSONALIZACIÓN
// ============================================================================

/**
 * Hook para obtener perfil de personalización
 */
export function usePersonalizationProfile(
  userId?: string,
  options?: Omit<UseQueryOptions<PersonalizationProfile>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.personalization(userId),
    queryFn: async () => extractData(await recommendationApi.getPersonalizationProfile(userId)),
    ...options,
  });
}

/**
 * Hook para actualizar preferencias de personalización
 */
export function useUpdatePersonalizationPreferences(
  options?: UseMutationOptions<
    PersonalizationProfile,
    Error,
    Partial<PersonalizationProfile['preferences']>
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (preferences) =>
      extractData(await recommendationApi.updatePersonalizationPreferences(preferences)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recommendationKeys.personalization() });
      queryClient.invalidateQueries({ queryKey: recommendationKeys.my() });
    },
    ...options,
  });
}

// ============================================================================
// HOOKS DE A/B TESTING
// ============================================================================

/**
 * Hook para obtener tests A/B
 */
export function useABTests(
  params?: { status?: string },
  options?: Omit<UseQueryOptions<{ data: ABTest[]; meta: { total: number } }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.abTests(params),
    queryFn: async () => extractData(await recommendationApi.getABTests(params)),
    ...options,
  });
}

/**
 * Hook para obtener un test A/B por ID
 */
export function useABTest(
  id: string,
  options?: Omit<UseQueryOptions<ABTest>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: recommendationKeys.abTest(id),
    queryFn: async () => extractData(await recommendationApi.getABTestById(id)),
    enabled: !!id,
    ...options,
  });
}

// ============================================================================
// HOOKS COMBINADOS
// ============================================================================

/**
 * Hook para el dashboard de recomendaciones
 */
export function useRecommendationDashboard(analyticsQuery?: {
  startDate?: string;
  endDate?: string;
}) {
  const analyticsResult = useRecommendationAnalytics(analyticsQuery);
  const trendingResult = useTrending({ limit: 10 });
  const abTestsResult = useABTests({ status: 'running' });

  return {
    analytics: analyticsResult.data,
    trending: trendingResult.data?.data || [],
    abTests: abTestsResult.data?.data || [],
    isLoading:
      analyticsResult.isLoading ||
      trendingResult.isLoading ||
      abTestsResult.isLoading,
    isError:
      analyticsResult.isError || trendingResult.isError || abTestsResult.isError,
  };
}

/**
 * Hook para página de video con recomendaciones
 */
export function useVideoRecommendations(videoId: string) {
  const similarResult = useSimilarVideos(videoId, { limit: 10 });

  const markViewed = useMarkAsViewed();
  const markClicked = useMarkAsClicked();
  const feedback = useSendFeedback();

  return {
    similar: similarResult.data?.data || [],
    isLoading: similarResult.isLoading,
    isError: similarResult.isError,
    markViewed: markViewed.mutate,
    markClicked: markClicked.mutate,
    sendFeedback: (recommendationId: string, data: RecommendationFeedbackDto) =>
      feedback.mutate({ recommendationId, data }),
  };
}

/**
 * Hook para gestión de usuario (admin)
 */
export function useUserRecommendationManagement(userId: string) {
  const recommendationsResult = useUserRecommendations(userId);
  const generateMutation = useGenerateForUser();
  const deleteMutation = useDeleteUserRecommendations();

  return {
    recommendations: recommendationsResult.data?.data || [],
    meta: recommendationsResult.data?.meta,
    isLoading: recommendationsResult.isLoading,
    isError: recommendationsResult.isError,
    generate: (data: GenerateRecommendationsDto) =>
      generateMutation.mutate({ userId, data }),
    deleteAll: () => deleteMutation.mutate(userId),
    isGenerating: generateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
