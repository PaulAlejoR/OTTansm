/**
 * Subscription API Service
 * Handles all subscription-related API calls including:
 * - Channel subscriptions (follow/subscribe to channels)
 * - Platform subscriptions (subscription plans)
 * - Notifications preferences
 * - Admin operations
 */

import {
  // Types
  IChannelSubscription,
  IChannelSubscriptionWithRelations,
  IChannelSubscriptionResponse,
  IChannelSubscriptionStats,
  ISubscriptionCheckResponse,
  IBulkSubscribeResponse,
  ISubscriptionPlan,
  IUserSubscription,
  IUserSubscriptionWithRelations,
  IChangePlanResponse,
  IPaginatedChannelSubscriptions,
  IPaginatedSubscribers,
  ISubscriptionStatsOverview,
  ITrialEndingSoon,
  IChannelNotificationPreferences,
  IGlobalNotificationPreferences,
  PaymentMethod,
  Invoice,
  BillingHistory,
  Coupon,
  // DTOs
  SubscribeToChannelDto,
  BulkSubscribeDto,
  QueryChannelSubscriptionsDto,
  UpdateChannelNotificationsDto,
  UpgradeChannelSubscriptionDto,
  SetNotificationPreferencesDto,
  UpdateGlobalNotificationPreferencesDto,
  CreateSubscriptionPlanDto,
  UpdateSubscriptionPlanDto,
  QuerySubscriptionPlansDto,
  CreateUserSubscriptionDto,
  CancelSubscriptionDto,
  PauseSubscriptionDto,
  ResumeSubscriptionDto,
  ChangeSubscriptionPlanDto,
  ExtendSubscriptionDto,
  ExtendTrialDto,
  ConvertTrialDto,
  BulkCancelSubscriptionsDto,
  BulkExtendSubscriptionsDto,
  CreatePaymentMethodDTO,
  ApplyCouponDTO,
} from '@/types/subscription.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============ Helpers ============

const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

const buildQueryString = (params: Record<string, unknown>): string => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value));
    }
  });
  return query.toString();
};

// ============ Channel Subscription API ============

/**
 * Subscribe to a channel
 */
export async function subscribeToChannel(
  channelId: string,
  data?: Partial<SubscribeToChannelDto>
): Promise<IChannelSubscriptionResponse> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscribe`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data || {}),
  });
  return handleResponse<IChannelSubscriptionResponse>(response);
}

/**
 * Unsubscribe from a channel
 */
export async function unsubscribeFromChannel(channelId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscribe`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al desuscribirse' }));
    throw new Error(error.message);
  }
}

/**
 * Check if subscribed to a channel
 */
export async function checkChannelSubscription(
  channelId: string
): Promise<ISubscriptionCheckResponse> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscription`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<ISubscriptionCheckResponse>(response);
}

/**
 * Get channel subscription status with details
 */
export async function getChannelSubscriptionStatus(
  channelId: string
): Promise<IChannelSubscription | null> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscription/status`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  if (response.status === 404) return null;
  return handleResponse<IChannelSubscription>(response);
}

/**
 * Update channel notification preferences
 */
export async function updateChannelNotifications(
  channelId: string,
  data: UpdateChannelNotificationsDto
): Promise<IChannelSubscription> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscription/notifications`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IChannelSubscription>(response);
}

/**
 * Upgrade channel subscription tier
 */
export async function upgradeChannelSubscription(
  channelId: string,
  data: UpgradeChannelSubscriptionDto
): Promise<IChannelSubscription> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscription/upgrade`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IChannelSubscription>(response);
}

/**
 * Get channel subscribers (for channel owners)
 */
export async function getChannelSubscribers(
  channelId: string,
  params?: QueryChannelSubscriptionsDto
): Promise<IPaginatedSubscribers> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscribers?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedSubscribers>(response);
}

/**
 * Get channel subscription statistics (for channel owners)
 */
export async function getChannelSubscriptionStats(
  channelId: string
): Promise<IChannelSubscriptionStats> {
  const response = await fetch(`${API_BASE_URL}/channels/${channelId}/subscription-stats`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IChannelSubscriptionStats>(response);
}

// ============ User Channel Subscriptions API ============

/**
 * Get my channel subscriptions
 */
export async function getMyChannelSubscriptions(
  params?: QueryChannelSubscriptionsDto
): Promise<IPaginatedChannelSubscriptions> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/subscriptions/channels?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IPaginatedChannelSubscriptions>(response);
}

