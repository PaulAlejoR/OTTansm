/**
 * Webhook Hooks
 * React Query hooks for webhook operations
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { WebhookApi } from '@/services/webhook/webhook.api';
import type {
  IWebhookEntity,
  IWebhookListResponse,
  IWebhookDeliveryEntity,
  IWebhookDeliveryListResponse,
  IWebhookStatisticsEntity,
  IWebhookTestResultEntity,
  ISendResultEntity,
  IWebhookEventsResponse,
  IWebhookEventSchema,
  IAdminWebhooksListResponse,
  ICleanupResultResponse,
  ICreateWebhookDto,
  IUpdateWebhookDto,
  ITestWebhookDto,
  IWebhookQueryDto,
  IDeliveryQueryDto,
  IAdminSendEventDto,
} from '@/types/webhook.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const webhookKeys = {
  all: ['webhooks'] as const,
  lists: () => [...webhookKeys.all, 'list'] as const,
  list: (params: IWebhookQueryDto) => [...webhookKeys.lists(), params] as const,
  details: () => [...webhookKeys.all, 'detail'] as const,
  detail: (id: string) => [...webhookKeys.details(), id] as const,
  deliveries: (webhookId: string) => [...webhookKeys.all, 'deliveries', webhookId] as const,
  delivery: (deliveryId: string) => [...webhookKeys.all, 'delivery', deliveryId] as const,
  events: () => [...webhookKeys.all, 'events'] as const,
  eventSchema: (eventType: string) => [...webhookKeys.events(), eventType] as const,
  admin: {
    all: () => [...webhookKeys.all, 'admin'] as const,
    list: (params: IWebhookQueryDto) => [...webhookKeys.admin.all(), 'list', params] as const,
    statistics: () => [...webhookKeys.admin.all(), 'statistics'] as const,
  },
};

// ============================================================================
// USER WEBHOOK HOOKS
// ============================================================================

/**
 * Get user's webhooks list
 */
export function useWebhooks(
  params: IWebhookQueryDto = {},
  options?: Omit<UseQueryOptions<IWebhookListResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.list(params),
    queryFn: () => WebhookApi.getWebhooks(params),
    ...options,
  });
}

/**
 * Get webhooks with infinite scroll
 */
export function useInfiniteWebhooks(params: Omit<IWebhookQueryDto, 'page'> = {}) {
  return useInfiniteQuery({
    queryKey: [...webhookKeys.lists(), 'infinite', params],
    queryFn: ({ pageParam = 1 }) =>
      WebhookApi.getWebhooks({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.meta.page < lastPage.meta.totalPages) {
        return lastPage.meta.page + 1;
      }
      return undefined;
    },
  });
}

/**
 * Get single webhook
 */
export function useWebhook(
  id: string,
  options?: Omit<UseQueryOptions<IWebhookEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.detail(id),
    queryFn: () => WebhookApi.getWebhook(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Create webhook mutation
 */
export function useCreateWebhook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ICreateWebhookDto) => WebhookApi.createWebhook(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: webhookKeys.lists() });
      queryClient.invalidateQueries({ queryKey: webhookKeys.admin.all() });
    },
  });
}

/**
 * Update webhook mutation
 */
export function useUpdateWebhook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateWebhookDto }) =>
      WebhookApi.updateWebhook(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: webhookKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: webhookKeys.lists() });
      queryClient.invalidateQueries({ queryKey: webhookKeys.admin.all() });
    },
  });
}

/**
 * Delete webhook mutation
 */
export function useDeleteWebhook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => WebhookApi.deleteWebhook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: webhookKeys.lists() });
      queryClient.invalidateQueries({ queryKey: webhookKeys.admin.all() });
    },
  });
}

/**
 * Toggle webhook status mutation
 */
export function useToggleWebhook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => WebhookApi.toggleWebhook(id),
    onSuccess: (updatedWebhook: IWebhookEntity) => {
      queryClient.setQueryData(
        webhookKeys.detail(updatedWebhook.id),
        updatedWebhook
      );
      queryClient.invalidateQueries({ queryKey: webhookKeys.lists() });
    },
  });
}

