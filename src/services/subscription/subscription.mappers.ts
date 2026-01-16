/**
 * Subscription Mappers
 * 
 * Utility functions for transforming subscription data for UI display.
 * Provides consistent formatting and mapping across components.
 */

import {
  ISubscriptionPlan,
  IUserSubscriptionWithRelations,
  IChannelSubscriptionWithRelations,
  IChannelSubscriptionStats,
  ISubscriptionStatsOverview,
  SubscriptionStatus,
  BillingCycle,
  PlanTier,
  ChannelSubscriptionTier,
  NotificationPreference,
} from '@/types/subscription.types';

// ============================================================================
// Display Types
// ============================================================================

export interface PlanCardDisplay {
  id: string;
  name: string;
  slug: string;
  description: string;
  tier: PlanTier;
  tierLabel: string;
  priceMonthly: string;
  priceYearly: string;
  priceLifetime: string | null;
  currency: string;
  features: string[];
  maxVideoQuality: string;
  simultaneousStreams: number;
  adFree: boolean;
  offlineViewing: boolean;
  isActive: boolean;
  isFeatured: boolean;
  annualSavings: string;
  annualSavingsPercent: number;
}

export interface SubscriptionCardDisplay {
  id: string;
  planName: string;
  planTier: PlanTier;
  status: SubscriptionStatus;
  statusLabel: string;
  statusColor: string;
  statusBgColor: string;
  billingCycle: BillingCycle;
  billingCycleLabel: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  nextBillingDate: string;
  daysRemaining: number;
  cancelAtPeriodEnd: boolean;
  isTrial: boolean;
  trialDaysRemaining: number | null;
  canCancel: boolean;
  canPause: boolean;
  canResume: boolean;
  canUpgrade: boolean;
}

export interface ChannelSubscriptionDisplay {
  id: string;
  channelId: string;
  channelName: string;
  channelSlug: string;
  channelAvatar: string | null;
  isVerified: boolean;
  tier: ChannelSubscriptionTier;
  tierLabel: string;
  tierColor: string;
  notificationsEnabled: boolean;
  subscribedAt: string;
  subscribedAtRelative: string;
}

export interface ChannelStatsDisplay {
  totalSubscribers: string;
  freeSubscribers: string;
  basicSubscribers: string;
  premiumSubscribers: string;
  subscribersToday: string;
  subscribersThisWeek: string;
  subscribersThisMonth: string;
  growthRate: string;
  churnRate: string;
  retentionRate: string;
}

export interface AdminStatsDisplay {
  totalSubscriptions: string;
  activeSubscriptions: string;
  trialingSubscriptions: string;
  pausedSubscriptions: string;
  canceledSubscriptions: string;
  mrr: string;
  arr: string;
  arpu: string;
  churnRate: string;
  trialConversionRate: string;
  byPlan: Array<{ name: string; count: number; percentage: number }>;
  byBillingCycle: Array<{ name: string; count: number; percentage: number }>;
}

// ============================================================================
// Label Constants
// ============================================================================

export const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.ACTIVE]: 'Activa',
  [SubscriptionStatus.CANCELED]: 'Cancelada',
  [SubscriptionStatus.PAST_DUE]: 'Pago Vencido',
  [SubscriptionStatus.UNPAID]: 'No Pagada',
  [SubscriptionStatus.TRIALING]: 'Prueba',
  [SubscriptionStatus.PAUSED]: 'Pausada',
  [SubscriptionStatus.EXPIRED]: 'Expirada',
  [SubscriptionStatus.INCOMPLETE]: 'Incompleta',
  [SubscriptionStatus.INCOMPLETE_EXPIRED]: 'Expirada',
};

export const PLAN_TIER_LABELS: Record<PlanTier, string> = {
  [PlanTier.FREE]: 'Gratuito',
  [PlanTier.BASIC]: 'Básico',
  [PlanTier.STANDARD]: 'Estándar',
  [PlanTier.PREMIUM]: 'Premium',
  [PlanTier.ENTERPRISE]: 'Empresarial',
};

export const CHANNEL_TIER_LABELS: Record<ChannelSubscriptionTier, string> = {
  [ChannelSubscriptionTier.FREE]: 'Seguidor',
  [ChannelSubscriptionTier.BASIC]: 'Básico',
  [ChannelSubscriptionTier.PREMIUM]: 'Premium',
};

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  [BillingCycle.MONTHLY]: 'Mensual',
  [BillingCycle.YEARLY]: 'Anual',
  [BillingCycle.LIFETIME]: 'De Por Vida',
};

