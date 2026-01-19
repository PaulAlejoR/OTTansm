/**
 * Tipos del módulo de Facturación (Billing)
 * Basado en docs/model/BILLING.md
 */

// =============================================================================
// Enums
// =============================================================================

/**
 * Tipo de factura
 */
export enum InvoiceType {
  SUBSCRIPTION = 'subscription',
  PPV = 'ppv',
  ONE_TIME = 'one_time',
  RECURRING = 'recurring',
  REFUND = 'refund',
}

/**
 * Estado de la factura
 */
export enum InvoiceStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  PAID = 'paid',
  PARTIAL = 'partial',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

/**
 * Estado del pago
 */
export enum BillingPaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

/**
 * Tipo de método de pago
 */
export enum BillingPaymentMethodType {
  CARD = 'card',
  PAYPAL = 'paypal',
  BANK_ACCOUNT = 'bank_account',
}

/**
 * Método de pago (enum para selección)
 */
export enum BillingPaymentMethodEnum {
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  PAYPAL = 'paypal',
  CRYPTO = 'crypto',
  WALLET = 'wallet',
}

/**
 * Tipo de pago
 */
export enum BillingPaymentType {
  SUBSCRIPTION = 'subscription',
  PURCHASE = 'purchase',
  RENTAL = 'rental',
  TIP = 'tip',
  REFUND = 'refund',
}

/**
 * Estado del reembolso
 */
export enum BillingRefundStatus {
  PENDING = 'pending',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  CANCELED = 'canceled',
}

/**
 * Tipo de transacción
 */
export enum BillingTransactionType {
  CHARGE = 'charge',
  REFUND = 'refund',
  DISPUTE = 'dispute',
}

/**
 * Moneda soportada
 */
export enum BillingCurrency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  MXN = 'MXN',
  ARS = 'ARS',
  COP = 'COP',
  CLP = 'CLP',
  PEN = 'PEN',
  BRL = 'BRL',
}

// =============================================================================
// Interfaces - Modelos de Datos
// =============================================================================

/**
 * Item de factura
 */
export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  amount?: number;
  productId?: string;
  productType?: string;
}

/**
 * Factura
 */
