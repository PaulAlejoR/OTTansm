// Subscription & Payment Types

// ============ ENUMS ============

/**
 * Tier de suscripción a canal
 */
export enum ChannelSubscriptionTier {
  FREE = 'free', // Suscripción gratuita (seguidor)
  BASIC = 'basic', // Suscripción básica con beneficios
  PREMIUM = 'premium', // Suscripción premium con todos los beneficios
}

/**
 * Tier de suscripción de plataforma
 */
export enum SubscriptionTier {
  FREE = 'free',
  BASIC = 'basic',
  PREMIUM = 'premium',
  PRO = 'pro',
}

/**
 * Estado de suscripción
 */
export enum SubscriptionStatus {
  ACTIVE = 'active',
  CANCELED = 'canceled',
  PAST_DUE = 'past_due',
  UNPAID = 'unpaid',
  TRIALING = 'trialing',
  PAUSED = 'paused',
  EXPIRED = 'expired',
  INCOMPLETE = 'incomplete',
  INCOMPLETE_EXPIRED = 'incomplete_expired',
}

/**
 * Ciclo de facturación
 */
export enum BillingCycle {
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  LIFETIME = 'lifetime',
}

/**
 * Período de facturación
 */
export enum BillingPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

/**
 * Tier del plan
 */
export enum PlanTier {
  FREE = 'free',
  BASIC = 'basic',
  STANDARD = 'standard',
  PREMIUM = 'premium',
  ENTERPRISE = 'enterprise',
}

/**
 * Preferencia de notificaciones
 */
export enum NotificationPreference {
  ALL = 'all',
  VIDEOS_ONLY = 'videos_only',
  STREAMS_ONLY = 'streams_only',
  IMPORTANT_ONLY = 'important_only',
  NONE = 'none',
}

/**
 * Tipo de contenido para notificaciones
 */
export enum ContentType {
  VIDEO = 'video',
  STREAM = 'stream',
  POST = 'post',
  COMMUNITY = 'community',
  ALL = 'all',
}

export enum BillingInterval {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
}

export enum VideoQualityLimit {
  SD = 'sd',
  HD = 'hd',
  FULL_HD = 'full_hd',
  ULTRA_HD = 'ultra_hd',
}

export enum PaymentMethodType {
  CARD = 'card',
  PAYPAL = 'paypal',
  BANK_ACCOUNT = 'bank_account',
  WALLET = 'wallet',
}

export enum CardBrand {
  VISA = 'visa',
  MASTERCARD = 'mastercard',
  AMEX = 'amex',
  DISCOVER = 'discover',
  DINERS = 'diners',
  JCB = 'jcb',
  UNIONPAY = 'unionpay',
}

export enum InvoiceStatus {
  DRAFT = 'draft',
  OPEN = 'open',
  PAID = 'paid',
  VOID = 'void',
  UNCOLLECTIBLE = 'uncollectible',
}

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  CANCELED = 'canceled',
  REFUNDED = 'refunded',
}

export enum DiscountType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
}

export enum CouponDuration {
  ONCE = 'once',
  REPEATING = 'repeating',
  FOREVER = 'forever',
}

// ============ INTERFACES - Channel Subscription ============

/**
 * Suscripción a canal
 */
export interface IChannelSubscription {
  id: string;
  userId: string;
  channelId: string;
  tier: ChannelSubscriptionTier;
  notificationsEnabled: boolean;
  subscribedAt: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Suscripción a canal con relaciones
 */
export interface IChannelSubscriptionWithRelations extends IChannelSubscription {
  user?: {
    id: string;
    username: string;
    displayName?: string;
    avatarUrl?: string;
  };
  channel?: {
    id: string;
    name: string;
    slug: string;
    avatarUrl?: string;
    isVerified: boolean;
  };
}

/**
 * Estadísticas de suscriptores del canal
 */
export interface IChannelSubscriptionStats {
  totalSubscribers: number;
  freeSubscribers: number;
  basicSubscribers: number;
  premiumSubscribers: number;
  subscribersToday: number;
  subscribersThisWeek: number;
  subscribersThisMonth: number;
  growthRate: number;
  churnRate: number;
}

// ============ INTERFACES - Subscription Plan ============

/**
 * Plan de suscripción
 */
export interface ISubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description?: string;
  tier: PlanTier;
  priceMonthly?: number;
  priceYearly?: number;
  priceLifetime?: number;
  price?: number; // Alias for priceMonthly
  billingPeriod?: BillingPeriod;
  currency: string;
  features: string[];
  maxVideosPerMonth?: number;
  maxStorageGb?: number;
  maxVideoQuality?: string;
  adFree: boolean;
  offlineViewing: boolean;
  simultaneousStreams: number;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
  stripeProductId?: string;
  createdAt: string;
  updatedAt: string;
}

