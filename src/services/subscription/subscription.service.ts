/**
 * Subscription Service Layer
 * 
 * Provides business logic and higher-level operations for subscription management.
 * Wraps API calls with caching, validation, and business rules.
 */

import {
  // Types
  IChannelSubscription,
  IChannelSubscriptionWithRelations,
  IChannelSubscriptionStats,
  ISubscriptionPlan,
  IUserSubscriptionWithRelations,
  ISubscriptionStatsOverview,
  IPaginatedChannelSubscriptions,
  IGlobalNotificationPreferences,
  SubscriptionStatus,
  BillingCycle,
  PlanTier,
  ChannelSubscriptionTier,
} from '@/types/subscription.types';

import {
  subscribeToChannel,
  unsubscribeFromChannel,
  checkChannelSubscription,
  getMyChannelSubscriptions,
  getSubscriptionPlans,
  getSubscriptionPlanById,
  getMySubscription,
  createSubscription,
  cancelSubscription,
  pauseSubscription,
  resumeSubscription,
  changeSubscriptionPlan,
  getGlobalNotificationPreferences,
  updateGlobalNotificationPreferences,
  adminGetSubscriptionStats,
  adminGetTrialsEndingSoon,
} from './subscription.api';

// ============================================================================
// Types
// ============================================================================

export interface SubscriptionServiceConfig {
  cacheEnabled?: boolean;
  cacheTTL?: number;
}

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

// ============================================================================
// Subscription Service Class
// ============================================================================

export class SubscriptionService {
  private config: SubscriptionServiceConfig;
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  constructor(config: SubscriptionServiceConfig = {}) {
    this.config = {
      cacheEnabled: true,
      cacheTTL: 5 * 60 * 1000, // 5 minutes default
      ...config,
    };
  }

  // ============ Cache Methods ============

  private getCached<T>(key: string): T | null {
    if (!this.config.cacheEnabled) return null;
    
    const entry = this.cache.get(key);
    if (!entry) return null;
    
    const isExpired = Date.now() - entry.timestamp > (this.config.cacheTTL || 0);
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data as T;
  }

