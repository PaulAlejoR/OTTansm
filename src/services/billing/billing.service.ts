/**
 * Servicio de Billing con caché
 * Basado en docs/model/BILLING.md
 */

import { billingApi } from './billing.api';
import {
  // Types
  Invoice,
  BillingPayment,
  BillingPaymentMethod,
  BillingRefund,
  BillingTransaction,
  // DTOs - Invoices
  CreateInvoiceDto,
  UpdateInvoiceDto,
  QueryInvoicesDto,
  MarkInvoicePaidDto,
  CancelInvoiceDto,
  // DTOs - Payments
  CreateBillingPaymentDto,
  QueryBillingPaymentsDto,
  CompleteBillingPaymentDto,
  FailBillingPaymentDto,
  RefundBillingPaymentDto,
  // DTOs - Payment Methods
  CreateBillingPaymentMethodDto,
  UpdateBillingPaymentMethodDto,
  // DTOs - Refunds
  CreateBillingRefundDto,
  QueryBillingRefundsDto,
  ProcessBillingRefundDto,
  // DTOs - Transactions
  QueryBillingTransactionsDto,
  // DTOs - Reports
  BillingReportQueryDto,
  UpdateBillingSettingsDto,
  // Responses
  PaginatedInvoicesResponse,
  PaginatedBillingPaymentsResponse,
  PaginatedBillingPaymentMethodsResponse,
  PaginatedBillingRefundsResponse,
  PaginatedBillingTransactionsResponse,
  UserBillingSummary,
  BillingStats,
  OverdueCheckResult,
  ExpiringMethodsCheckResult,
} from '@/types/billing.types';

// =============================================================================
// Cache Configuration
// =============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class BillingCache {
  private cache = new Map<string, CacheEntry<unknown>>();
  private defaultTTL = 5 * 60 * 1000; // 5 minutos

  set<T>(key: string, data: T, ttl: number = this.defaultTTL): void {
    const now = Date.now();
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + ttl,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data as T;
  }

  invalidate(pattern?: string): void {
    if (!pattern) {
      this.cache.clear();
      return;
    }

    const keys = Array.from(this.cache.keys());
    keys.forEach(key => {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    });
  }

  invalidateAll(): void {
    this.cache.clear();
  }
}

const billingCache = new BillingCache();

// =============================================================================
// Cache Key Generators
// =============================================================================

const cacheKeys = {
  myInvoices: (params?: QueryInvoicesDto) => `my-invoices:${JSON.stringify(params || {})}`,
  invoice: (id: string) => `invoice:${id}`,
  invoiceByNumber: (number: string) => `invoice-number:${number}`,
  myPayments: (params?: QueryBillingPaymentsDto) => `my-payments:${JSON.stringify(params || {})}`,
  payment: (id: string) => `payment:${id}`,
  myPaymentMethods: () => 'my-payment-methods',
  paymentMethod: (id: string) => `payment-method:${id}`,
  billingSummary: () => 'billing-summary',
  // Admin
  allInvoices: (params?: QueryInvoicesDto) => `admin-invoices:${JSON.stringify(params || {})}`,
  allPayments: (params?: QueryBillingPaymentsDto) => `admin-payments:${JSON.stringify(params || {})}`,
  allRefunds: (params?: QueryBillingRefundsDto) => `admin-refunds:${JSON.stringify(params || {})}`,
  allTransactions: (params?: QueryBillingTransactionsDto) => `admin-transactions:${JSON.stringify(params || {})}`,
  refund: (id: string) => `refund:${id}`,
  transaction: (id: string) => `transaction:${id}`,
  billingStats: (params: BillingReportQueryDto) => `billing-stats:${JSON.stringify(params)}`,
  userBillingSummary: (userId: string) => `user-billing-summary:${userId}`,
};

// =============================================================================
// Billing Service
// =============================================================================