// ============ INTERFACES - User Subscription ============

/**
 * Suscripción de usuario a plataforma
 */
export interface IUserSubscription {
  id: string;
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string;
  pausedAt?: string;
  resumesAt?: string;
  trialStart?: string;
  trialEnd?: string;
  stripeSubscriptionId?: string;
  stripeCustomerId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Suscripción de usuario con relaciones
 */
export interface IUserSubscriptionWithRelations extends IUserSubscription {
  plan?: ISubscriptionPlan;
  user?: {
    id: string;
    email: string;
    username: string;
  };
}

// ============ INTERFACES - Notification Preferences ============

/**
 * Preferencias de notificación por canal
 */
export interface IChannelNotificationPreferences {
  channelId: string;
  preference: NotificationPreference;
  contentTypes: ContentType[];
  emailNotifications: boolean;
  pushNotifications: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

/**
 * Preferencias globales de notificación
 */
export interface IGlobalNotificationPreferences {
  globalEnabled: boolean;
  emailEnabled: boolean;
  pushEnabled: boolean;
  newVideoNotifications: boolean;
  liveStreamNotifications: boolean;
  communityNotifications: boolean;
  weeklyDigest: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
  // Additional properties for compatibility
  emailNewContent?: boolean;
  emailPromotions?: boolean;
  emailNewsletter?: boolean;
  pushNewContent?: boolean;
  pushRecommendations?: boolean;
  pushActivity?: boolean;
  smsAlerts?: boolean;
}

// ============ INTERFACES - Payment ============

export interface PlanFeature {
  id: string;
  name: string;
  description?: string;
  included: boolean;
  value?: string | number;
}

export interface PlanLimits {
  maxProfiles: number;
  maxSimultaneousStreams: number;
  maxDownloads: number;
  videoQuality: VideoQualityLimit;
  adFree: boolean;
  offlineViewing: boolean;
  earlyAccess: boolean;
}

export interface PaymentMethod {
  id: string;
  type: PaymentMethodType;
  card?: CardDetails;
  isDefault: boolean;
  billingDetails: BillingDetails;
  createdAt: string;
}

export interface CardDetails {
  brand: CardBrand;
  last4: string;
  expMonth: number;
  expYear: number;
  country?: string;
}

export interface BillingDetails {
  name: string;
  email: string;
  phone?: string;
  address: BillingAddress;
}

export interface BillingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Invoice {
  id: string;
  subscriptionId: string;
  number: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  paidAt?: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  pdfUrl?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  amount: number;
  currency: string;
  quantity: number;
  periodStart: string;
  periodEnd: string;
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethodType;
  paymentMethod?: PaymentMethodType; // Alias for method
  description?: string;
  metadata?: Record<string, unknown>;
  paidAt?: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  currency?: string;
  duration: CouponDuration;
  durationInMonths?: number;
  maxRedemptions?: number;
  redemptionCount: number;
  validFrom: string;
  validUntil?: string;
  isActive: boolean;
  createdAt: string;
}

// ============ DTOs - Channel Subscription ============

/**
 * DTO para suscribirse a canal
 */
export interface SubscribeToChannelDto {
  channelId: string;
  tier?: ChannelSubscriptionTier;
  notificationsEnabled?: boolean;
}

/**
 * DTO para suscripción masiva
 */
export interface BulkSubscribeDto {
  channelIds: string[];
  notificationsEnabled?: boolean;
}

/**
 * DTO para consultar suscripciones a canales
 */
export interface QueryChannelSubscriptionsDto {
  [key: string]: unknown;
  page?: number;
  limit?: number;
  userId?: string;
  channelId?: string;
  tier?: ChannelSubscriptionTier;
  notificationsEnabled?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para actualizar notificaciones del canal
 */
export interface UpdateChannelNotificationsDto {
  notificationsEnabled: boolean;
}

/**
 * DTO para mejorar tier de suscripción
 */
export interface UpgradeChannelSubscriptionDto {
  tier: ChannelSubscriptionTier;
  paymentId?: string;
}

// ============ DTOs - Notification Preferences ============

/**
 * DTO para configurar preferencias de notificación
 */
export interface SetNotificationPreferencesDto {
  channelId: string;
  preference: NotificationPreference;
  preferences?: {
    newVideos?: boolean;
    liveStreams?: boolean;
    communityPosts?: boolean;
  };
  contentTypes?: ContentType[];
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

/**
 * DTO para actualizar preferencias globales
 */
export interface UpdateGlobalNotificationPreferencesDto {
  globalEnabled?: boolean;
  emailEnabled?: boolean;
  pushEnabled?: boolean;
  newVideoNotifications?: boolean;
  liveStreamNotifications?: boolean;
  communityNotifications?: boolean;
  weeklyDigest?: boolean;
  quietHoursEnabled?: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
  // Additional properties for compatibility
  emailNewContent?: boolean;
  emailPromotions?: boolean;
  emailNewsletter?: boolean;
  pushNewContent?: boolean;
  pushRecommendations?: boolean;
  pushActivity?: boolean;
  smsAlerts?: boolean;
}

// ============ DTOs - Subscription Plan ============

/**
 * DTO para crear plan de suscripción
 */
export interface CreateSubscriptionPlanDto {
  name: string;
  slug: string;
  description?: string;
  tier: PlanTier;
  priceMonthly?: number;
  priceYearly?: number;
  priceLifetime?: number;
  currency?: string;
  features?: string[];
  maxVideosPerMonth?: number;
  maxStorageGb?: number;
  maxVideoQuality?: string;
  adFree?: boolean;
  offlineViewing?: boolean;
  simultaneousStreams?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  sortOrder?: number;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
  stripeProductId?: string;
}

/**
 * DTO para actualizar plan
 */
export interface UpdateSubscriptionPlanDto {
  name?: string;
  description?: string;
  tier?: PlanTier;
  priceMonthly?: number;
  priceYearly?: number;
  priceLifetime?: number;
  currency?: string;
  features?: string[];
  maxVideosPerMonth?: number;
  maxStorageGb?: number;
  maxVideoQuality?: string;
  adFree?: boolean;
  offlineViewing?: boolean;
  simultaneousStreams?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  sortOrder?: number;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
  stripeProductId?: string;
}

/**
 * DTO para consultar planes
 */
export interface QuerySubscriptionPlansDto {
  activeOnly?: boolean;
  isActive?: boolean;
  tier?: PlanTier;
  featuredOnly?: boolean;
}

// ============ DTOs - User Subscription ============

/**
 * DTO para crear suscripción de usuario
 */
export interface CreateUserSubscriptionDto {
  planId: string;
  billingCycle?: BillingCycle;
  stripeSubscriptionId?: string;
  stripeCustomerId?: string;
  startTrial?: boolean;
  trialDays?: number;
  paymentMethodId?: string;
  couponCode?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para cancelar suscripción
 */
export interface CancelSubscriptionDto {
  reason?: string;
  cancelAtPeriodEnd?: boolean;
  feedback?: string;
}

/**
 * DTO para pausar suscripción
 */
export interface PauseSubscriptionDto {
  pauseDays?: number;
  reason?: string;
}

/**
 * DTO para reanudar suscripción
 */
export interface ResumeSubscriptionDto {
  paymentId?: string;
  keepCurrentPeriod?: boolean;
}

/**
 * DTO para cambiar plan
 */
export interface ChangeSubscriptionPlanDto {
  newPlanId: string;
  applyImmediately?: boolean;
  prorate?: boolean;
}

/**
 * DTO para extender suscripción
 */
export interface ExtendSubscriptionDto {
  days: number;
  reason?: string;
  isFree?: boolean;
}

// ============ DTOs - Trial Management ============

/**
 * DTO para extender trial
 */
export interface ExtendTrialDto {
  additionalDays: number;
  reason?: string;
}

/**
 * DTO para convertir trial
 */
export interface ConvertTrialDto {
  paymentMethodId?: string;
  billingCycle?: BillingCycle;
}

// ============ DTOs - Bulk Operations ============

/**
 * DTO para cancelar suscripciones masivamente
 */
export interface BulkCancelSubscriptionsDto {
  subscriptionIds: string[];
  reason?: string;
  cancelAtPeriodEnd?: boolean;
}

/**
 * DTO para extender suscripciones masivamente
 */
export interface BulkExtendSubscriptionsDto {
  subscriptionIds: string[];
  days: number;
  reason?: string;
}

// ============ RESPONSES ============

/**
 * Respuesta de suscripción a canal
 */
export interface IChannelSubscriptionResponse {
  id: string;
  userId: string;
  channelId: string;
  tier: ChannelSubscriptionTier;
  notificationsEnabled: boolean;
  subscribedAt: string;
}

/**
 * Respuesta de verificación de suscripción
 */
export interface ISubscriptionCheckResponse {
  isSubscribed: boolean;
}

/**
 * Respuesta de suscripción masiva
 */
export interface IBulkSubscribeResponse {
  subscribed: number;
  alreadySubscribed: number;
  failed: number;
  results: Array<{
    channelId: string;
    status: 'subscribed' | 'already_subscribed' | 'failed';
    error?: string;
  }>;
}

/**
 * Respuesta de cambio de plan
 */
export interface IChangePlanResponse {
  id: string;
  previousPlan: {
    id: string;
    name: string;
  };
  newPlan: {
    id: string;
    name: string;
  };
  effectiveDate: string;
  proratedAmount?: number;
  status: SubscriptionStatus;
}

/**
 * Respuesta paginada de suscripciones a canales
 */
export interface IPaginatedChannelSubscriptions {
  data: IChannelSubscriptionWithRelations[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta paginada de suscriptores
 */
export interface IPaginatedSubscribers {
  data: Array<{
    id: string;
    user: {
      id: string;
      username: string;
      avatarUrl?: string;
    };
    tier: ChannelSubscriptionTier;
    subscribedAt: string;
  }>;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Estadísticas de suscripciones (Admin)
 */
export interface ISubscriptionStatsOverview {
  totalSubscriptions: number;
  activeSubscriptions: number;
  trialingSubscriptions: number;
  pausedSubscriptions: number;
  canceledSubscriptions: number;
  byPlan: Record<string, number>;
  byBillingCycle: Record<string, number>;
  mrr: number;
  arr: number;
  averageRevenuePerUser: number;
  churnRate: number;
  trialConversionRate: number;
}

/**
 * Trials por vencer
 */
export interface ITrialEndingSoon {
  data: Array<{
    id: string;
    user: {
      id: string;
      email: string;
      username: string;
    };
    plan: {
      id: string;
      name: string;
    };
    trialEnd: string;
    daysRemaining: number;
  }>;
  total: number;
}

// ============ LEGACY TYPES (for backwards compatibility) ============

export type SubscriptionPlan = ISubscriptionPlan;

export type UserSubscription = IUserSubscriptionWithRelations;

export type CreateSubscriptionDTO = CreateUserSubscriptionDto;

export interface UpdateSubscriptionDTO {
  planId?: string;
  cancelAtPeriodEnd?: boolean;
}

export interface CreatePaymentMethodDTO {
  type: PaymentMethodType;
  token: string;
  billingDetails: BillingDetails;
  setAsDefault?: boolean;
}

export interface ApplyCouponDTO {
  code: string;
}

export interface BillingHistory {
  invoices: Invoice[];
  payments: Payment[];
  upcomingInvoice?: Invoice;
}

export interface UsageMetrics {
  userId: string;
  period: string;
  profilesUsed: number;
  simultaneousStreams: number;
  downloadsUsed: number;
  storageUsed: number;
  bandwidthUsed: number;
}

export interface SubscriptionAnalytics {
  totalRevenue: number;
  monthlyRecurringRevenue: number;
  activeSubscriptions: number;
  churnRate: number;
  lifetimeValue: number;
  conversionRate: number;
  trialConversionRate: number;
  planDistribution: PlanDistribution[];
}

export interface PlanDistribution {
  planId: string;
  planName: string;
  count: number;
  percentage: number;
  revenue: number;
}