export const NOTIFICATION_LABELS: Record<NotificationPreference, string> = {
  [NotificationPreference.ALL]: 'Todas',
  [NotificationPreference.VIDEOS_ONLY]: 'Solo Videos',
  [NotificationPreference.STREAMS_ONLY]: 'Solo Streams',
  [NotificationPreference.IMPORTANT_ONLY]: 'Solo Importantes',
  [NotificationPreference.NONE]: 'Ninguna',
};

// ============================================================================
// Status Colors
// ============================================================================

export function getStatusColor(status: SubscriptionStatus): string {
  const colors: Record<SubscriptionStatus, string> = {
    [SubscriptionStatus.ACTIVE]: 'text-green-500',
    [SubscriptionStatus.TRIALING]: 'text-blue-500',
    [SubscriptionStatus.PAUSED]: 'text-yellow-500',
    [SubscriptionStatus.CANCELED]: 'text-zinc-500',
    [SubscriptionStatus.PAST_DUE]: 'text-orange-500',
    [SubscriptionStatus.UNPAID]: 'text-red-500',
    [SubscriptionStatus.EXPIRED]: 'text-zinc-500',
    [SubscriptionStatus.INCOMPLETE]: 'text-yellow-500',
    [SubscriptionStatus.INCOMPLETE_EXPIRED]: 'text-zinc-500',
  };
  return colors[status] || 'text-zinc-500';
}

export function getStatusBgColor(status: SubscriptionStatus): string {
  const colors: Record<SubscriptionStatus, string> = {
    [SubscriptionStatus.ACTIVE]: 'bg-green-500/20',
    [SubscriptionStatus.TRIALING]: 'bg-blue-500/20',
    [SubscriptionStatus.PAUSED]: 'bg-yellow-500/20',
    [SubscriptionStatus.CANCELED]: 'bg-zinc-500/20',
    [SubscriptionStatus.PAST_DUE]: 'bg-orange-500/20',
    [SubscriptionStatus.UNPAID]: 'bg-red-500/20',
    [SubscriptionStatus.EXPIRED]: 'bg-zinc-500/20',
    [SubscriptionStatus.INCOMPLETE]: 'bg-yellow-500/20',
    [SubscriptionStatus.INCOMPLETE_EXPIRED]: 'bg-zinc-500/20',
  };
  return colors[status] || 'bg-zinc-500/20';
}

export function getTierColor(tier: ChannelSubscriptionTier | PlanTier): string {
  const colors: Record<string, string> = {
    'channel_free': 'text-zinc-400',
    'channel_basic': 'text-blue-400',
    'channel_premium': 'text-purple-400',
    'free': 'text-zinc-400',
    'basic': 'text-blue-400',
    'standard': 'text-cyan-400',
    'premium': 'text-purple-400',
    'enterprise': 'text-amber-400',
  };
  return colors[tier] || 'text-zinc-400';
}

export function getTierBgColor(tier: ChannelSubscriptionTier | PlanTier): string {
  const colors: Record<string, string> = {
    'channel_free': 'bg-zinc-500/20',
    'channel_basic': 'bg-blue-500/20',
    'channel_premium': 'bg-purple-500/20',
    'free': 'bg-zinc-500/20',
    'basic': 'bg-blue-500/20',
    'standard': 'bg-cyan-500/20',
    'premium': 'bg-purple-500/20',
    'enterprise': 'bg-amber-500/20',
  };
  return colors[tier] || 'bg-zinc-500/20';
}

// ============================================================================
// Formatting Utilities
// ============================================================================

export function formatPrice(amount: number | undefined, currency = 'USD'): string {
  if (amount === undefined || amount === null) return '-';
  if (amount === 0) return 'Gratis';
  
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toLocaleString('es-ES');
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  if (diffDays < 365) return `Hace ${Math.floor(diffDays / 30)} meses`;
  return `Hace ${Math.floor(diffDays / 365)} años`;
}

export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

// ============================================================================
// Plan Mappers
// ============================================================================