  private setCache<T>(key: string, data: T): void {
    if (!this.config.cacheEnabled) return;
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

  // ============ Channel Subscription Methods ============

  /**
   * Subscribe to a channel with optional tier
   */
  async subscribeToChannel(
    channelId: string,
    tier: ChannelSubscriptionTier = ChannelSubscriptionTier.FREE,
    enableNotifications = true
  ): Promise<IChannelSubscription> {
    const result = await subscribeToChannel(channelId, {
      tier,
      notificationsEnabled: enableNotifications,
    });
    this.clearCache('channel-subscriptions');
    return result as unknown as IChannelSubscription;
  }

  /**
   * Unsubscribe from a channel
   */
  async unsubscribeFromChannel(channelId: string): Promise<void> {
    await unsubscribeFromChannel(channelId);
    this.clearCache('channel-subscriptions');
    this.cache.delete(`subscription-check:${channelId}`);
  }

  /**
   * Check if user is subscribed to a channel
   */
  async isSubscribedToChannel(channelId: string): Promise<boolean> {
    const cacheKey = `subscription-check:${channelId}`;
    const cached = this.getCached<boolean>(cacheKey);
    if (cached !== null) return cached;

    const result = await checkChannelSubscription(channelId);
    this.setCache(cacheKey, result.isSubscribed);
    return result.isSubscribed;
  }

  /**
   * Get user's channel subscriptions with pagination
   */
  async getMyChannelSubscriptions(
    page = 1,
    limit = 20
  ): Promise<IPaginatedChannelSubscriptions> {
    const cacheKey = `channel-subscriptions:${page}:${limit}`;
    const cached = this.getCached<IPaginatedChannelSubscriptions>(cacheKey);
    if (cached) return cached;

    const result = await getMyChannelSubscriptions({ page, limit });
    this.setCache(cacheKey, result);
    return result;
  }

  /**
   * Get all subscribed channels (paginated fetch all)
   */
  async getAllSubscribedChannels(): Promise<IChannelSubscriptionWithRelations[]> {
    const allSubscriptions: IChannelSubscriptionWithRelations[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const result = await getMyChannelSubscriptions({ page, limit: 100 });
      allSubscriptions.push(...result.data);
      hasMore = result.data.length === 100;
      page++;
    }

    return allSubscriptions;
  }

  // ============ Subscription Plan Methods ============

  /**
   * Get all available subscription plans
   */
  async getAvailablePlans(activeOnly = true): Promise<ISubscriptionPlan[]> {
    const cacheKey = `plans:${activeOnly}`;
    const cached = this.getCached<ISubscriptionPlan[]>(cacheKey);
    if (cached) return cached;

    const plans = await getSubscriptionPlans({ activeOnly });
    this.setCache(cacheKey, plans);
    return plans;
  }

  /**
   * Get plan by ID
   */
  async getPlanById(planId: string): Promise<ISubscriptionPlan | null> {
    const cacheKey = `plan:${planId}`;
    const cached = this.getCached<ISubscriptionPlan>(cacheKey);
    if (cached) return cached;

    try {
      const plan = await getSubscriptionPlanById(planId);
      this.setCache(cacheKey, plan);
      return plan;
    } catch {
      return null;
    }
  }

  /**
   * Get recommended plan based on usage
   */
  async getRecommendedPlan(): Promise<ISubscriptionPlan | null> {
    const plans = await this.getAvailablePlans();
    const featuredPlan = plans.find(p => p.isFeatured);
    return featuredPlan || plans.find(p => p.tier === PlanTier.PREMIUM) || null;
  }

  /**
   * Compare plans and return differences
   */
  async comparePlans(planIds: string[]): Promise<{
    plans: ISubscriptionPlan[];
    comparisonMatrix: Record<string, Record<string, boolean | string | number>>;
  }> {
    const plans = await Promise.all(planIds.map(id => this.getPlanById(id)));
    const validPlans = plans.filter((p): p is ISubscriptionPlan => p !== null);

    const comparisonMatrix: Record<string, Record<string, boolean | string | number>> = {};
    
    const features = ['adFree', 'offlineViewing', 'maxVideoQuality', 'simultaneousStreams'];
    features.forEach(feature => {
      comparisonMatrix[feature] = {};
      validPlans.forEach(plan => {
        comparisonMatrix[feature][plan.id] = plan[feature as keyof ISubscriptionPlan] as boolean | string | number;
      });
    });

    return { plans: validPlans, comparisonMatrix };
  }

  // ============ User Subscription Methods ============

  /**
   * Get current user's subscription
   */
  async getMySubscription(): Promise<IUserSubscriptionWithRelations | null> {
    const cacheKey = 'my-subscription';
    const cached = this.getCached<IUserSubscriptionWithRelations>(cacheKey);
    if (cached) return cached;

    const subscription = await getMySubscription();
    if (subscription) {
      this.setCache(cacheKey, subscription);
    }
    return subscription;
  }

  /**
   * Subscribe to a plan
   */
  async subscribeToPlan(
    planId: string,
    billingCycle: BillingCycle = BillingCycle.MONTHLY,
    startTrial = false
  ): Promise<IUserSubscriptionWithRelations> {
    const result = await createSubscription({
      planId,
      billingCycle,
      startTrial,
      trialDays: startTrial ? 14 : undefined,
    });
    this.clearCache('my-subscription');
    return result as IUserSubscriptionWithRelations;
  }

  /**
   * Cancel subscription
   */
  async cancelSubscription(
    subscriptionId: string,
    reason?: string,
    cancelAtPeriodEnd = true
  ): Promise<void> {
    await cancelSubscription(subscriptionId, { reason, cancelAtPeriodEnd });
    this.clearCache('my-subscription');
  }

  /**
   * Pause subscription
   */
  async pauseSubscription(subscriptionId: string, pauseDays = 30): Promise<void> {
    await pauseSubscription(subscriptionId, { pauseDays });
    this.clearCache('my-subscription');
  }

  /**
   * Resume paused subscription
   */
  async resumeSubscription(subscriptionId: string): Promise<void> {
    await resumeSubscription(subscriptionId);
    this.clearCache('my-subscription');
  }

  /**
   * Change to a different plan
   */
  async changePlan(
    subscriptionId: string,
    newPlanId: string,
    applyImmediately = true
  ): Promise<void> {
    await changeSubscriptionPlan(subscriptionId, {
      newPlanId,
      applyImmediately,
      prorate: true,
    });
    this.clearCache('my-subscription');
  }

  /**
   * Check if user has active subscription
   */
  async hasActiveSubscription(): Promise<boolean> {
    const subscription = await this.getMySubscription();
    if (!subscription) return false;
    
    return [
      SubscriptionStatus.ACTIVE,
      SubscriptionStatus.TRIALING,
    ].includes(subscription.status);
  }

  /**
   * Check if user is on trial
   */
  async isOnTrial(): Promise<boolean> {
    const subscription = await this.getMySubscription();
    return subscription?.status === SubscriptionStatus.TRIALING;
  }

  /**
   * Get days remaining in trial
   */
  async getTrialDaysRemaining(): Promise<number | null> {
    const subscription = await this.getMySubscription();
    if (subscription?.status !== SubscriptionStatus.TRIALING || !subscription.trialEnd) {
      return null;
    }
    
    const trialEnd = new Date(subscription.trialEnd);
    const now = new Date();
    const diffMs = trialEnd.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

  /**
   * Get days until subscription renews
   */
  async getDaysUntilRenewal(): Promise<number | null> {
    const subscription = await this.getMySubscription();
    if (!subscription?.currentPeriodEnd) return null;
    
    const periodEnd = new Date(subscription.currentPeriodEnd);
    const now = new Date();
    const diffMs = periodEnd.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

  // ============ Notification Preferences Methods ============

  /**
   * Get global notification preferences
   */
  async getNotificationPreferences(): Promise<IGlobalNotificationPreferences> {
    const cacheKey = 'notification-preferences';
    const cached = this.getCached<IGlobalNotificationPreferences>(cacheKey);
    if (cached) return cached;

    const prefs = await getGlobalNotificationPreferences();
    this.setCache(cacheKey, prefs);
    return prefs;
  }

  /**
   * Update notification preferences
   */
  async updateNotificationPreferences(
    preferences: Partial<IGlobalNotificationPreferences>
  ): Promise<IGlobalNotificationPreferences> {
    const result = await updateGlobalNotificationPreferences(preferences);
    this.clearCache('notification-preferences');
    return result;
  }

  // ============ Admin Methods ============

  /**
   * Get subscription statistics (admin)
   */
  async getSubscriptionStats(): Promise<ISubscriptionStatsOverview> {
    return adminGetSubscriptionStats();
  }

  /**
   * Get trials ending soon (admin)
   */
  async getTrialsEndingSoon(days = 7): Promise<{ data: unknown[]; total: number }> {
    return adminGetTrialsEndingSoon(days);
  }

  // ============ Utility Methods ============

  /**
   * Calculate annual savings for yearly billing
   */
  calculateAnnualSavings(plan: ISubscriptionPlan): {
    monthlyTotal: number;
    yearlyPrice: number;
    savings: number;
    savingsPercent: number;
  } {
    const monthlyTotal = (plan.priceMonthly || 0) * 12;
    const yearlyPrice = plan.priceYearly || monthlyTotal;
    const savings = monthlyTotal - yearlyPrice;
    const savingsPercent = monthlyTotal > 0 ? (savings / monthlyTotal) * 100 : 0;

    return {
      monthlyTotal,
      yearlyPrice,
      savings,
      savingsPercent: Math.round(savingsPercent),
    };
  }

  /**
   * Format price for display
   */
  formatPrice(amount: number, currency = 'USD'): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency,
    }).format(amount);
  }

