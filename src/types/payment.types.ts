/**
 * Payment Types - Tipos del módulo de pagos
 * Basado en la documentación PAYMENT.md
 */

// =============================================================================
// ENUMS
// =============================================================================

/**
 * Estado del pago
 */
export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
  REQUIRES_ACTION = 'requires_action',
  REQUIRES_CAPTURE = 'requires_capture',
}

/**
 * Tipo de método de pago
 */
export enum PaymentMethodType {
  CARD = 'card',
  PAYPAL = 'paypal',
  BANK_ACCOUNT = 'bank_account',
  WALLET = 'wallet',
  CRYPTO = 'crypto',
}

/**
 * Tipo de pago
 */
export enum PaymentType {
  SUBSCRIPTION = 'subscription',
  PURCHASE = 'purchase',
  RENTAL = 'rental',
  TIP = 'tip',
  DONATION = 'donation',
  REFUND = 'refund',
}

/**
 * Tipo de transacción
 */
export enum TransactionType {
  CHARGE = 'charge',
  REFUND = 'refund',
  DISPUTE = 'dispute',
  TRANSFER = 'transfer',
  PAYOUT = 'payout',
  ADJUSTMENT = 'adjustment',
}

/**
 * Estado de transacción
 */
export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REVERSED = 'reversed',
}

/**
 * Estado de reembolso
 */
export enum RefundStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  CANCELED = 'canceled',
}

/**
 * Razón de reembolso
 */
export enum RefundReason {
  DUPLICATE = 'duplicate',
  FRAUDULENT = 'fraudulent',
  REQUESTED_BY_CUSTOMER = 'requested_by_customer',
  SERVICE_NOT_PROVIDED = 'service_not_provided',
  OTHER = 'other',
}

/**
 * Marca de tarjeta
 */
export enum CardBrand {
  VISA = 'visa',
  MASTERCARD = 'mastercard',
  AMEX = 'amex',
  DISCOVER = 'discover',
  DINERS = 'diners',
  JCB = 'jcb',
  UNIONPAY = 'unionpay',
  UNKNOWN = 'unknown',
}

/**
 * Moneda soportada
 */
export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  MXN = 'MXN',
  ARS = 'ARS',
  BRL = 'BRL',
  COP = 'COP',
  CLP = 'CLP',
}

// =============================================================================
// INTERFACES - Payment Entity
// =============================================================================

/**
 * Entidad de pago
 */
