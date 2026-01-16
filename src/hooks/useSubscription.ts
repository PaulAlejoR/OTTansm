/**
 * Subscription React Query Hooks
 * Custom hooks for subscription management using React Query
 */

import { useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import {
  // Types
  IChannelSubscription,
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
  IGlobalNotificationPreferences,
  IChannelNotificationPreferences,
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

import {
  subscribeToChannel,
  unsubscribeFromChannel,
  checkChannelSubscription,
  getChannelSubscriptionStatus,
  updateChannelNotifications,
  upgradeChannelSubscription,
  getChannelSubscribers,
  getChannelSubscriptionStats,
  getMyChannelSubscriptions,
  bulkSubscribeToChannels,
  setChannelNotificationPreferences,
  getGlobalNotificationPreferences,
  updateGlobalNotificationPreferences,
  getSubscriptionPlans,
  getSubscriptionPlanById,
  getSubscriptionPlanBySlug,
  getMySubscription,
  createSubscription,
  cancelSubscription,
  pauseSubscription,
  resumeSubscription,
  changeSubscriptionPlan,
  getPaymentMethods,
  addPaymentMethod,
  removePaymentMethod,
  setDefaultPaymentMethod,
  getBillingHistory,
  getInvoices,
  getInvoiceById,
  downloadInvoicePdf,
  validateCoupon,
  applyCoupon,
  adminCreatePlan,
  adminUpdatePlan,
  adminDeletePlan,
  adminTogglePlanStatus,
  adminGetSubscriptions,
  adminGetSubscriptionById,
  adminExtendSubscription,
  adminRenewSubscription,
  adminExtendTrial,
  adminConvertTrial,
  adminCancelSubscription,
  adminBulkCancelSubscriptions,
  adminBulkExtendSubscriptions,
  adminGetSubscriptionStats,
  adminGetTrialsEndingSoon,
  adminGetRevenueReport,
  adminGetCoupons,
  adminCreateCoupon,
  adminUpdateCoupon,
  adminDeleteCoupon,
} from '@/services/subscription/subscription.api';

// ============ Query Keys ============

export const subscriptionKeys = {
  all: ['subscription'] as const,
  
  // Channel subscriptions
  channelSubscription: (channelId: string) => [...subscriptionKeys.all, 'channel', channelId] as const,
  channelSubscriptionCheck: (channelId: string) => [...subscriptionKeys.channelSubscription(channelId), 'check'] as const,
  channelSubscriptionStatus: (channelId: string) => [...subscriptionKeys.channelSubscription(channelId), 'status'] as const,
  channelSubscribers: (channelId: string, params?: QueryChannelSubscriptionsDto) => 
    [...subscriptionKeys.all, 'channel', channelId, 'subscribers', params] as const,
  channelStats: (channelId: string) => [...subscriptionKeys.all, 'channel', channelId, 'stats'] as const,
  
  // User channel subscriptions
  myChannelSubscriptions: (params?: QueryChannelSubscriptionsDto) => 
    [...subscriptionKeys.all, 'my-channels', params] as const,
  
  // Notification preferences
  notificationPreferences: () => [...subscriptionKeys.all, 'notification-preferences'] as const,
  globalNotifications: () => [...subscriptionKeys.notificationPreferences(), 'global'] as const,
  
  // Subscription plans
  plans: (params?: QuerySubscriptionPlansDto) => [...subscriptionKeys.all, 'plans', params] as const,
  planById: (planId: string) => [...subscriptionKeys.all, 'plan', planId] as const,
  planBySlug: (slug: string) => [...subscriptionKeys.all, 'plan', 'slug', slug] as const,
  
  // User subscription
  mySubscription: () => [...subscriptionKeys.all, 'my-subscription'] as const,
  
  // Payment methods
  paymentMethods: () => [...subscriptionKeys.all, 'payment-methods'] as const,
  
  // Billing
  billingHistory: () => [...subscriptionKeys.all, 'billing-history'] as const,
  invoices: (params?: { page?: number; limit?: number }) => [...subscriptionKeys.all, 'invoices', params] as const,
  invoiceById: (invoiceId: string) => [...subscriptionKeys.all, 'invoice', invoiceId] as const,
  
  // Coupons
  coupon: (code: string) => [...subscriptionKeys.all, 'coupon', code] as const,
  
  // Admin
  admin: {
    all: ['subscription', 'admin'] as const,
    subscriptions: (params?: { page?: number; limit?: number; status?: string; planId?: string }) => 
      ['subscription', 'admin', 'subscriptions', params] as const,
    subscriptionById: (id: string) => ['subscription', 'admin', 'subscription', id] as const,
    stats: () => ['subscription', 'admin', 'stats'] as const,
    trialsEnding: (days?: number) => ['subscription', 'admin', 'trials-ending', days] as const,
    revenueReport: (params?: { startDate?: string; endDate?: string; groupBy?: string }) => 
      ['subscription', 'admin', 'revenue-report', params] as const,
    coupons: (params?: { page?: number; limit?: number; isActive?: boolean }) => 
      ['subscription', 'admin', 'coupons', params] as const,
  },
};

// ============ Channel Subscription Hooks ============

/**
 * Check if user is subscribed to a channel
 */
export function useCheckChannelSubscription(
  channelId: string,
  options?: Omit<UseQueryOptions<ISubscriptionCheckResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.channelSubscriptionCheck(channelId),
    queryFn: () => checkChannelSubscription(channelId),
    enabled: !!channelId,
    ...options,
  });
}

