/**
 * Subscription Feature Module
 * 
 * Provides complete subscription functionality including:
 * - Channel subscriptions (following creators)
 * - Platform subscription plans
 * - Billing and payment management
 * - Trial management
 * - Notification preferences
 */

// Types
export * from '@/types/subscription.types';

// API
export { subscriptionApi } from '@/services/subscription/subscription.api';

// Service
export {
  SubscriptionService,
  getSubscriptionService,
  createSubscriptionService,
} from '@/services/subscription/subscription.service';

// Hooks
export {
  // Channel subscriptions
  useSubscribeToChannel,
  useUnsubscribeFromChannel,
  useCheckChannelSubscription,
  useMyChannelSubscriptions,
  useBulkSubscribeToChannels,
  useUpdateChannelNotifications,
  useUpgradeChannelSubscription,
  useChannelSubscribers,
  useChannelSubscriptionStats,
  // Notifications
  useGlobalNotificationPreferences,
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
  // Payment
  usePaymentMethods,
  useAddPaymentMethod,
  useRemovePaymentMethod,
  useBillingHistory,
  useInvoices,
  // Admin
  useAdminSubscriptions,
  useAdminSubscriptionById,
  useAdminSubscriptionStats,
  useAdminTrialsEndingSoon,
  useAdminCreatePlan,
  useAdminUpdatePlan,
  useAdminDeletePlan,
  useAdminExtendSubscription,
  useAdminCancelSubscription,
} from '@/hooks/useSubscription';

// Mappers
export {
  mapPlanToCard,
  mapPlansToCards,
  mapSubscriptionToCard,
  mapChannelSubscriptionToDisplay,
  mapChannelSubscriptionsToDisplay,
  mapChannelStatsToDisplay,
  mapAdminStatsToDisplay,
  formatPrice,
  formatNumber,
  formatPercent,
  formatDate,
  formatRelativeTime,
  getDaysRemaining,
  getStatusColor,
  getStatusBgColor,
  getTierColor,
  getTierBgColor,
  STATUS_LABELS,
  PLAN_TIER_LABELS,
  CHANNEL_TIER_LABELS,
  BILLING_CYCLE_LABELS,
  NOTIFICATION_LABELS,
  statusFilterOptions,
  planTierFilterOptions,
  billingCycleFilterOptions,
  channelTierFilterOptions,
} from '@/services/subscription/subscription.mappers';
