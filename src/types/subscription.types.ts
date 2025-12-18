// Subscription & Payment Types

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: BillingInterval;
  intervalCount: number;
  features: PlanFeature[];
  limits: PlanLimits;
  trialDays?: number;
  isPopular: boolean;
  isActive: boolean;
  stripePriceId?: string;
  createdAt: string;
  updatedAt: string;
}

export enum BillingInterval {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
}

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

export enum VideoQualityLimit {
  SD = 'sd',
  HD = 'hd',
  FULL_HD = 'full_hd',
  ULTRA_HD = 'ultra_hd',
}

export interface UserSubscription {
  id: string;
  userId: string;
  planId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string;
  trialStart?: string;
  trialEnd?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  TRIALING = 'trialing',
  PAST_DUE = 'past_due',
  CANCELED = 'canceled',
  UNPAID = 'unpaid',
  INCOMPLETE = 'incomplete',
  INCOMPLETE_EXPIRED = 'incomplete_expired',
  PAUSED = 'paused',
}

export interface PaymentMethod {
  id: string;
  type: PaymentMethodType;
  card?: CardDetails;
  isDefault: boolean;
  billingDetails: BillingDetails;
  createdAt: string;
}

export enum PaymentMethodType {
  CARD = 'card',
  PAYPAL = 'paypal',
  BANK_ACCOUNT = 'bank_account',
  WALLET = 'wallet',
}

export interface CardDetails {
  brand: CardBrand;
  last4: string;
  expMonth: number;
  expYear: number;
  country?: string;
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

export enum InvoiceStatus {
  DRAFT = 'draft',
  OPEN = 'open',
  PAID = 'paid',
  VOID = 'void',
  UNCOLLECTIBLE = 'uncollectible',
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
  description?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  CANCELED = 'canceled',
  REFUNDED = 'refunded',
}

export interface CreateSubscriptionDTO {
  planId: string;
  paymentMethodId: string;
  couponCode?: string;
}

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

export enum DiscountType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
}

export enum CouponDuration {
  ONCE = 'once',
  REPEATING = 'repeating',
  FOREVER = 'forever',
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