/**
 * Test webhook mutation
 */
export function useTestWebhook() {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: ITestWebhookDto }) =>
      WebhookApi.testWebhook(id, data),
  });
}

/**
 * Rotate webhook secret mutation
 */
export function useRotateSecret() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => WebhookApi.rotateSecret(id),
    onSuccess: (updatedWebhook: IWebhookEntity) => {
      queryClient.setQueryData(
        webhookKeys.detail(updatedWebhook.id),
        updatedWebhook
      );
    },
  });
}

// ============================================================================
// DELIVERY HOOKS
// ============================================================================

/**
 * Get webhook deliveries
 */
export function useWebhookDeliveries(
  webhookId: string,
  params: Omit<IDeliveryQueryDto, 'webhookId'> = {},
  options?: Omit<UseQueryOptions<IWebhookDeliveryListResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: [...webhookKeys.deliveries(webhookId), params],
    queryFn: () => WebhookApi.getWebhookDeliveries(webhookId, params),
    enabled: !!webhookId,
    ...options,
  });
}

/**
 * Get single delivery
 */
export function useDelivery(
  deliveryId: string,
  options?: Omit<UseQueryOptions<IWebhookDeliveryEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.delivery(deliveryId),
    queryFn: () => WebhookApi.getDelivery(deliveryId),
    enabled: !!deliveryId,
    ...options,
  });
}

/**
 * Retry delivery mutation
 */
export function useRetryDelivery() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (deliveryId: string) => WebhookApi.retryDelivery(deliveryId),
    onSuccess: (_, deliveryId) => {
      queryClient.invalidateQueries({ queryKey: webhookKeys.delivery(deliveryId) });
      // También invalidar la lista de deliveries del webhook padre
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === 'webhooks' && query.queryKey[1] === 'deliveries',
      });
    },
  });
}

// ============================================================================
// EVENT HOOKS
// ============================================================================

/**
 * Get available webhook events
 */
export function useAvailableEvents(
  options?: Omit<UseQueryOptions<IWebhookEventsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.events(),
    queryFn: () => WebhookApi.getAvailableEvents(),
    staleTime: 1000 * 60 * 60, // 1 hour - events don't change frequently
    ...options,
  });
}

/**
 * Get event schema
 */
export function useEventSchema(
  eventType: string,
  options?: Omit<UseQueryOptions<IWebhookEventSchema, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.eventSchema(eventType),
    queryFn: () => WebhookApi.getEventSchema(eventType),
    enabled: !!eventType,
    staleTime: 1000 * 60 * 60, // 1 hour
    ...options,
  });
}

// ============================================================================
// ADMIN HOOKS
// ============================================================================

/**
 * Get all webhooks (admin)
 */
export function useAdminWebhooks(
  params: IWebhookQueryDto = {},
  options?: Omit<UseQueryOptions<IAdminWebhooksListResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.admin.list(params),
    queryFn: () => WebhookApi.adminGetAllWebhooks(params),
    ...options,
  });
}

/**
 * Get global webhook statistics (admin)
 */
export function useAdminWebhookStatistics(
  options?: Omit<UseQueryOptions<IWebhookStatisticsEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: webhookKeys.admin.statistics(),
    queryFn: () => WebhookApi.adminGetStatistics(),
    refetchInterval: 30000, // Refresh every 30 seconds
    ...options,
  });
}

/**
 * Send event to webhooks (admin)
 */
export function useAdminSendEvent() {
  return useMutation({
    mutationFn: (data: IAdminSendEventDto) => WebhookApi.adminSendEvent(data),
  });
}

/**
 * Cleanup old deliveries (admin)
 */
export function useAdminCleanupDeliveries() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => WebhookApi.adminCleanupDeliveries(),
    onSuccess: () => {
      // Invalidate all delivery-related queries
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === 'webhooks' &&
          (query.queryKey[1] === 'deliveries' || query.queryKey[1] === 'delivery'),
      });
      queryClient.invalidateQueries({ queryKey: webhookKeys.admin.statistics() });
    },
  });
}