/**
 * Get channel subscription status with details
 */
export function useChannelSubscriptionStatus(
  channelId: string,
  options?: Omit<UseQueryOptions<IChannelSubscription | null, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.channelSubscriptionStatus(channelId),
    queryFn: () => getChannelSubscriptionStatus(channelId),
    enabled: !!channelId,
    ...options,
  });
}

/**
 * Subscribe to a channel
 */
export function useSubscribeToChannel() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ channelId, data }: { channelId: string; data?: Partial<SubscribeToChannelDto> }) =>
      subscribeToChannel(channelId, data),
    onSuccess: (_, { channelId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.channelSubscription(channelId) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.myChannelSubscriptions() });
    },
  });
}

/**
 * Unsubscribe from a channel
 */
export function useUnsubscribeFromChannel() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (channelId: string) => unsubscribeFromChannel(channelId),
    onSuccess: (_, channelId) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.channelSubscription(channelId) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.myChannelSubscriptions() });
    },
  });
}

/**
 * Update channel notification preferences
 */
export function useUpdateChannelNotifications() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ channelId, data }: { channelId: string; data: UpdateChannelNotificationsDto }) =>
      updateChannelNotifications(channelId, data),
    onSuccess: (_, { channelId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.channelSubscription(channelId) });
    },
  });
}

/**
 * Upgrade channel subscription tier
 */
export function useUpgradeChannelSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ channelId, data }: { channelId: string; data: UpgradeChannelSubscriptionDto }) =>
      upgradeChannelSubscription(channelId, data),
    onSuccess: (_, { channelId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.channelSubscription(channelId) });
    },
  });
}

/**
 * Get channel subscribers (for channel owners)
 */
export function useChannelSubscribers(
  channelId: string,
  params?: QueryChannelSubscriptionsDto,
  options?: Omit<UseQueryOptions<IPaginatedSubscribers, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.channelSubscribers(channelId, params),
    queryFn: () => getChannelSubscribers(channelId, params),
    enabled: !!channelId,
    ...options,
  });
}

/**
 * Get channel subscription statistics
 */
export function useChannelSubscriptionStats(
  channelId: string,
  options?: Omit<UseQueryOptions<IChannelSubscriptionStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.channelStats(channelId),
    queryFn: () => getChannelSubscriptionStats(channelId),
    enabled: !!channelId,
    ...options,
  });
}

// ============ User Channel Subscriptions Hooks ============

/**
 * Get my channel subscriptions
 */
export function useMyChannelSubscriptions(
  params?: QueryChannelSubscriptionsDto,
  options?: Omit<UseQueryOptions<IPaginatedChannelSubscriptions, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.myChannelSubscriptions(params),
    queryFn: () => getMyChannelSubscriptions(params),
    ...options,
  });
}

/**
 * Bulk subscribe to multiple channels
 */
export function useBulkSubscribeToChannels() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: BulkSubscribeDto) => bulkSubscribeToChannels(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.myChannelSubscriptions() });
    },
  });
}

// ============ Notification Preferences Hooks ============

/**
 * Get global notification preferences
 */
export function useGlobalNotificationPreferences(
  options?: Omit<UseQueryOptions<IGlobalNotificationPreferences, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.globalNotifications(),
    queryFn: getGlobalNotificationPreferences,
    ...options,
  });
}