export function mapPlanToCard(plan: ISubscriptionPlan): PlanCardDisplay {
  const monthlyTotal = (plan.priceMonthly || 0) * 12;
  const yearlyPrice = plan.priceYearly || monthlyTotal;
  const savings = monthlyTotal - yearlyPrice;
  const savingsPercent = monthlyTotal > 0 ? Math.round((savings / monthlyTotal) * 100) : 0;

  return {
    id: plan.id,
    name: plan.name,
    slug: plan.slug,
    description: plan.description || '',
    tier: plan.tier,
    tierLabel: PLAN_TIER_LABELS[plan.tier],
    priceMonthly: formatPrice(plan.priceMonthly, plan.currency),
    priceYearly: formatPrice(plan.priceYearly, plan.currency),
    priceLifetime: plan.priceLifetime ? formatPrice(plan.priceLifetime, plan.currency) : null,
    currency: plan.currency,
    features: plan.features || [],
    maxVideoQuality: plan.maxVideoQuality || 'SD',
    simultaneousStreams: plan.simultaneousStreams,
    adFree: plan.adFree,
    offlineViewing: plan.offlineViewing,
    isActive: plan.isActive,
    isFeatured: plan.isFeatured,
    annualSavings: formatPrice(savings, plan.currency),
    annualSavingsPercent: savingsPercent,
  };
}

export function mapPlansToCards(plans: ISubscriptionPlan[]): PlanCardDisplay[] {
  return plans.map(mapPlanToCard).sort((a, b) => {
    const tierOrder = [PlanTier.FREE, PlanTier.BASIC, PlanTier.STANDARD, PlanTier.PREMIUM, PlanTier.ENTERPRISE];
    return tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier);
  });
}

// ============================================================================
// Subscription Mappers
// ============================================================================

export function mapSubscriptionToCard(
  subscription: IUserSubscriptionWithRelations
): SubscriptionCardDisplay {
  const status = subscription.status;
  const isTrial = status === SubscriptionStatus.TRIALING;
  const trialDaysRemaining = subscription.trialEnd 
    ? getDaysRemaining(subscription.trialEnd) 
    : null;
  const daysRemaining = getDaysRemaining(subscription.currentPeriodEnd);

  const canCancel = [SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING].includes(status) 
    && !subscription.cancelAtPeriodEnd;
  const canPause = status === SubscriptionStatus.ACTIVE;
  const canResume = status === SubscriptionStatus.PAUSED;
  const canUpgrade = [SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING].includes(status);

  return {
    id: subscription.id,
    planName: subscription.plan?.name || 'Plan Desconocido',
    planTier: subscription.plan?.tier || PlanTier.FREE,
    status,
    statusLabel: STATUS_LABELS[status],
    statusColor: getStatusColor(status),
    statusBgColor: getStatusBgColor(status),
    billingCycle: subscription.billingCycle,
    billingCycleLabel: BILLING_CYCLE_LABELS[subscription.billingCycle],
    currentPeriodStart: formatDate(subscription.currentPeriodStart),
    currentPeriodEnd: formatDate(subscription.currentPeriodEnd),
    nextBillingDate: subscription.cancelAtPeriodEnd 
      ? 'No se renovará' 
      : formatDate(subscription.currentPeriodEnd),
    daysRemaining,
    cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
    isTrial,
    trialDaysRemaining,
    canCancel,
    canPause,
    canResume,
    canUpgrade,
  };
}

// ============================================================================
// Channel Subscription Mappers
// ============================================================================

export function mapChannelSubscriptionToDisplay(
  subscription: IChannelSubscriptionWithRelations
): ChannelSubscriptionDisplay {
  return {
    id: subscription.id,
    channelId: subscription.channelId,
    channelName: subscription.channel?.name || 'Canal Desconocido',
    channelSlug: subscription.channel?.slug || '',
    channelAvatar: subscription.channel?.avatarUrl || null,
    isVerified: subscription.channel?.isVerified || false,
    tier: subscription.tier,
    tierLabel: CHANNEL_TIER_LABELS[subscription.tier],
    tierColor: getTierColor(subscription.tier),
    notificationsEnabled: subscription.notificationsEnabled,
    subscribedAt: formatDate(subscription.subscribedAt),
    subscribedAtRelative: formatRelativeTime(subscription.subscribedAt),
  };
}

