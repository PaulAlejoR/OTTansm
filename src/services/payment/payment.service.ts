/**
 * Payment Service
 * Capa de servicio con caché para operaciones de pagos
 */

import { paymentApi } from './payment.api';
import { cache, CACHE_TTL } from '@/lib/cache';
import type {
  Payment,
  PaymentMethod,
  Transaction,
  Refund,
  CheckoutSession,
  CreatePaymentDto,
  ProcessPaymentDto,
  ConfirmPaymentDto,
  CapturePaymentDto,
  CancelPaymentDto,
  RetryPaymentDto,
  CreatePaymentMethodDto,
  AddCardDto,
  UpdatePaymentMethodDto,
  VerifyPaymentMethodDto,
  CreateRefundDto,
  ProcessRefundDto,
  CreateCheckoutSessionDto,
  QueryPaymentsDto,
  QueryPaymentMethodsDto,
  QueryTransactionsDto,
  QueryRefundsDto,
  PaymentStatsQueryDto,
  PaymentStatsResponse,
  UserPaymentSummary,
  BulkCancelPaymentsDto,
  BulkProcessRefundsDto,
  BulkOperationResult,
  ApplyCouponDto,
  PaginatedPaymentsResponse,
  PaymentMethodsResponse,
  PaginatedTransactionsResponse,
  PaginatedRefundsResponse,
  PaymentMessageResponse,
} from '@/types/payment.types';

// Cache TTL específicos para pagos
const PAYMENT_CACHE_TTL = {
  MY_PAYMENTS: 30 * 1000, // 30 segundos
  PAYMENT_METHODS: 2 * 60 * 1000, // 2 minutos
  TRANSACTIONS: 30 * 1000, // 30 segundos
  REFUNDS: 30 * 1000, // 30 segundos
  STATS: 5 * 60 * 1000, // 5 minutos
  SUMMARY: 1 * 60 * 1000, // 1 minuto
};