/**
 * Set channel notification preferences
 */
export function useSetChannelNotificationPreferences() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: SetNotificationPreferencesDto) => setChannelNotificationPreferences(data),
    onSuccess: (_, data) => {
      queryClient.invalidateQueries({ 
        queryKey: subscriptionKeys.channelSubscription(data.channelId) 
      });
    },
  });
}

/**
 * Update global notification preferences
 */
export function useUpdateGlobalNotificationPreferences() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: UpdateGlobalNotificationPreferencesDto) => 
      updateGlobalNotificationPreferences(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.globalNotifications() });
    },
  });
}

// ============ Subscription Plans Hooks ============

/**
 * Get all subscription plans
 */
export function useSubscriptionPlans(
  params?: QuerySubscriptionPlansDto,
  options?: Omit<UseQueryOptions<ISubscriptionPlan[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.plans(params),
    queryFn: () => getSubscriptionPlans(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}

/**
 * Get subscription plan by ID
 */
export function useSubscriptionPlanById(
  planId: string,
  options?: Omit<UseQueryOptions<ISubscriptionPlan, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.planById(planId),
    queryFn: () => getSubscriptionPlanById(planId),
    enabled: !!planId,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Get subscription plan by slug
 */
export function useSubscriptionPlanBySlug(
  slug: string,
  options?: Omit<UseQueryOptions<ISubscriptionPlan, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.planBySlug(slug),
    queryFn: () => getSubscriptionPlanBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

// ============ User Subscription Hooks ============

/**
 * Get my subscription
 */
export function useMySubscription(
  options?: Omit<UseQueryOptions<IUserSubscriptionWithRelations | null, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.mySubscription(),
    queryFn: getMySubscription,
    ...options,
  });
}

/**
 * Create subscription
 */
export function useCreateSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateUserSubscriptionDto) => createSubscription(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

/**
 * Cancel subscription
 */
export function useCancelSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data?: CancelSubscriptionDto }) =>
      cancelSubscription(subscriptionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

/**
 * Pause subscription
 */
export function usePauseSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data?: PauseSubscriptionDto }) =>
      pauseSubscription(subscriptionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

/**
 * Resume subscription
 */
export function useResumeSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data?: ResumeSubscriptionDto }) =>
      resumeSubscription(subscriptionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

/**
 * Change subscription plan
 */
export function useChangeSubscriptionPlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data: ChangeSubscriptionPlanDto }) =>
      changeSubscriptionPlan(subscriptionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

// ============ Payment Methods Hooks ============

/**
 * Get payment methods
 */
export function usePaymentMethods(
  options?: Omit<UseQueryOptions<PaymentMethod[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.paymentMethods(),
    queryFn: getPaymentMethods,
    ...options,
  });
}

/**
 * Add payment method
 */
export function useAddPaymentMethod() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreatePaymentMethodDTO) => addPaymentMethod(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.paymentMethods() });
    },
  });
}

/**
 * Remove payment method
 */
export function useRemovePaymentMethod() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (paymentMethodId: string) => removePaymentMethod(paymentMethodId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.paymentMethods() });
    },
  });
}

/**
 * Set default payment method
 */
export function useSetDefaultPaymentMethod() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (paymentMethodId: string) => setDefaultPaymentMethod(paymentMethodId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.paymentMethods() });
    },
  });
}

// ============ Billing Hooks ============

/**
 * Get billing history
 */
export function useBillingHistory(
  options?: Omit<UseQueryOptions<BillingHistory, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.billingHistory(),
    queryFn: getBillingHistory,
    ...options,
  });
}

/**
 * Get invoices
 */
export function useInvoices(
  params?: { page?: number; limit?: number },
  options?: Omit<UseQueryOptions<{ data: Invoice[]; pagination: { page: number; limit: number; total: number } }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.invoices(params),
    queryFn: () => getInvoices(params),
    ...options,
  });
}

/**
 * Get invoice by ID
 */
export function useInvoiceById(
  invoiceId: string,
  options?: Omit<UseQueryOptions<Invoice, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.invoiceById(invoiceId),
    queryFn: () => getInvoiceById(invoiceId),
    enabled: !!invoiceId,
    ...options,
  });
}

/**
 * Download invoice PDF
 */