export const billingService = {
  // ===========================================================================
  // USUARIO - Facturas
  // ===========================================================================

  /**
   * Obtener mis facturas
   */
  async getMyInvoices(params?: QueryInvoicesDto): Promise<PaginatedInvoicesResponse> {
    const cacheKey = cacheKeys.myInvoices(params);
    const cached = billingCache.get<PaginatedInvoicesResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getMyInvoices(params);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Obtener factura por ID
   */
  async getInvoiceById(id: string): Promise<Invoice> {
    const cacheKey = cacheKeys.invoice(id);
    const cached = billingCache.get<Invoice>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getInvoiceById(id);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Obtener factura por número
   */
  async getInvoiceByNumber(invoiceNumber: string): Promise<Invoice> {
    const cacheKey = cacheKeys.invoiceByNumber(invoiceNumber);
    const cached = billingCache.get<Invoice>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getInvoiceByNumber(invoiceNumber);
    billingCache.set(cacheKey, data);
    return data;
  },

  // ===========================================================================
  // USUARIO - Pagos
  // ===========================================================================

  /**
   * Obtener mis pagos
   */
  async getMyPayments(params?: QueryBillingPaymentsDto): Promise<PaginatedBillingPaymentsResponse> {
    const cacheKey = cacheKeys.myPayments(params);
    const cached = billingCache.get<PaginatedBillingPaymentsResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getMyPayments(params);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Obtener pago por ID
   */
  async getPaymentById(id: string): Promise<BillingPayment> {
    const cacheKey = cacheKeys.payment(id);
    const cached = billingCache.get<BillingPayment>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getPaymentById(id);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Solicitar reembolso
   */
  async requestRefund(paymentId: string, data: RefundBillingPaymentDto): Promise<BillingRefund> {
    const result = await billingApi.requestRefund(paymentId, data);
    // Invalidar caché relacionada
    billingCache.invalidate('my-payments');
    billingCache.invalidate('billing-summary');
    billingCache.invalidate(`payment:${paymentId}`);
    return result;
  },

  // ===========================================================================
  // USUARIO - Métodos de Pago
  // ===========================================================================

  /**
   * Obtener mis métodos de pago
   */
  async getMyPaymentMethods(): Promise<PaginatedBillingPaymentMethodsResponse> {
    const cacheKey = cacheKeys.myPaymentMethods();
    const cached = billingCache.get<PaginatedBillingPaymentMethodsResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getMyPaymentMethods();
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Agregar método de pago
   */
  async addPaymentMethod(data: Omit<CreateBillingPaymentMethodDto, 'userId'>): Promise<BillingPaymentMethod> {
    const result = await billingApi.addPaymentMethod(data);
    billingCache.invalidate('my-payment-methods');
    billingCache.invalidate('billing-summary');
    return result;
  },

  /**
   * Obtener método de pago por ID
   */
  async getPaymentMethodById(id: string): Promise<BillingPaymentMethod> {
    const cacheKey = cacheKeys.paymentMethod(id);
    const cached = billingCache.get<BillingPaymentMethod>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getPaymentMethodById(id);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Actualizar método de pago
   */
  async updatePaymentMethod(id: string, data: UpdateBillingPaymentMethodDto): Promise<BillingPaymentMethod> {
    const result = await billingApi.updatePaymentMethod(id, data);
    billingCache.invalidate('my-payment-methods');
    billingCache.invalidate(`payment-method:${id}`);
    return result;
  },

  /**
   * Establecer método de pago como predeterminado
   */
  async setDefaultPaymentMethod(id: string): Promise<BillingPaymentMethod> {
    const result = await billingApi.setDefaultPaymentMethod(id);
    billingCache.invalidate('my-payment-methods');
    billingCache.invalidate('billing-summary');
    return result;
  },

  /**
   * Eliminar método de pago
   */
  async deletePaymentMethod(id: string): Promise<void> {
    await billingApi.deletePaymentMethod(id);
    billingCache.invalidate('my-payment-methods');
    billingCache.invalidate(`payment-method:${id}`);
    billingCache.invalidate('billing-summary');
  },

  // ===========================================================================
  // USUARIO - Resumen
  // ===========================================================================

  /**
   * Obtener resumen de facturación
   */
  async getBillingSummary(): Promise<UserBillingSummary> {
    const cacheKey = cacheKeys.billingSummary();
    const cached = billingCache.get<UserBillingSummary>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getBillingSummary();
    billingCache.set(cacheKey, data, 2 * 60 * 1000); // 2 minutos
    return data;
  },

  /**
   * Actualizar configuración de billing
   */
  async updateBillingSettings(data: UpdateBillingSettingsDto): Promise<void> {
    await billingApi.updateBillingSettings(data);
    billingCache.invalidate('billing-summary');
  },

  // ===========================================================================
  // ADMIN - Facturas
  // ===========================================================================

  /**
   * Listar todas las facturas (Admin)
   */
  async getAllInvoices(params?: QueryInvoicesDto): Promise<PaginatedInvoicesResponse> {
    const cacheKey = cacheKeys.allInvoices(params);
    const cached = billingCache.get<PaginatedInvoicesResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getAllInvoices(params);
    billingCache.set(cacheKey, data, 60 * 1000); // 1 minuto para admin
    return data;
  },

  /**
   * Crear factura (Admin)
   */
  async createInvoice(data: CreateInvoiceDto): Promise<Invoice> {
    const result = await billingApi.createInvoice(data);
    billingCache.invalidate('admin-invoices');
    billingCache.invalidate('billing-stats');
    return result;
  },

  /**
   * Obtener factura por ID (Admin)
   */
  async getInvoiceByIdAdmin(id: string): Promise<Invoice> {
    return billingApi.getInvoiceByIdAdmin(id);
  },

  /**
   * Actualizar factura (Admin)
   */
  async updateInvoice(id: string, data: UpdateInvoiceDto): Promise<Invoice> {
    const result = await billingApi.updateInvoice(id, data);
    billingCache.invalidate('admin-invoices');
    billingCache.invalidate(`invoice:${id}`);
    return result;
  },

  /**
   * Marcar factura como pagada (Admin)
   */
  async markInvoicePaid(id: string, data: MarkInvoicePaidDto): Promise<Invoice> {
    const result = await billingApi.markInvoicePaid(id, data);
    billingCache.invalidate('admin-invoices');
    billingCache.invalidate(`invoice:${id}`);
    billingCache.invalidate('billing-stats');
    return result;
  },

  /**
   * Cancelar factura (Admin)
   */
  async cancelInvoice(id: string, data?: CancelInvoiceDto): Promise<Invoice> {
    const result = await billingApi.cancelInvoice(id, data);
    billingCache.invalidate('admin-invoices');
    billingCache.invalidate(`invoice:${id}`);
    billingCache.invalidate('billing-stats');
    return result;
  },

  // ===========================================================================
  // ADMIN - Pagos
  // ===========================================================================

  /**
   * Listar todos los pagos (Admin)
   */
  async getAllPayments(params?: QueryBillingPaymentsDto): Promise<PaginatedBillingPaymentsResponse> {
    const cacheKey = cacheKeys.allPayments(params);
    const cached = billingCache.get<PaginatedBillingPaymentsResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getAllPayments(params);
    billingCache.set(cacheKey, data, 60 * 1000);
    return data;
  },

  /**
   * Crear pago (Admin)
   */
  async createPayment(data: CreateBillingPaymentDto): Promise<BillingPayment> {
    const result = await billingApi.createPayment(data);
    billingCache.invalidate('admin-payments');
    billingCache.invalidate('billing-stats');
    return result;
  },

  /**
   * Obtener pago por ID (Admin)
   */
  async getPaymentByIdAdmin(id: string): Promise<BillingPayment> {
    return billingApi.getPaymentByIdAdmin(id);
  },

  /**
   * Completar pago (Admin)
   */
  async completePayment(id: string, data: CompleteBillingPaymentDto): Promise<BillingPayment> {
    const result = await billingApi.completePayment(id, data);
    billingCache.invalidate('admin-payments');
    billingCache.invalidate(`payment:${id}`);
    billingCache.invalidate('billing-stats');
    return result;
  },

  /**
   * Marcar pago como fallido (Admin)
   */
  async failPayment(id: string, data: FailBillingPaymentDto): Promise<BillingPayment> {
    const result = await billingApi.failPayment(id, data);
    billingCache.invalidate('admin-payments');
    billingCache.invalidate(`payment:${id}`);
    return result;
  },

  /**
   * Crear reembolso de pago (Admin)
   */
  async createRefund(paymentId: string, data: CreateBillingRefundDto): Promise<BillingRefund> {
    const result = await billingApi.createRefund(paymentId, data);
    billingCache.invalidate('admin-payments');
    billingCache.invalidate('admin-refunds');
    billingCache.invalidate(`payment:${paymentId}`);
    billingCache.invalidate('billing-stats');
    return result;
  },

  // ===========================================================================
  // ADMIN - Reembolsos
  // ===========================================================================

  /**
   * Listar todos los reembolsos (Admin)
   */
  async getAllRefunds(params?: QueryBillingRefundsDto): Promise<PaginatedBillingRefundsResponse> {
    const cacheKey = cacheKeys.allRefunds(params);
    const cached = billingCache.get<PaginatedBillingRefundsResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getAllRefunds(params);
    billingCache.set(cacheKey, data, 60 * 1000);
    return data;
  },

  /**
   * Obtener reembolso por ID (Admin)
   */
  async getRefundById(id: string): Promise<BillingRefund> {
    const cacheKey = cacheKeys.refund(id);
    const cached = billingCache.get<BillingRefund>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getRefundById(id);
    billingCache.set(cacheKey, data);
    return data;
  },

  /**
   * Procesar reembolso (Admin)
   */
  async processRefund(id: string, data?: ProcessBillingRefundDto): Promise<BillingRefund> {
    const result = await billingApi.processRefund(id, data);
    billingCache.invalidate('admin-refunds');
    billingCache.invalidate(`refund:${id}`);
    billingCache.invalidate('billing-stats');
    return result;
  },

  // ===========================================================================
  // ADMIN - Transacciones
  // ===========================================================================

  /**
   * Listar todas las transacciones (Admin)
   */
  async getAllTransactions(params?: QueryBillingTransactionsDto): Promise<PaginatedBillingTransactionsResponse> {
    const cacheKey = cacheKeys.allTransactions(params);
    const cached = billingCache.get<PaginatedBillingTransactionsResponse>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getAllTransactions(params);
    billingCache.set(cacheKey, data, 60 * 1000);
    return data;
  },

  /**
   * Obtener transacción por ID (Admin)
   */
  async getTransactionById(id: string): Promise<BillingTransaction> {
    const cacheKey = cacheKeys.transaction(id);
    const cached = billingCache.get<BillingTransaction>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getTransactionById(id);
    billingCache.set(cacheKey, data);
    return data;
  },

  // ===========================================================================
  // ADMIN - Estadísticas y Reportes
  // ===========================================================================

  /**
   * Obtener estadísticas de billing (Admin)
   */
  async getBillingStats(params: BillingReportQueryDto): Promise<BillingStats> {
    const cacheKey = cacheKeys.billingStats(params);
    const cached = billingCache.get<BillingStats>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getBillingStats(params);
    billingCache.set(cacheKey, data, 5 * 60 * 1000); // 5 minutos
    return data;
  },

  /**
   * Obtener resumen de billing de un usuario (Admin)
   */
  async getUserBillingSummary(userId: string): Promise<UserBillingSummary> {
    const cacheKey = cacheKeys.userBillingSummary(userId);
    const cached = billingCache.get<UserBillingSummary>(cacheKey);
    if (cached) return cached;

    const data = await billingApi.getUserBillingSummary(userId);
    billingCache.set(cacheKey, data, 2 * 60 * 1000);
    return data;
  },

  // ===========================================================================
  // ADMIN - Mantenimiento
  // ===========================================================================

  /**
   * Verificar facturas vencidas (Admin)
   */
  async checkOverdueInvoices(): Promise<OverdueCheckResult> {
    const result = await billingApi.checkOverdueInvoices();
    billingCache.invalidate('admin-invoices');
    billingCache.invalidate('billing-stats');
    return result;
  },

  /**
   * Verificar métodos de pago por vencer (Admin)
   */
  async checkExpiringPaymentMethods(): Promise<ExpiringMethodsCheckResult> {
    return billingApi.checkExpiringPaymentMethods();
  },

  // ===========================================================================
  // Utilidades de Caché
  // ===========================================================================

  /**
   * Invalidar toda la caché de billing
   */
  invalidateAll(): void {
    billingCache.invalidateAll();
  },

  /**
   * Invalidar caché por patrón
   */
  invalidateByPattern(pattern: string): void {
    billingCache.invalidate(pattern);
  },
};

export default billingService;