/**
 * Bulk subscribe to multiple channels
 */
export async function bulkSubscribeToChannels(
  data: BulkSubscribeDto
): Promise<IBulkSubscribeResponse> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/channels/bulk`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IBulkSubscribeResponse>(response);
}

// ============ Notification Preferences API ============

/**
 * Set notification preferences for a channel
 */
export async function setChannelNotificationPreferences(
  data: SetNotificationPreferencesDto
): Promise<IChannelNotificationPreferences> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/notifications/channel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IChannelNotificationPreferences>(response);
}

/**
 * Get global notification preferences
 */
export async function getGlobalNotificationPreferences(): Promise<IGlobalNotificationPreferences> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/notifications/global`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IGlobalNotificationPreferences>(response);
}

/**
 * Update global notification preferences
 */
export async function updateGlobalNotificationPreferences(
  data: UpdateGlobalNotificationPreferencesDto
): Promise<IGlobalNotificationPreferences> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/notifications/global`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IGlobalNotificationPreferences>(response);
}

// ============ Subscription Plans API (Public) ============

/**
 * Get all subscription plans
 */
export async function getSubscriptionPlans(
  params?: QuerySubscriptionPlansDto
): Promise<ISubscriptionPlan[]> {
  const query = params ? buildQueryString(params as Record<string, unknown>) : '';
  const response = await fetch(`${API_BASE_URL}/plans?${query}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<ISubscriptionPlan[]>(response);
}

/**
 * Get subscription plan by ID
 */
export async function getSubscriptionPlanById(planId: string): Promise<ISubscriptionPlan> {
  const response = await fetch(`${API_BASE_URL}/plans/${planId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<ISubscriptionPlan>(response);
}

/**
 * Get subscription plan by slug
 */
export async function getSubscriptionPlanBySlug(slug: string): Promise<ISubscriptionPlan> {
  const response = await fetch(`${API_BASE_URL}/plans/slug/${slug}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<ISubscriptionPlan>(response);
}

// ============ User Subscription API ============

/**
 * Get my subscription
 */
export async function getMySubscription(): Promise<IUserSubscriptionWithRelations | null> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/me`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  if (response.status === 404) return null;
  return handleResponse<IUserSubscriptionWithRelations>(response);
}

/**
 * Create subscription
 */
export async function createSubscription(
  data: CreateUserSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/subscriptions`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * Cancel subscription
 */
export async function cancelSubscription(
  subscriptionId: string,
  data?: CancelSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/${subscriptionId}/cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data || {}),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * Pause subscription
 */
export async function pauseSubscription(
  subscriptionId: string,
  data?: PauseSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/${subscriptionId}/pause`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data || {}),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * Resume subscription
 */
export async function resumeSubscription(
  subscriptionId: string,
  data?: ResumeSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/${subscriptionId}/resume`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data || {}),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * Change subscription plan
 */
export async function changeSubscriptionPlan(
  subscriptionId: string,
  data: ChangeSubscriptionPlanDto
): Promise<IChangePlanResponse> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/${subscriptionId}/change-plan`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IChangePlanResponse>(response);
}

// ============ Payment Methods API ============

/**
 * Get my payment methods
 */
export async function getPaymentMethods(): Promise<PaymentMethod[]> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/payment-methods`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<PaymentMethod[]>(response);
}

/**
 * Add payment method
 */
export async function addPaymentMethod(data: CreatePaymentMethodDTO): Promise<PaymentMethod> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/payment-methods`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<PaymentMethod>(response);
}

/**
 * Remove payment method
 */
export async function removePaymentMethod(paymentMethodId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/payment-methods/${paymentMethodId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al eliminar' }));
    throw new Error(error.message);
  }
}

/**
 * Set default payment method
 */
export async function setDefaultPaymentMethod(paymentMethodId: string): Promise<PaymentMethod> {
  const response = await fetch(
    `${API_BASE_URL}/subscriptions/payment-methods/${paymentMethodId}/default`,
    {
      method: 'PATCH',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<PaymentMethod>(response);
}

// ============ Billing API ============

/**
 * Get billing history
 */
export async function getBillingHistory(): Promise<BillingHistory> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/billing/history`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<BillingHistory>(response);
}

/**
 * Get invoices
 */
export async function getInvoices(params?: {
  page?: number;
  limit?: number;
}): Promise<{ data: Invoice[]; pagination: { page: number; limit: number; total: number } }> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/subscriptions/invoices?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