export function useDownloadInvoicePdf() {
  return useMutation({
    mutationFn: (invoiceId: string) => downloadInvoicePdf(invoiceId),
  });
}

// ============ Coupon Hooks ============

/**
 * Validate coupon
 */
export function useValidateCoupon(
  code: string,
  options?: Omit<UseQueryOptions<Coupon, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.coupon(code),
    queryFn: () => validateCoupon(code),
    enabled: !!code && code.length >= 3,
    ...options,
  });
}

/**
 * Apply coupon
 */
export function useApplyCoupon() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data: ApplyCouponDTO }) =>
      applyCoupon(subscriptionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.mySubscription() });
    },
  });
}

// ============ Admin Plan Hooks ============

/**
 * [Admin] Create subscription plan
 */
export function useAdminCreatePlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateSubscriptionPlanDto) => adminCreatePlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.plans() });
    },
  });
}

/**
 * [Admin] Update subscription plan
 */
export function useAdminUpdatePlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ planId, data }: { planId: string; data: UpdateSubscriptionPlanDto }) =>
      adminUpdatePlan(planId, data),
    onSuccess: (_, { planId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.plans() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.planById(planId) });
    },
  });
}

/**
 * [Admin] Delete subscription plan
 */
export function useAdminDeletePlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (planId: string) => adminDeletePlan(planId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.plans() });
    },
  });
}

/**
 * [Admin] Toggle plan status
 */
export function useAdminTogglePlanStatus() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (planId: string) => adminTogglePlanStatus(planId),
    onSuccess: (_, planId) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.plans() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.planById(planId) });
    },
  });
}

// ============ Admin Subscription Hooks ============

/**
 * [Admin] Get all subscriptions
 */
export function useAdminSubscriptions(
  params?: { page?: number; limit?: number; status?: string; planId?: string; userId?: string },
  options?: Omit<UseQueryOptions<{
    data: IUserSubscriptionWithRelations[];
    pagination: { page: number; limit: number; total: number; pages: number };
  }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.subscriptions(params),
    queryFn: () => adminGetSubscriptions(params),
    ...options,
  });
}

/**
 * [Admin] Get subscription by ID
 */
export function useAdminSubscriptionById(
  subscriptionId: string,
  options?: Omit<UseQueryOptions<IUserSubscriptionWithRelations, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId),
    queryFn: () => adminGetSubscriptionById(subscriptionId),
    enabled: !!subscriptionId,
    ...options,
  });
}

/**
 * [Admin] Extend subscription
 */
export function useAdminExtendSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data: ExtendSubscriptionDto }) =>
      adminExtendSubscription(subscriptionId, data),
    onSuccess: (_, { subscriptionId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId) });
    },
  });
}

/**
 * [Admin] Renew subscription
 */
export function useAdminRenewSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (subscriptionId: string) => adminRenewSubscription(subscriptionId),
    onSuccess: (_, subscriptionId) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId) });
    },
  });
}

/**
 * [Admin] Extend trial
 */
export function useAdminExtendTrial() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data: ExtendTrialDto }) =>
      adminExtendTrial(subscriptionId, data),
    onSuccess: (_, { subscriptionId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.trialsEnding() });
    },
  });
}

/**
 * [Admin] Convert trial to paid
 */
export function useAdminConvertTrial() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data: ConvertTrialDto }) =>
      adminConvertTrial(subscriptionId, data),
    onSuccess: (_, { subscriptionId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.trialsEnding() });
    },
  });
}

/**
 * [Admin] Cancel subscription
 */
export function useAdminCancelSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ subscriptionId, data }: { subscriptionId: string; data?: CancelSubscriptionDto }) =>
      adminCancelSubscription(subscriptionId, data),
    onSuccess: (_, { subscriptionId }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptionById(subscriptionId) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.stats() });
    },
  });
}

// ============ Admin Bulk Operations Hooks ============

/**
 * [Admin] Bulk cancel subscriptions
 */
export function useAdminBulkCancelSubscriptions() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: BulkCancelSubscriptionsDto) => adminBulkCancelSubscriptions(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.stats() });
    },
  });
}

/**
 * [Admin] Bulk extend subscriptions
 */
export function useAdminBulkExtendSubscriptions() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: BulkExtendSubscriptionsDto) => adminBulkExtendSubscriptions(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.subscriptions() });
    },
  });
}

// ============ Admin Statistics Hooks ============

