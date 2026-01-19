/**
 * Payment API Service
 * Conecta con el backend de pagos según PAYMENT.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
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
  SetDefaultPaymentMethodDto,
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

// API Client configurado para el backend
const paymentApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

/**
 * Función para obtener el token del localStorage y configurarlo
 */
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    let token = localStorage.getItem('accessToken');
    console.log('🔑 [Payment ensureAuthToken] Direct accessToken:', token ? 'Found' : 'Not found');

    if (!token) {
      const authState = localStorage.getItem('auth-storage');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          token = parsed?.state?.accessToken;
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
    }

    if (token) {
      console.log('🔑 [Payment ensureAuthToken] Setting token:', token.substring(0, 20) + '...');
      paymentApiClient.setAuthToken(token);
    }
  }
}

// Configurar token al inicio
ensureAuthToken();

/**
 * Payment API Methods
 */
export const paymentApi = {
  // ==========================================================================
  // PAYMENTS - CRUD & Operations
  // ==========================================================================

  /**
   * Crear nuevo pago
   * POST /payments
   */
  async createPayment(data: CreatePaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>('/payments', data);
    return response as unknown as Payment;
  },

  /**
   * Procesar pago
   * POST /payments/process
   */
  async processPayment(data: ProcessPaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>('/payments/process', data);
    return response as unknown as Payment;
  },

  /**
   * Confirmar pago (3D Secure)
   * POST /payments/confirm
   */
  async confirmPayment(data: ConfirmPaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>('/payments/confirm', data);
    return response as unknown as Payment;
  },

  /**
   * Capturar pago autorizado (Admin)
   * POST /payments/capture
   */
  async capturePayment(data: CapturePaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>('/payments/capture', data);
    return response as unknown as Payment;
  },

  /**
   * Obtener mis pagos
   * GET /payments/me
   */
  async getMyPayments(query?: QueryPaymentsDto): Promise<PaginatedPaymentsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.status) params.append('status', query.status);
      if (query.paymentType) params.append('paymentType', query.paymentType);
      if (query.paymentMethod) params.append('paymentMethod', query.paymentMethod);
      if (query.startDate) params.append('startDate', query.startDate);
      if (query.endDate) params.append('endDate', query.endDate);
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedPaymentsResponse>(
      `/payments/me${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedPaymentsResponse;
  },

  /**
   * Obtener todos los pagos (Admin)
   * GET /payments
   */
  async getAllPayments(query?: QueryPaymentsDto): Promise<PaginatedPaymentsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.userId) params.append('userId', query.userId);
      if (query.subscriptionId) params.append('subscriptionId', query.subscriptionId);
      if (query.status) params.append('status', query.status);
      if (query.paymentType) params.append('paymentType', query.paymentType);
      if (query.paymentMethod) params.append('paymentMethod', query.paymentMethod);
      if (query.startDate) params.append('startDate', query.startDate);
      if (query.endDate) params.append('endDate', query.endDate);
      if (query.minAmount) params.append('minAmount', String(query.minAmount));
      if (query.maxAmount) params.append('maxAmount', String(query.maxAmount));
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedPaymentsResponse>(
      `/payments${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedPaymentsResponse;
  },

  /**
   * Obtener pago por ID
   * GET /payments/:id
   */
  async getPaymentById(id: string): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.get<Payment>(`/payments/${id}`);
    return response as unknown as Payment;
  },

  /**
   * Cancelar pago
   * POST /payments/:id/cancel
   */
  async cancelPayment(id: string, data: CancelPaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>(`/payments/${id}/cancel`, data);
    return response as unknown as Payment;
  },

  /**
   * Reintentar pago fallido
   * POST /payments/:id/retry
   */
  async retryPayment(id: string, data?: RetryPaymentDto): Promise<Payment> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Payment>(`/payments/${id}/retry`, data || {});
    return response as unknown as Payment;
  },

  /**
   * Cancelar pagos en lote (Admin)
   * POST /payments/bulk/cancel
   */
  async bulkCancelPayments(data: BulkCancelPaymentsDto): Promise<BulkOperationResult> {
    ensureAuthToken();
    const response = await paymentApiClient.post<BulkOperationResult>(
      '/payments/bulk/cancel',
      data
    );
    return response as unknown as BulkOperationResult;
  },

  // ==========================================================================
  // PAYMENT METHODS
  // ==========================================================================

  /**
   * Agregar método de pago
   * POST /payments/methods
   */
  async addPaymentMethod(data: CreatePaymentMethodDto): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.post<PaymentMethod>('/payments/methods', data);
    return response as unknown as PaymentMethod;
  },

  /**
   * Agregar tarjeta
   * POST /payments/methods/card
   */
  async addCard(data: AddCardDto): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.post<PaymentMethod>('/payments/methods/card', data);
    return response as unknown as PaymentMethod;
  },

  /**
   * Obtener mis métodos de pago
   * GET /payments/methods/me
   */
  async getMyPaymentMethods(query?: QueryPaymentMethodsDto): Promise<PaymentMethodsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.type) params.append('type', query.type);
      if (query.isDefault !== undefined) params.append('isDefault', String(query.isDefault));
      if (query.isVerified !== undefined) params.append('isVerified', String(query.isVerified));
    }

    const response = await paymentApiClient.get<PaymentMethodsResponse>(
      `/payments/methods/me${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaymentMethodsResponse;
  },

  /**
   * Obtener método de pago por ID
   * GET /payments/methods/:id
   */
  async getPaymentMethodById(id: string): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.get<PaymentMethod>(`/payments/methods/${id}`);
    return response as unknown as PaymentMethod;
  },

  /**
   * Actualizar método de pago
   * PATCH /payments/methods/:id
   */
  async updatePaymentMethod(id: string, data: UpdatePaymentMethodDto): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.patch<PaymentMethod>(`/payments/methods/${id}`, data);
    return response as unknown as PaymentMethod;
  },

  /**
   * Establecer método como predeterminado
   * POST /payments/methods/:id/default
   */
  async setDefaultPaymentMethod(id: string): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.post<PaymentMethod>(
      `/payments/methods/${id}/default`,
      {}
    );
    return response as unknown as PaymentMethod;
  },

  /**
   * Verificar método de pago
   * POST /payments/methods/:id/verify
   */
  async verifyPaymentMethod(id: string, data: VerifyPaymentMethodDto): Promise<PaymentMethod> {
    ensureAuthToken();
    const response = await paymentApiClient.post<PaymentMethod>(
      `/payments/methods/${id}/verify`,
      data
    );
    return response as unknown as PaymentMethod;
  },

  /**
   * Eliminar método de pago
   * DELETE /payments/methods/:id
   */
  async deletePaymentMethod(id: string): Promise<PaymentMessageResponse> {
    ensureAuthToken();
    const response = await paymentApiClient.delete<PaymentMessageResponse>(
      `/payments/methods/${id}`
    );
    return response as unknown as PaymentMessageResponse;
  },

  // ==========================================================================
  // TRANSACTIONS
  // ==========================================================================

  /**
   * Obtener mis transacciones
   * GET /payments/transactions/me
   */
  async getMyTransactions(query?: QueryTransactionsDto): Promise<PaginatedTransactionsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.type) params.append('type', query.type);
      if (query.status) params.append('status', query.status);
      if (query.startDate) params.append('startDate', query.startDate);
      if (query.endDate) params.append('endDate', query.endDate);
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedTransactionsResponse>(
      `/payments/transactions/me${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedTransactionsResponse;
  },

  /**
   * Obtener todas las transacciones (Admin)
   * GET /payments/transactions
   */
  async getAllTransactions(query?: QueryTransactionsDto): Promise<PaginatedTransactionsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.paymentId) params.append('paymentId', query.paymentId);
      if (query.userId) params.append('userId', query.userId);
      if (query.type) params.append('type', query.type);
      if (query.status) params.append('status', query.status);
      if (query.startDate) params.append('startDate', query.startDate);
      if (query.endDate) params.append('endDate', query.endDate);
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedTransactionsResponse>(
      `/payments/transactions${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedTransactionsResponse;
  },

  // ==========================================================================
  // REFUNDS
  // ==========================================================================

  /**
   * Crear solicitud de reembolso
   * POST /payments/refunds
   */
  async createRefund(data: CreateRefundDto): Promise<Refund> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Refund>('/payments/refunds', data);
    return response as unknown as Refund;
  },

  /**
   * Procesar reembolso (Admin)
   * POST /payments/refunds/:id/process
   */
  async processRefund(id: string, data?: ProcessRefundDto): Promise<Refund> {
    ensureAuthToken();
    const response = await paymentApiClient.post<Refund>(
      `/payments/refunds/${id}/process`,
      data || {}
    );
    return response as unknown as Refund;
  },

  /**
   * Obtener mis reembolsos
   * GET /payments/refunds/me
   */
  async getMyRefunds(query?: QueryRefundsDto): Promise<PaginatedRefundsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.status) params.append('status', query.status);
      if (query.reason) params.append('reason', query.reason);
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedRefundsResponse>(
      `/payments/refunds/me${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedRefundsResponse;
  },

  /**
   * Obtener todos los reembolsos (Admin)
   * GET /payments/refunds
   */
  async getAllRefunds(query?: QueryRefundsDto): Promise<PaginatedRefundsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    if (query) {
      if (query.page) params.append('page', String(query.page));
      if (query.limit) params.append('limit', String(query.limit));
      if (query.paymentId) params.append('paymentId', query.paymentId);
      if (query.userId) params.append('userId', query.userId);
      if (query.status) params.append('status', query.status);
      if (query.reason) params.append('reason', query.reason);
      if (query.sortBy) params.append('sortBy', query.sortBy);
      if (query.sortOrder) params.append('sortOrder', query.sortOrder);
    }

    const response = await paymentApiClient.get<PaginatedRefundsResponse>(
      `/payments/refunds${params.toString() ? `?${params.toString()}` : ''}`
    );
    return response as unknown as PaginatedRefundsResponse;
  },

  /**
   * Obtener reembolso por ID
   * GET /payments/refunds/:id
   */
  async getRefundById(id: string): Promise<Refund> {
    ensureAuthToken();
    const response = await paymentApiClient.get<Refund>(`/payments/refunds/${id}`);
    return response as unknown as Refund;
  },

  /**
   * Procesar reembolsos en lote (Admin)
   * POST /payments/refunds/bulk/process
   */
  async bulkProcessRefunds(data: BulkProcessRefundsDto): Promise<BulkOperationResult> {
    ensureAuthToken();
    const response = await paymentApiClient.post<BulkOperationResult>(
      '/payments/refunds/bulk/process',
      data
    );
    return response as unknown as BulkOperationResult;
  },

  // ==========================================================================
  // CHECKOUT
  // ==========================================================================

  /**
   * Crear sesión de checkout
   * POST /payments/checkout/sessions
   */
  async createCheckoutSession(data: CreateCheckoutSessionDto): Promise<CheckoutSession> {
    ensureAuthToken();
    const response = await paymentApiClient.post<CheckoutSession>(
      '/payments/checkout/sessions',
      data
    );
    return response as unknown as CheckoutSession;
  },

  // ==========================================================================
  // STATISTICS
  // ==========================================================================

  /**
   * Obtener estadísticas de pagos (Admin)
   * GET /payments/stats
   */
  async getPaymentStats(query: PaymentStatsQueryDto): Promise<PaymentStatsResponse> {
    ensureAuthToken();
    const params = new URLSearchParams();

    params.append('startDate', query.startDate);
    params.append('endDate', query.endDate);
    if (query.userId) params.append('userId', query.userId);
    if (query.groupBy) params.append('groupBy', query.groupBy);
    if (query.currency) params.append('currency', query.currency);

    const response = await paymentApiClient.get<PaymentStatsResponse>(
      `/payments/stats?${params.toString()}`
    );
    return response as unknown as PaymentStatsResponse;
  },

  /**
   * Obtener mi resumen de pagos
   * GET /payments/summary/me
   */
  async getMyPaymentSummary(): Promise<UserPaymentSummary> {
    ensureAuthToken();
    const response = await paymentApiClient.get<UserPaymentSummary>('/payments/summary/me');
    return response as unknown as UserPaymentSummary;
  },

  /**
   * Obtener resumen de pagos de usuario (Admin)
   * GET /payments/summary/:userId
   */
  async getUserPaymentSummary(userId: string): Promise<UserPaymentSummary> {
    ensureAuthToken();
    const response = await paymentApiClient.get<UserPaymentSummary>(`/payments/summary/${userId}`);
    return response as unknown as UserPaymentSummary;
  },

  // ==========================================================================
  // COUPONS
  // ==========================================================================

  /**
   * Aplicar cupón
   * POST /payments/coupons/apply
   */
  async applyCoupon(data: ApplyCouponDto): Promise<PaymentMessageResponse> {
    ensureAuthToken();
    const response = await paymentApiClient.post<PaymentMessageResponse>(
      '/payments/coupons/apply',
      data
    );
    return response as unknown as PaymentMessageResponse;
  },
};

export default paymentApi;


