/**
 * Webhook API Service
 * Based on WEBHOOK.md documentation
 */

import { apiClient } from '@/lib/api/client';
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

const WEBHOOK_BASE_URL = '/webhooks';

// Helper to extract data from ApiResponse
const extractData = <T>(response: { data?: T } | T): T => {
  if (response && typeof response === 'object' && 'data' in response) {
    return response.data as T;
  }
  return response as T;
};

// Helper to build query string
const buildQueryString = (params: Record<string, unknown> = {}): string => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value));
    }
  });
  const queryString = query.toString();
  return queryString ? `?${queryString}` : '';
};

export const WebhookApi = {
  // ============================================================================
  // USER WEBHOOK ENDPOINTS
  // ============================================================================

  /**
   * Get user's webhooks list
   */
  async getWebhooks(params: IWebhookQueryDto = {}): Promise<IWebhookListResponse> {
    const queryString = buildQueryString(params as Record<string, unknown>);
    const response = await apiClient.get<IWebhookListResponse>(
      `${WEBHOOK_BASE_URL}${queryString}`
    );
    return extractData(response);
  },

  /**
   * Get a single webhook by ID
   */
  async getWebhook(id: string): Promise<IWebhookEntity> {
    const response = await apiClient.get<IWebhookEntity>(`${WEBHOOK_BASE_URL}/${id}`);
    return extractData(response);
  },

  /**
   * Create a new webhook
   */
  async createWebhook(data: ICreateWebhookDto): Promise<IWebhookEntity> {
    const response = await apiClient.post<IWebhookEntity>(WEBHOOK_BASE_URL, data);
    return extractData(response);
  },

  /**
   * Update a webhook
   */
  async updateWebhook(id: string, data: IUpdateWebhookDto): Promise<IWebhookEntity> {
    const response = await apiClient.patch<IWebhookEntity>(`${WEBHOOK_BASE_URL}/${id}`, data);
    return extractData(response);
  },

  /**
   * Delete a webhook
   */
  async deleteWebhook(id: string): Promise<void> {
    await apiClient.delete(`${WEBHOOK_BASE_URL}/${id}`);
  },

  /**
   * Toggle webhook active state
   */
  async toggleWebhook(id: string): Promise<IWebhookEntity> {
    const response = await apiClient.patch<IWebhookEntity>(
      `${WEBHOOK_BASE_URL}/${id}/toggle`,
      {}
    );
    return extractData(response);
  },

  /**
   * Test a webhook
   */
  async testWebhook(id: string, data: ITestWebhookDto = {}): Promise<IWebhookTestResultEntity> {
    const response = await apiClient.post<IWebhookTestResultEntity>(
      `${WEBHOOK_BASE_URL}/${id}/test`,
      data
    );
    return extractData(response);
  },

  /**
   * Rotate webhook secret
   */
  async rotateSecret(id: string): Promise<IWebhookEntity> {
    const response = await apiClient.post<IWebhookEntity>(
      `${WEBHOOK_BASE_URL}/${id}/rotate-secret`,
      {}
    );
    return extractData(response);
  },

  // ============================================================================
  // DELIVERY ENDPOINTS
  // ============================================================================

  /**
   * Get webhook delivery history
   */
  async getWebhookDeliveries(
    webhookId: string,
    params: Omit<IDeliveryQueryDto, 'webhookId'> = {}
  ): Promise<IWebhookDeliveryListResponse> {
    const queryString = buildQueryString(params as Record<string, unknown>);
    const response = await apiClient.get<IWebhookDeliveryListResponse>(
      `${WEBHOOK_BASE_URL}/${webhookId}/deliveries${queryString}`
    );
    return extractData(response);
  },

  /**
   * Get a single delivery by ID
   */
  async getDelivery(deliveryId: string): Promise<IWebhookDeliveryEntity> {
    const response = await apiClient.get<IWebhookDeliveryEntity>(
      `${WEBHOOK_BASE_URL}/deliveries/${deliveryId}`
    );
    return extractData(response);
  },

  /**
   * Retry a failed delivery
   */
  async retryDelivery(deliveryId: string): Promise<IWebhookDeliveryEntity> {
    const response = await apiClient.post<IWebhookDeliveryEntity>(
      `${WEBHOOK_BASE_URL}/deliveries/${deliveryId}/retry`,
      {}
    );
    return extractData(response);
  },

  // ============================================================================
  // EVENT ENDPOINTS
  // ============================================================================

  /**
   * Get available webhook events
   */
  async getAvailableEvents(): Promise<IWebhookEventsResponse> {
    const response = await apiClient.get<IWebhookEventsResponse>(
      `${WEBHOOK_BASE_URL}/events`
    );
    return extractData(response);
  },

  /**
   * Get schema for a specific event type
   */
  async getEventSchema(eventType: string): Promise<IWebhookEventSchema> {
    const response = await apiClient.get<IWebhookEventSchema>(
      `${WEBHOOK_BASE_URL}/events/${eventType}/schema`
    );
    return extractData(response);
  },

  // ============================================================================
  // ADMIN ENDPOINTS
  // ============================================================================

  /**
   * Get all webhooks (admin)
   */
  async adminGetAllWebhooks(params: IWebhookQueryDto = {}): Promise<IAdminWebhooksListResponse> {
    const queryString = buildQueryString(params as Record<string, unknown>);
    const response = await apiClient.get<IAdminWebhooksListResponse>(
      `${WEBHOOK_BASE_URL}/admin/all${queryString}`
    );
    return extractData(response);
  },

  /**
   * Get global webhook statistics (admin)
   */
  async adminGetStatistics(): Promise<IWebhookStatisticsEntity> {
    const response = await apiClient.get<IWebhookStatisticsEntity>(
      `${WEBHOOK_BASE_URL}/admin/statistics`
    );
    return extractData(response);
  },

  /**
   * Send event to all subscribed webhooks (admin)
   */
  async adminSendEvent(data: IAdminSendEventDto): Promise<ISendResultEntity> {
    const response = await apiClient.post<ISendResultEntity>(
      `${WEBHOOK_BASE_URL}/admin/send`,
      data
    );
    return extractData(response);
  },

  /**
   * Cleanup old deliveries (admin)
   */
  async adminCleanupDeliveries(): Promise<ICleanupResultResponse> {
    const response = await apiClient.delete<ICleanupResultResponse>(
      `${WEBHOOK_BASE_URL}/admin/cleanup`
    );
    return extractData(response);
  },
};

export default WebhookApi;