export interface Payment {
  id: string;
  userId: string;
  subscriptionId?: string | null;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  paymentMethod: PaymentMethodType;
  paymentType: PaymentType;
  stripePaymentId?: string | null;
  stripeClientSecret?: string | null;
  description?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Método de pago guardado
 */
export interface PaymentMethod {
  id: string;
  userId: string;
  type: PaymentMethodType;
  brand?: CardBrand | null;
  lastFour?: string | null;
  expMonth?: number | null;
  expYear?: number | null;
  holderName?: string | null;
  isDefault: boolean;
  isVerified: boolean;
  stripePaymentMethodId?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Transacción
 */
export interface Transaction {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  currency: Currency;
  type: TransactionType;
  status: TransactionStatus;
  description?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Reembolso
 */
export interface Refund {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  currency: Currency;
  reason: RefundReason;
  status: RefundStatus;
  notes?: string | null;
  stripeRefundId?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Sesión de checkout
 */
export interface CheckoutSession {
  sessionId: string;
  url: string;
  expiresAt: string;
}

// =============================================================================
// DTOs - Create/Update
// =============================================================================

/**
 * DTO para crear pago
 */
export interface CreatePaymentDto {
  userId: string;
  subscriptionId?: string;
  amount: number;
  currency?: Currency;
  paymentMethod: PaymentMethodType;
  paymentType: PaymentType;
  description?: string;
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para procesar pago
 */
export interface ProcessPaymentDto {
  paymentId: string;
  stripePaymentMethodId?: string;
  capture?: boolean;
  savePaymentMethod?: boolean;
}

/**
 * DTO para confirmar pago (3D Secure)
 */
export interface ConfirmPaymentDto {
  paymentId: string;
  stripePaymentIntentId?: string;
}

/**
 * DTO para capturar pago
 */
export interface CapturePaymentDto {
  paymentId: string;
  amount?: number;
}

/**
 * DTO para cancelar pago
 */
export interface CancelPaymentDto {
  paymentId?: string;
  reason: string;
  autoRefund?: boolean;
}

/**
 * DTO para reintentar pago
 */
export interface RetryPaymentDto {
  paymentId?: string;
  paymentMethodId?: string;
  stripePaymentMethodId?: string;
}

/**
 * DTO para actualizar pago
 */
export interface UpdatePaymentDto {
  status?: PaymentStatus;
  stripePaymentId?: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Payment Method
// =============================================================================

/**
 * DTO para crear método de pago
 */
export interface CreatePaymentMethodDto {
  userId: string;
  type: PaymentMethodType;
  brand?: CardBrand;
  lastFour?: string;
  expMonth?: number;
  expYear?: number;
  holderName?: string;
  isDefault?: boolean;
  stripePaymentMethodId?: string;
}

/**
 * DTO para agregar tarjeta
 */
export interface AddCardDto {
  userId: string;
  stripeToken: string;
  holderName?: string;
  isDefault?: boolean;
}

/**
 * DTO para actualizar método de pago
 */
export interface UpdatePaymentMethodDto {
  holderName?: string;
  isDefault?: boolean;
  isVerified?: boolean;
}

/**
 * DTO para establecer método predeterminado
 */
export interface SetDefaultPaymentMethodDto {
  paymentMethodId: string;
}

/**
 * DTO para verificar método de pago
 */
export interface VerifyPaymentMethodDto {
  paymentMethodId: string;
  verificationCode?: string;
  microDeposits?: number[];
}

// =============================================================================
// DTOs - Transaction
// =============================================================================

/**
 * DTO para crear transacción
 */
export interface CreateTransactionDto {
  paymentId: string;
  userId: string;
  amount: number;
  currency?: Currency;
  type: TransactionType;
  status?: TransactionStatus;
  description?: string;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Refund
// =============================================================================

/**
 * DTO para crear reembolso
 */
export interface CreateRefundDto {
  paymentId: string;
  userId: string;
  amount?: number;
  reason?: RefundReason;
  notes?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para procesar reembolso
 */
export interface ProcessRefundDto {
  refundId: string;
  notifyUser?: boolean;
}

// =============================================================================
// DTOs - Checkout
// =============================================================================

/**
 * Item del carrito
 */
export interface CheckoutItemDto {
  priceId: string;
  quantity: number;
}

/**
 * DTO para crear sesión de checkout
 */
export interface CreateCheckoutSessionDto {
  userId: string;
  items: CheckoutItemDto[];
  successUrl?: string;
  cancelUrl?: string;
  couponCode?: string;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Query
// =============================================================================

/**
 * DTO para consultar pagos
 */
export interface QueryPaymentsDto {
  page?: number;
  limit?: number;
  userId?: string;
  subscriptionId?: string;
  status?: PaymentStatus;
  paymentType?: PaymentType;
  paymentMethod?: PaymentMethodType;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para consultar métodos de pago
 */
export interface QueryPaymentMethodsDto {
  userId?: string;
  type?: PaymentMethodType;
  isDefault?: boolean;
  isVerified?: boolean;
}

/**
 * DTO para consultar transacciones
 */
export interface QueryTransactionsDto {
  page?: number;
  limit?: number;
  paymentId?: string;
  userId?: string;
  type?: TransactionType;
  status?: TransactionStatus;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para consultar reembolsos
 */
export interface QueryRefundsDto {
  page?: number;
  limit?: number;
  paymentId?: string;
  userId?: string;
  status?: RefundStatus;
  reason?: RefundReason;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// =============================================================================
// DTOs - Statistics
// =============================================================================

/**
 * DTO para consultar estadísticas
 */
export interface PaymentStatsQueryDto {
  startDate: string;
  endDate: string;
  userId?: string;
  groupBy?: 'day' | 'week' | 'month';
  currency?: Currency;
}

/**
 * Resumen de estadísticas
 */
export interface PaymentStatsSummary {
  totalRevenue: number;
  totalPayments: number;
  successfulPayments: number;
  failedPayments: number;
  refundedAmount: number;
  averagePayment: number;
}

/**
 * Desglose por período
 */
export interface PaymentStatsBreakdown {
  date: string;
  revenue: number;
  payments: number;
  refunds: number;
}

/**
 * Respuesta de estadísticas
 */
export interface PaymentStatsResponse {
  summary: PaymentStatsSummary;
  breakdown: PaymentStatsBreakdown[];
  byPaymentType: Record<PaymentType, number>;
  byPaymentMethod: Record<PaymentMethodType, number>;
}

/**
 * Resumen de pagos del usuario
 */
export interface UserPaymentSummary {
  totalSpent: number;
  totalPayments: number;
  activeSubscriptions: number;
  lastPaymentDate?: string;
  preferredPaymentMethod?: {
    id: string;
    type: PaymentMethodType;
    brand?: CardBrand;
    lastFour?: string;
  };
}

// =============================================================================
// DTOs - Bulk Operations
// =============================================================================

/**
 * DTO para cancelar pagos en lote
 */
export interface BulkCancelPaymentsDto {
  paymentIds: string[];
  reason: string;
  autoRefund?: boolean;
}

/**
 * DTO para procesar reembolsos en lote
 */
export interface BulkProcessRefundsDto {
  refundIds: string[];
  notifyUsers?: boolean;
}

/**
 * Resultado de operación en lote
 */
export interface BulkOperationResult {
  processed: number;
  successful: number;
  failed: number;
  results: Array<{
    id: string;
    status?: string;
    error?: string;
  }>;
}

// =============================================================================
// DTOs - Coupon
// =============================================================================

/**
 * DTO para aplicar cupón
 */
export interface ApplyCouponDto {
  couponCode: string;
  paymentId?: string;
  subscriptionId?: string;
}

/**
 * DTO para remover cupón
 */
export interface RemoveCouponDto {
  paymentId?: string;
  subscriptionId?: string;
}

// =============================================================================
// DTOs - Payout
// =============================================================================

/**
 * DTO para crear pago a creador
 */
export interface CreatePayoutDto {
  userId: string;
  amount: number;
  currency?: Currency;
  destinationPaymentMethodId?: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Billing Address
// =============================================================================

/**
 * Dirección de facturación
 */
export interface BillingAddressDto {
  name: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  phone?: string;
  email?: string;
}

// =============================================================================
// Response Types
// =============================================================================

/**
 * Respuesta paginada de pagos
 */
export interface PaginatedPaymentsResponse {
  data: Payment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta de métodos de pago
 */
export interface PaymentMethodsResponse {
  data: PaymentMethod[];
  total: number;
}

/**
 * Respuesta paginada de transacciones
 */
export interface PaginatedTransactionsResponse {
  data: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta paginada de reembolsos
 */
export interface PaginatedRefundsResponse {
  data: Refund[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta de mensaje
 */
export interface PaymentMessageResponse {
  message: string;
}