/**
 * Get invoice by ID
 */
export async function getInvoiceById(invoiceId: string): Promise<Invoice> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/invoices/${invoiceId}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<Invoice>(response);
}

/**
 * Download invoice PDF
 */
export async function downloadInvoicePdf(invoiceId: string): Promise<Blob> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/invoices/${invoiceId}/pdf`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Error downloading invoice');
  return response.blob();
}

// ============ Coupon API ============

/**
 * Validate coupon
 */
export async function validateCoupon(code: string): Promise<Coupon> {
  const response = await fetch(`${API_BASE_URL}/coupons/validate/${code}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<Coupon>(response);
}

/**
 * Apply coupon to subscription
 */
export async function applyCoupon(
  subscriptionId: string,
  data: ApplyCouponDTO
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/subscriptions/${subscriptionId}/coupon`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IUserSubscription>(response);
}

// ============ Admin API - Subscription Plans ============

/**
 * [Admin] Create subscription plan
 */
export async function adminCreatePlan(data: CreateSubscriptionPlanDto): Promise<ISubscriptionPlan> {
  const response = await fetch(`${API_BASE_URL}/admin/plans`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<ISubscriptionPlan>(response);
}

/**
 * [Admin] Update subscription plan
 */
export async function adminUpdatePlan(
  planId: string,
  data: UpdateSubscriptionPlanDto
): Promise<ISubscriptionPlan> {
  const response = await fetch(`${API_BASE_URL}/admin/plans/${planId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<ISubscriptionPlan>(response);
}

/**
 * [Admin] Delete subscription plan
 */
export async function adminDeletePlan(planId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/admin/plans/${planId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al eliminar plan' }));
    throw new Error(error.message);
  }
}

/**
 * [Admin] Toggle plan status
 */
export async function adminTogglePlanStatus(planId: string): Promise<ISubscriptionPlan> {
  const response = await fetch(`${API_BASE_URL}/admin/plans/${planId}/toggle-status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
  });
  return handleResponse<ISubscriptionPlan>(response);
}

// ============ Admin API - User Subscriptions ============

/**
 * [Admin] Get all subscriptions
 */
export async function adminGetSubscriptions(params?: {
  page?: number;
  limit?: number;
  status?: string;
  planId?: string;
  userId?: string;
}): Promise<{
  data: IUserSubscriptionWithRelations[];
  pagination: { page: number; limit: number; total: number; pages: number };
}> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

/**
 * [Admin] Get subscription by ID
 */
export async function adminGetSubscriptionById(
  subscriptionId: string
): Promise<IUserSubscriptionWithRelations> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/${subscriptionId}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IUserSubscriptionWithRelations>(response);
}

/**
 * [Admin] Extend subscription
 */
export async function adminExtendSubscription(
  subscriptionId: string,
  data: ExtendSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/${subscriptionId}/extend`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * [Admin] Renew subscription
 */
export async function adminRenewSubscription(subscriptionId: string): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/${subscriptionId}/renew`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return handleResponse<IUserSubscription>(response);
}

/**
 * [Admin] Extend trial
 */
export async function adminExtendTrial(
  subscriptionId: string,
  data: ExtendTrialDto
): Promise<IUserSubscription> {
  const response = await fetch(
    `${API_BASE_URL}/admin/subscriptions/${subscriptionId}/extend-trial`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );
  return handleResponse<IUserSubscription>(response);
}

/**
 * [Admin] Convert trial to paid
 */
export async function adminConvertTrial(
  subscriptionId: string,
  data: ConvertTrialDto
): Promise<IUserSubscription> {
  const response = await fetch(
    `${API_BASE_URL}/admin/subscriptions/${subscriptionId}/convert-trial`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );
  return handleResponse<IUserSubscription>(response);
}

/**
 * [Admin] Cancel subscription
 */
export async function adminCancelSubscription(
  subscriptionId: string,
  data?: CancelSubscriptionDto
): Promise<IUserSubscription> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/${subscriptionId}/cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data || {}),
  });
  return handleResponse<IUserSubscription>(response);
}

// ============ Admin API - Bulk Operations ============

/**
 * [Admin] Bulk cancel subscriptions
 */
export async function adminBulkCancelSubscriptions(
  data: BulkCancelSubscriptionsDto
): Promise<{ success: number; failed: number; errors: string[] }> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/bulk/cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

/**
 * [Admin] Bulk extend subscriptions
 */
export async function adminBulkExtendSubscriptions(
  data: BulkExtendSubscriptionsDto
): Promise<{ success: number; failed: number; errors: string[] }> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/bulk/extend`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

// ============ Admin API - Statistics ============

/**
 * [Admin] Get subscription statistics overview
 */
export async function adminGetSubscriptionStats(): Promise<ISubscriptionStatsOverview> {
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/stats`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<ISubscriptionStatsOverview>(response);
}

/**
 * [Admin] Get trials ending soon
 */
export async function adminGetTrialsEndingSoon(days?: number): Promise<ITrialEndingSoon> {
  const query = days ? `?days=${days}` : '';
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/trials-ending${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<ITrialEndingSoon>(response);
}

/**
 * [Admin] Get revenue report
 */
export async function adminGetRevenueReport(params?: {
  startDate?: string;
  endDate?: string;
  groupBy?: 'day' | 'week' | 'month';
}): Promise<{
  data: Array<{
    period: string;
    revenue: number;
    newSubscriptions: number;
    cancellations: number;
    netGrowth: number;
  }>;
  summary: {
    totalRevenue: number;
    totalNewSubscriptions: number;
    totalCancellations: number;
    netGrowth: number;
  };
}> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/admin/subscriptions/revenue-report?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

// ============ Admin API - Coupons ============

/**
 * [Admin] Get all coupons
 */
export async function adminGetCoupons(params?: {
  page?: number;
  limit?: number;
  isActive?: boolean;
}): Promise<{ data: Coupon[]; pagination: { page: number; limit: number; total: number } }> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/admin/coupons?${query}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

/**
 * [Admin] Create coupon
 */
export async function adminCreateCoupon(
  data: Omit<Coupon, 'id' | 'redemptionCount' | 'createdAt'>
): Promise<Coupon> {
  const response = await fetch(`${API_BASE_URL}/admin/coupons`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Coupon>(response);
}

/**
 * [Admin] Update coupon
 */
export async function adminUpdateCoupon(
  couponId: string,
  data: Partial<Coupon>
): Promise<Coupon> {
  const response = await fetch(`${API_BASE_URL}/admin/coupons/${couponId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Coupon>(response);
}

/**
 * [Admin] Delete coupon
 */
export async function adminDeleteCoupon(couponId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/admin/coupons/${couponId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al eliminar cupón' }));
    throw new Error(error.message);
  }
}

// ============ Export all functions ============

export const subscriptionApi = {
  // Channel subscriptions
  subscribeToChannel,
  unsubscribeFromChannel,
  checkChannelSubscription,
  getChannelSubscriptionStatus,
  updateChannelNotifications,
  upgradeChannelSubscription,
  getChannelSubscribers,
  getChannelSubscriptionStats,

  // User channel subscriptions
  getMyChannelSubscriptions,
  bulkSubscribeToChannels,

  // Notification preferences
  setChannelNotificationPreferences,
  getGlobalNotificationPreferences,
  updateGlobalNotificationPreferences,

  // Plans (public)
  getSubscriptionPlans,
  getSubscriptionPlanById,
  getSubscriptionPlanBySlug,

  // User subscription
  getMySubscription,
  createSubscription,
  cancelSubscription,
  pauseSubscription,
  resumeSubscription,
  changeSubscriptionPlan,

  // Payment methods
  getPaymentMethods,
  addPaymentMethod,
  removePaymentMethod,
  setDefaultPaymentMethod,

  // Billing
  getBillingHistory,
  getInvoices,
  getInvoiceById,
  downloadInvoicePdf,

  // Coupons
  validateCoupon,
  applyCoupon,

  // Admin - Plans
  adminCreatePlan,
  adminUpdatePlan,
  adminDeletePlan,
  adminTogglePlanStatus,

  // Admin - Subscriptions
  adminGetSubscriptions,
  adminGetSubscriptionById,
  adminExtendSubscription,
  adminRenewSubscription,
  adminExtendTrial,
  adminConvertTrial,
  adminCancelSubscription,

  // Admin - Bulk operations
  adminBulkCancelSubscriptions,
  adminBulkExtendSubscriptions,

  // Admin - Stats
  adminGetSubscriptionStats,
  adminGetTrialsEndingSoon,
  adminGetRevenueReport,

  // Admin - Coupons
  adminGetCoupons,
  adminCreateCoupon,
  adminUpdateCoupon,
  adminDeleteCoupon,
};

export default subscriptionApi;