export interface Invoice {
  id: string;
  invoiceNumber: string;
  userId: string;
  subscriptionId?: string | null;
  type: InvoiceType;
  status: InvoiceStatus;
  currency: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  paidAmount: number;
  balanceDue: number;
  items: InvoiceItem[];
  taxRate: number;
  discountPercent: number;
  issueDate: string;
  dueDate: string;
  paidAt?: string | null;
  paymentMethod?: string | null;
  paymentId?: string | null;
  transactionId?: string | null;
  billingName?: string | null;
  billingEmail?: string | null;
  notes?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Pago de billing
 */
export interface BillingPayment {
  id: string;
  userId: string;
  subscriptionId?: string | null;
  amount: number;
  currency: string;
  status: BillingPaymentStatus;
  paymentMethod: BillingPaymentMethodEnum;
  paymentType: BillingPaymentType;
  description?: string | null;
  stripePaymentId?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Método de pago de billing
 */
export interface BillingPaymentMethod {
  id: string;
  userId: string;
  type: BillingPaymentMethodType;
  brand?: string | null;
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
 * Reembolso de billing
 */
export interface BillingRefund {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  currency: string;
  status: BillingRefundStatus;
  reason?: string | null;
  notes?: string | null;
  stripeRefundId?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Transacción de billing
 */
export interface BillingTransaction {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  currency: string;
  type: BillingTransactionType;
  status: string;
  description?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

// =============================================================================
// DTOs - Facturas
// =============================================================================

/**
 * DTO para item de factura
 */
export interface InvoiceItemDto {
  description: string;
  quantity: number;
  unitPrice: number;
  amount?: number;
  productId?: string;
  productType?: string;
}

/**
 * DTO para crear factura
 */
export interface CreateInvoiceDto {
  userId: string;
  subscriptionId?: string;
  type: InvoiceType;
  currency?: string;
  items: InvoiceItemDto[];
  taxRate?: number;
  discountPercent?: number;
  dueDate?: string;
  billingName?: string;
  billingEmail?: string;
  notes?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para actualizar factura
 */
export interface UpdateInvoiceDto {
  status?: InvoiceStatus;
  taxRate?: number;
  discountPercent?: number;
  dueDate?: string;
  billingName?: string;
  billingEmail?: string;
  notes?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para consultar facturas
 */
export interface QueryInvoicesDto {
  page?: number;
  limit?: number;
  userId?: string;
  subscriptionId?: string;
  status?: InvoiceStatus;
  type?: InvoiceType;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para marcar factura como pagada
 */
export interface MarkInvoicePaidDto {
  paymentId: string;
  transactionId?: string;
  paidAmount?: number;
  paidAt?: string;
  paymentMethod?: string;
}

/**
 * DTO para cancelar factura
 */
export interface CancelInvoiceDto {
  reason?: string;
}

// =============================================================================
// DTOs - Pagos
// =============================================================================

/**
 * DTO para crear pago
 */
export interface CreateBillingPaymentDto {
  userId: string;
  subscriptionId?: string;
  amount: number;
  currency?: string;
  paymentMethod: BillingPaymentMethodEnum;
  paymentType: BillingPaymentType;
  description?: string;
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para consultar pagos
 */
export interface QueryBillingPaymentsDto {
  page?: number;
  limit?: number;
  userId?: string;
  subscriptionId?: string;
  status?: BillingPaymentStatus;
  paymentType?: BillingPaymentType;
  paymentMethod?: BillingPaymentMethodEnum;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para completar pago
 */
export interface CompleteBillingPaymentDto {
  externalPaymentId: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para marcar pago como fallido
 */
export interface FailBillingPaymentDto {
  failureReason: string;
  errorCode?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para solicitar reembolso de pago
 */
export interface RefundBillingPaymentDto {
  amount: number;
  reason?: string;
  isPartial?: boolean;
}

// =============================================================================
// DTOs - Métodos de Pago
// =============================================================================

/**
 * DTO para crear método de pago
 */
export interface CreateBillingPaymentMethodDto {
  userId: string;
  type: BillingPaymentMethodType;
  brand?: string;
  lastFour?: string;
  expMonth?: number;
  expYear?: number;
  holderName?: string;
  isDefault?: boolean;
  stripePaymentMethodId?: string;
}

/**
 * DTO para actualizar método de pago
 */
export interface UpdateBillingPaymentMethodDto {
  holderName?: string;
  isDefault?: boolean;
}

/**
 * DTO para establecer método predeterminado
 */
export interface SetDefaultBillingPaymentMethodDto {
  paymentMethodId: string;
}

// =============================================================================
// DTOs - Reembolsos
// =============================================================================

/**
 * DTO para crear reembolso
 */
export interface CreateBillingRefundDto {
  paymentId: string;
  userId: string;
  amount: number;
  currency?: string;
  reason?: string;
  notes?: string;
}

/**
 * DTO para consultar reembolsos
 */
export interface QueryBillingRefundsDto {
  page?: number;
  limit?: number;
  userId?: string;
  paymentId?: string;
  status?: BillingRefundStatus;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para procesar reembolso
 */
export interface ProcessBillingRefundDto {
  externalRefundId?: string;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Transacciones
// =============================================================================

/**
 * DTO para crear transacción
 */
export interface CreateBillingTransactionDto {
  paymentId: string;
  userId: string;
  amount: number;
  currency?: string;
  type: BillingTransactionType;
  status: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para consultar transacciones
 */
export interface QueryBillingTransactionsDto {
  page?: number;
  limit?: number;
  userId?: string;
  paymentId?: string;
  type?: BillingTransactionType;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// =============================================================================
// DTOs - Reportes y Configuración
// =============================================================================

/**
 * DTO para reporte de billing
 */
export interface BillingReportQueryDto {
  userId?: string;
  startDate: string;
  endDate: string;
  groupBy?: 'day' | 'week' | 'month';
}

/**
 * DTO para actualizar configuración de billing
 */
export interface UpdateBillingSettingsDto {
  billingName?: string;
  billingEmail?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  taxId?: string;
  preferredCurrency?: string;
}

// =============================================================================
// Respuestas
// =============================================================================

/**
 * Respuesta paginada de facturas
 */
export interface PaginatedInvoicesResponse {
  data: Invoice[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta paginada de pagos
 */
export interface PaginatedBillingPaymentsResponse {
  data: BillingPayment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta paginada de métodos de pago
 */
export interface PaginatedBillingPaymentMethodsResponse {
  data: BillingPaymentMethod[];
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
export interface PaginatedBillingRefundsResponse {
  data: BillingRefund[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Respuesta paginada de transacciones
 */
export interface PaginatedBillingTransactionsResponse {
  data: BillingTransaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

/**
 * Resumen de facturación del usuario
 */
export interface UserBillingSummary {
  totalSpent: number;
  totalInvoices: number;
  pendingInvoices: number;
  overdueInvoices: number;
  lastPaymentDate?: string;
  preferredPaymentMethod?: {
    id: string;
    type: BillingPaymentMethodType;
    brand?: string;
    lastFour?: string;
  };
  nextDueDate?: string;
  nextDueAmount?: number;
}

/**
 * Estadísticas de billing (Admin)
 */
export interface BillingStats {
  summary: {
    totalRevenue: number;
    totalInvoices: number;
    paidInvoices: number;
    pendingInvoices: number;
    overdueInvoices: number;
    totalRefunds: number;
    refundedAmount: number;
    averageInvoiceValue: number;
  };
  breakdown: {
    date: string;
    revenue: number;
    invoices: number;
    refunds: number;
  }[];
  byType: {
    type: InvoiceType;
    count: number;
    amount: number;
  }[];
  byStatus: {
    status: InvoiceStatus;
    count: number;
    amount: number;
  }[];
}

/**
 * Resultado de verificación de facturas vencidas
 */
export interface OverdueCheckResult {
  checked: number;
  updated: number;
  overdueInvoices: string[];
}

/**
 * Resultado de verificación de métodos por vencer
 */
export interface ExpiringMethodsCheckResult {
  checked: number;
  expiring: number;
  notified: number;
  methods: {
    id: string;
    userId: string;
    expiresAt: string;
  }[];
}