/**
 * [Admin] Get subscription statistics
 */
export function useAdminSubscriptionStats(
  options?: Omit<UseQueryOptions<ISubscriptionStatsOverview, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.stats(),
    queryFn: adminGetSubscriptionStats,
    staleTime: 60 * 1000, // 1 minute
    ...options,
  });
}

/**
 * [Admin] Get trials ending soon
 */
export function useAdminTrialsEndingSoon(
  days?: number,
  options?: Omit<UseQueryOptions<ITrialEndingSoon, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.trialsEnding(days),
    queryFn: () => adminGetTrialsEndingSoon(days),
    ...options,
  });
}

/**
 * [Admin] Get revenue report
 */
export function useAdminRevenueReport(
  params?: { startDate?: string; endDate?: string; groupBy?: 'day' | 'week' | 'month' },
  options?: Omit<UseQueryOptions<{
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
  }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.revenueReport(params),
    queryFn: () => adminGetRevenueReport(params),
    ...options,
  });
}

// ============ Admin Coupon Hooks ============

/**
 * [Admin] Get all coupons
 */
export function useAdminCoupons(
  params?: { page?: number; limit?: number; isActive?: boolean },
  options?: Omit<UseQueryOptions<{ data: Coupon[]; pagination: { page: number; limit: number; total: number } }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: subscriptionKeys.admin.coupons(params),
    queryFn: () => adminGetCoupons(params),
    ...options,
  });
}

/**
 * [Admin] Create coupon
 */
export function useAdminCreateCoupon() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Omit<Coupon, 'id' | 'redemptionCount' | 'createdAt'>) => adminCreateCoupon(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.coupons() });
    },
  });
}

/**
 * [Admin] Update coupon
 */
export function useAdminUpdateCoupon() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ couponId, data }: { couponId: string; data: Partial<Coupon> }) =>
      adminUpdateCoupon(couponId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.coupons() });
    },
  });
}

/**
 * [Admin] Delete coupon
 */
export function useAdminDeleteCoupon() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (couponId: string) => adminDeleteCoupon(couponId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.admin.coupons() });
    },
  });
}

// ============ Combined Export ============

export const useSubscription = {
  // Channel subscriptions
  useCheckChannelSubscription,
  useChannelSubscriptionStatus,
  useSubscribeToChannel,
  useUnsubscribeFromChannel,
  useUpdateChannelNotifications,
  useUpgradeChannelSubscription,
  useChannelSubscribers,
  useChannelSubscriptionStats,
  
  // User channel subscriptions
  useMyChannelSubscriptions,
  useBulkSubscribeToChannels,
  
  // Notifications
  useGlobalNotificationPreferences,
  useSetChannelNotificationPreferences,
  useUpdateGlobalNotificationPreferences,
  
  // Plans
  useSubscriptionPlans,
  useSubscriptionPlanById,
  useSubscriptionPlanBySlug,
  
  // User subscription
  useMySubscription,
  useCreateSubscription,
  useCancelSubscription,
  usePauseSubscription,
  useResumeSubscription,
  useChangeSubscriptionPlan,
  
  // Payment methods
  usePaymentMethods,
  useAddPaymentMethod,
  useRemovePaymentMethod,
  useSetDefaultPaymentMethod,
  
  // Billing
  useBillingHistory,
  useInvoices,
  useInvoiceById,
  useDownloadInvoicePdf,
  
  // Coupons
  useValidateCoupon,
  useApplyCoupon,
  
  // Admin - Plans
  useAdminCreatePlan,
  useAdminUpdatePlan,
  useAdminDeletePlan,
  useAdminTogglePlanStatus,
  
  // Admin - Subscriptions
  useAdminSubscriptions,
  useAdminSubscriptionById,
  useAdminExtendSubscription,
  useAdminRenewSubscription,
  useAdminExtendTrial,
  useAdminConvertTrial,
  useAdminCancelSubscription,
  
  // Admin - Bulk
  useAdminBulkCancelSubscriptions,
  useAdminBulkExtendSubscriptions,
  
  // Admin - Stats
  useAdminSubscriptionStats,
  useAdminTrialsEndingSoon,
  useAdminRevenueReport,
  
  // Admin - Coupons
  useAdminCoupons,
  useAdminCreateCoupon,
  useAdminUpdateCoupon,
  useAdminDeleteCoupon,
};

export default useSubscription;