  /**
   * Get subscription status display info
   */
  getStatusInfo(status: SubscriptionStatus): {
    label: string;
    color: string;
    bgColor: string;
    description: string;
  } {
    const statusMap: Record<SubscriptionStatus, { label: string; color: string; bgColor: string; description: string }> = {
      [SubscriptionStatus.ACTIVE]: {
        label: 'Activa',
        color: 'text-green-500',
        bgColor: 'bg-green-500/20',
        description: 'Tu suscripción está activa',
      },
      [SubscriptionStatus.TRIALING]: {
        label: 'Prueba',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/20',
        description: 'Estás en período de prueba',
      },
      [SubscriptionStatus.CANCELED]: {
        label: 'Cancelada',
        color: 'text-zinc-500',
        bgColor: 'bg-zinc-500/20',
        description: 'Suscripción cancelada',
      },
      [SubscriptionStatus.PAUSED]: {
        label: 'Pausada',
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/20',
        description: 'Suscripción pausada temporalmente',
      },
      [SubscriptionStatus.PAST_DUE]: {
        label: 'Pago Vencido',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/20',
        description: 'Hay un pago pendiente',
      },
      [SubscriptionStatus.UNPAID]: {
        label: 'No Pagada',
        color: 'text-red-500',
        bgColor: 'bg-red-500/20',
        description: 'Pago no procesado',
      },
      [SubscriptionStatus.EXPIRED]: {
        label: 'Expirada',
        color: 'text-zinc-500',
        bgColor: 'bg-zinc-500/20',
        description: 'La suscripción ha expirado',
      },
      [SubscriptionStatus.INCOMPLETE]: {
        label: 'Incompleta',
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/20',
        description: 'Configuración incompleta',
      },
      [SubscriptionStatus.INCOMPLETE_EXPIRED]: {
        label: 'Expirada (Incompleta)',
        color: 'text-zinc-500',
        bgColor: 'bg-zinc-500/20',
        description: 'Configuración expirada',
      },
    };

    return statusMap[status] || {
      label: status,
      color: 'text-zinc-500',
      bgColor: 'bg-zinc-500/20',
      description: 'Estado desconocido',
    };
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

let serviceInstance: SubscriptionService | null = null;

export function getSubscriptionService(): SubscriptionService {
  if (!serviceInstance) {
    serviceInstance = new SubscriptionService();
  }
  return serviceInstance;
}

export function createSubscriptionService(
  config?: SubscriptionServiceConfig
): SubscriptionService {
  return new SubscriptionService(config);
}

export default SubscriptionService;