export const paymentService = {
  // ==========================================================================
  // PAYMENTS
  // ==========================================================================

  /**
   * Crear nuevo pago (invalida caché)
   */
  async createPayment(data: CreatePaymentDto): Promise<Payment> {
    const payment = await paymentApi.createPayment(data);
    this.invalidatePaymentCache();
    return payment;
  },

  /**
   * Procesar pago (invalida caché)
   */
  async processPayment(data: ProcessPaymentDto): Promise<Payment> {
    const payment = await paymentApi.processPayment(data);
    this.invalidatePaymentCache();
    return payment;
  },

  /**
   * Confirmar pago 3D Secure (invalida caché)
   */
  async confirmPayment(data: ConfirmPaymentDto): Promise<Payment> {
    const payment = await paymentApi.confirmPayment(data);
    this.invalidatePaymentCache();
    return payment;
  },

  /**
   * Capturar pago autorizado (invalida caché)
   */
  async capturePayment(data: CapturePaymentDto): Promise<Payment> {
    const payment = await paymentApi.capturePayment(data);
    this.invalidatePaymentCache();
    return payment;
  },

  /**
   * Obtener mis pagos (con caché)
   */
  async getMyPayments(query?: QueryPaymentsDto): Promise<PaginatedPaymentsResponse> {
    const cacheKey = `payment:my-payments:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedPaymentsResponse>(cacheKey);
    if (cached) return cached;

    const payments = await paymentApi.getMyPayments(query);
    cache.set(cacheKey, payments, PAYMENT_CACHE_TTL.MY_PAYMENTS);
    return payments;
  },

  /**
   * Obtener todos los pagos - Admin (con caché corto)
   */
  async getAllPayments(query?: QueryPaymentsDto): Promise<PaginatedPaymentsResponse> {
    const cacheKey = `payment:all-payments:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedPaymentsResponse>(cacheKey);
    if (cached) return cached;

    const payments = await paymentApi.getAllPayments(query);
    cache.set(cacheKey, payments, PAYMENT_CACHE_TTL.MY_PAYMENTS);
    return payments;
  },

  /**
   * Obtener pago por ID (con caché)
   */
  async getPaymentById(id: string): Promise<Payment> {
    const cacheKey = `payment:id:${id}`;
    const cached = cache.get<Payment>(cacheKey);
    if (cached) return cached;

    const payment = await paymentApi.getPaymentById(id);
    cache.set(cacheKey, payment, PAYMENT_CACHE_TTL.MY_PAYMENTS);
    return payment;
  },

  /**
   * Cancelar pago (invalida caché)
   */
  async cancelPayment(id: string, data: CancelPaymentDto): Promise<Payment> {
    const payment = await paymentApi.cancelPayment(id, data);
    this.invalidatePaymentCache();
    cache.delete(`payment:id:${id}`);
    return payment;
  },

  /**
   * Reintentar pago fallido (invalida caché)
   */
  async retryPayment(id: string, data?: RetryPaymentDto): Promise<Payment> {
    const payment = await paymentApi.retryPayment(id, data);
    this.invalidatePaymentCache();
    cache.delete(`payment:id:${id}`);
    return payment;
  },

  /**
   * Cancelar pagos en lote (invalida caché)
   */
  async bulkCancelPayments(data: BulkCancelPaymentsDto): Promise<BulkOperationResult> {
    const result = await paymentApi.bulkCancelPayments(data);
    this.invalidatePaymentCache();
    return result;
  },

  // ==========================================================================
  // PAYMENT METHODS
  // ==========================================================================

  /**
   * Agregar método de pago (invalida caché)
   */
  async addPaymentMethod(data: CreatePaymentMethodDto): Promise<PaymentMethod> {
    const method = await paymentApi.addPaymentMethod(data);
    this.invalidatePaymentMethodCache();
    return method;
  },

  /**
   * Agregar tarjeta (invalida caché)
   */
  async addCard(data: AddCardDto): Promise<PaymentMethod> {
    const method = await paymentApi.addCard(data);
    this.invalidatePaymentMethodCache();
    return method;
  },

  /**
   * Obtener mis métodos de pago (con caché)
   */
  async getMyPaymentMethods(query?: QueryPaymentMethodsDto): Promise<PaymentMethodsResponse> {
    const cacheKey = `payment:my-methods:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaymentMethodsResponse>(cacheKey);
    if (cached) return cached;

    const methods = await paymentApi.getMyPaymentMethods(query);
    cache.set(cacheKey, methods, PAYMENT_CACHE_TTL.PAYMENT_METHODS);
    return methods;
  },

  /**
   * Obtener método de pago por ID (con caché)
   */
  async getPaymentMethodById(id: string): Promise<PaymentMethod> {
    const cacheKey = `payment:method:${id}`;
    const cached = cache.get<PaymentMethod>(cacheKey);
    if (cached) return cached;

    const method = await paymentApi.getPaymentMethodById(id);
    cache.set(cacheKey, method, PAYMENT_CACHE_TTL.PAYMENT_METHODS);
    return method;
  },

  /**
   * Actualizar método de pago (invalida caché)
   */
  async updatePaymentMethod(id: string, data: UpdatePaymentMethodDto): Promise<PaymentMethod> {
    const method = await paymentApi.updatePaymentMethod(id, data);
    this.invalidatePaymentMethodCache();
    cache.delete(`payment:method:${id}`);
    return method;
  },

  /**
   * Establecer método como predeterminado (invalida caché)
   */
  async setDefaultPaymentMethod(id: string): Promise<PaymentMethod> {
    const method = await paymentApi.setDefaultPaymentMethod(id);
    this.invalidatePaymentMethodCache();
    return method;
  },

  /**
   * Verificar método de pago (invalida caché)
   */
  async verifyPaymentMethod(id: string, data: VerifyPaymentMethodDto): Promise<PaymentMethod> {
    const method = await paymentApi.verifyPaymentMethod(id, data);
    this.invalidatePaymentMethodCache();
    cache.delete(`payment:method:${id}`);
    return method;
  },

  /**
   * Eliminar método de pago (invalida caché)
   */
  async deletePaymentMethod(id: string): Promise<PaymentMessageResponse> {
    const result = await paymentApi.deletePaymentMethod(id);
    this.invalidatePaymentMethodCache();
    cache.delete(`payment:method:${id}`);
    return result;
  },

  // ==========================================================================
  // TRANSACTIONS
  // ==========================================================================

  /**
   * Obtener mis transacciones (con caché)
   */
  async getMyTransactions(query?: QueryTransactionsDto): Promise<PaginatedTransactionsResponse> {
    const cacheKey = `payment:my-transactions:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedTransactionsResponse>(cacheKey);
    if (cached) return cached;

    const transactions = await paymentApi.getMyTransactions(query);
    cache.set(cacheKey, transactions, PAYMENT_CACHE_TTL.TRANSACTIONS);
    return transactions;
  },

  /**
   * Obtener todas las transacciones - Admin (con caché corto)
   */
  async getAllTransactions(query?: QueryTransactionsDto): Promise<PaginatedTransactionsResponse> {
    const cacheKey = `payment:all-transactions:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedTransactionsResponse>(cacheKey);
    if (cached) return cached;

    const transactions = await paymentApi.getAllTransactions(query);
    cache.set(cacheKey, transactions, PAYMENT_CACHE_TTL.TRANSACTIONS);
    return transactions;
  },

  // ==========================================================================
  // REFUNDS
  // ==========================================================================

  /**
   * Crear solicitud de reembolso (invalida caché)
   */
  async createRefund(data: CreateRefundDto): Promise<Refund> {
    const refund = await paymentApi.createRefund(data);
    this.invalidateRefundCache();
    this.invalidatePaymentCache();
    return refund;
  },

  /**
   * Procesar reembolso - Admin (invalida caché)
   */
  async processRefund(id: string, data?: ProcessRefundDto): Promise<Refund> {
    const refund = await paymentApi.processRefund(id, data);
    this.invalidateRefundCache();
    this.invalidatePaymentCache();
    cache.delete(`payment:refund:${id}`);
    return refund;
  },

  /**
   * Obtener mis reembolsos (con caché)
   */
  async getMyRefunds(query?: QueryRefundsDto): Promise<PaginatedRefundsResponse> {
    const cacheKey = `payment:my-refunds:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedRefundsResponse>(cacheKey);
    if (cached) return cached;

    const refunds = await paymentApi.getMyRefunds(query);
    cache.set(cacheKey, refunds, PAYMENT_CACHE_TTL.REFUNDS);
    return refunds;
  },

  /**
   * Obtener todos los reembolsos - Admin (con caché corto)
   */
  async getAllRefunds(query?: QueryRefundsDto): Promise<PaginatedRefundsResponse> {
    const cacheKey = `payment:all-refunds:${JSON.stringify(query || {})}`;
    const cached = cache.get<PaginatedRefundsResponse>(cacheKey);
    if (cached) return cached;

    const refunds = await paymentApi.getAllRefunds(query);
    cache.set(cacheKey, refunds, PAYMENT_CACHE_TTL.REFUNDS);
    return refunds;
  },

  /**
   * Obtener reembolso por ID (con caché)
   */
  async getRefundById(id: string): Promise<Refund> {
    const cacheKey = `payment:refund:${id}`;
    const cached = cache.get<Refund>(cacheKey);
    if (cached) return cached;

    const refund = await paymentApi.getRefundById(id);
    cache.set(cacheKey, refund, PAYMENT_CACHE_TTL.REFUNDS);
    return refund;
  },

  /**
   * Procesar reembolsos en lote - Admin (invalida caché)
   */
  async bulkProcessRefunds(data: BulkProcessRefundsDto): Promise<BulkOperationResult> {
    const result = await paymentApi.bulkProcessRefunds(data);
    this.invalidateRefundCache();
    this.invalidatePaymentCache();
    return result;
  },

  // ==========================================================================
  // CHECKOUT
  // ==========================================================================

  /**
   * Crear sesión de checkout
   */
  async createCheckoutSession(data: CreateCheckoutSessionDto): Promise<CheckoutSession> {
    return paymentApi.createCheckoutSession(data);
  },

  // ==========================================================================
  // STATISTICS & SUMMARY
  // ==========================================================================

  /**
   * Obtener estadísticas de pagos - Admin (con caché)
   */
  async getPaymentStats(query: PaymentStatsQueryDto): Promise<PaymentStatsResponse> {
    const cacheKey = `payment:stats:${JSON.stringify(query)}`;
    const cached = cache.get<PaymentStatsResponse>(cacheKey);
    if (cached) return cached;

    const stats = await paymentApi.getPaymentStats(query);
    cache.set(cacheKey, stats, PAYMENT_CACHE_TTL.STATS);
    return stats;
  },

  /**
   * Obtener mi resumen de pagos (con caché)
   */
  async getMyPaymentSummary(): Promise<UserPaymentSummary> {
    const cacheKey = 'payment:my-summary';
    const cached = cache.get<UserPaymentSummary>(cacheKey);
    if (cached) return cached;

    const summary = await paymentApi.getMyPaymentSummary();
    cache.set(cacheKey, summary, PAYMENT_CACHE_TTL.SUMMARY);
    return summary;
  },

  /**
   * Obtener resumen de usuario - Admin (con caché)
   */
  async getUserPaymentSummary(userId: string): Promise<UserPaymentSummary> {
    const cacheKey = `payment:user-summary:${userId}`;
    const cached = cache.get<UserPaymentSummary>(cacheKey);
    if (cached) return cached;

    const summary = await paymentApi.getUserPaymentSummary(userId);
    cache.set(cacheKey, summary, PAYMENT_CACHE_TTL.SUMMARY);
    return summary;
  },

  // ==========================================================================
  // COUPONS
  // ==========================================================================

  /**
   * Aplicar cupón
   */
  async applyCoupon(data: ApplyCouponDto): Promise<PaymentMessageResponse> {
    return paymentApi.applyCoupon(data);
  },

  // ==========================================================================
  // CACHE INVALIDATION HELPERS
  // ==========================================================================

  /**
   * Invalidar caché de pagos
   */
  invalidatePaymentCache(): void {
    // Invalidar todas las claves que empiecen con 'payment:my-payments' o 'payment:all-payments'
    cache.clear(); // Por simplicidad, limpiamos todo el caché
    // En producción, se podría implementar invalidación selectiva
  },

  /**
   * Invalidar caché de métodos de pago
   */
  invalidatePaymentMethodCache(): void {
    cache.clear();
  },

  /**
   * Invalidar caché de reembolsos
   */
  invalidateRefundCache(): void {
    cache.clear();
  },

  /**
   * Invalidar todo el caché de pagos
   */
  invalidateAllCache(): void {
    cache.clear();
  },
};

export default paymentService;