export function mapChannelSubscriptionsToDisplay(
  subscriptions: IChannelSubscriptionWithRelations[]
): ChannelSubscriptionDisplay[] {
  return subscriptions.map(mapChannelSubscriptionToDisplay);
}

// ============================================================================
// Stats Mappers
// ============================================================================

export function mapChannelStatsToDisplay(
  stats: IChannelSubscriptionStats
): ChannelStatsDisplay {
  const retentionRate = 100 - stats.churnRate;
  
  return {
    totalSubscribers: formatNumber(stats.totalSubscribers),
    freeSubscribers: formatNumber(stats.freeSubscribers),
    basicSubscribers: formatNumber(stats.basicSubscribers),
    premiumSubscribers: formatNumber(stats.premiumSubscribers),
    subscribersToday: `+${formatNumber(stats.subscribersToday)}`,
    subscribersThisWeek: `+${formatNumber(stats.subscribersThisWeek)}`,
    subscribersThisMonth: `+${formatNumber(stats.subscribersThisMonth)}`,
    growthRate: `${stats.growthRate >= 0 ? '+' : ''}${formatPercent(stats.growthRate)}`,
    churnRate: formatPercent(stats.churnRate),
    retentionRate: formatPercent(retentionRate),
  };
}

export function mapAdminStatsToDisplay(
  stats: ISubscriptionStatsOverview
): AdminStatsDisplay {
  const total = stats.totalSubscriptions || 1;
  
  const byPlan = Object.entries(stats.byPlan || {}).map(([name, count]) => ({
    name: PLAN_TIER_LABELS[name as PlanTier] || name,
    count: count as number,
    percentage: Math.round(((count as number) / total) * 100),
  }));

  const byBillingCycle = Object.entries(stats.byBillingCycle || {}).map(([name, count]) => ({
    name: BILLING_CYCLE_LABELS[name as BillingCycle] || name,
    count: count as number,
    percentage: Math.round(((count as number) / total) * 100),
  }));

  return {
    totalSubscriptions: formatNumber(stats.totalSubscriptions),
    activeSubscriptions: formatNumber(stats.activeSubscriptions),
    trialingSubscriptions: formatNumber(stats.trialingSubscriptions),
    pausedSubscriptions: formatNumber(stats.pausedSubscriptions),
    canceledSubscriptions: formatNumber(stats.canceledSubscriptions),
    mrr: formatPrice(stats.mrr),
    arr: formatPrice(stats.arr),
    arpu: formatPrice(stats.averageRevenuePerUser),
    churnRate: formatPercent(stats.churnRate),
    trialConversionRate: formatPercent(stats.trialConversionRate),
    byPlan,
    byBillingCycle,
  };
}

// ============================================================================
// Filter Options
// ============================================================================

export const statusFilterOptions = [
  { value: '', label: 'Todos los estados' },
  { value: SubscriptionStatus.ACTIVE, label: 'Activas' },
  { value: SubscriptionStatus.TRIALING, label: 'En Prueba' },
  { value: SubscriptionStatus.PAUSED, label: 'Pausadas' },
  { value: SubscriptionStatus.CANCELED, label: 'Canceladas' },
  { value: SubscriptionStatus.PAST_DUE, label: 'Pago Vencido' },
  { value: SubscriptionStatus.EXPIRED, label: 'Expiradas' },
];

export const planTierFilterOptions = [
  { value: '', label: 'Todos los planes' },
  { value: PlanTier.FREE, label: 'Gratuito' },
  { value: PlanTier.BASIC, label: 'Básico' },
  { value: PlanTier.STANDARD, label: 'Estándar' },
  { value: PlanTier.PREMIUM, label: 'Premium' },
  { value: PlanTier.ENTERPRISE, label: 'Empresarial' },
];

export const billingCycleFilterOptions = [
  { value: '', label: 'Todos los ciclos' },
  { value: BillingCycle.MONTHLY, label: 'Mensual' },
  { value: BillingCycle.YEARLY, label: 'Anual' },
  { value: BillingCycle.LIFETIME, label: 'De Por Vida' },
];

export const channelTierFilterOptions = [
  { value: '', label: 'Todos los tiers' },
  { value: ChannelSubscriptionTier.FREE, label: 'Seguidor' },
  { value: ChannelSubscriptionTier.BASIC, label: 'Básico' },
  { value: ChannelSubscriptionTier.PREMIUM, label: 'Premium' },
];
