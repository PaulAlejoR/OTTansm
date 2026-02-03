/**
 * API Service para el módulo de Billing
 * Basado en docs/model/BILLING.md
 */

import { apiClient } from '@/lib/api/client';
import type {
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
// API Client - usar singleton con refreshTokenHandler configurado
// =============================================================================

const billingApiClient = apiClient;

/**
 * Función para obtener el token del localStorage y configurarlo
 */
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    let token = localStorage.getItem('accessToken');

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
      billingApiClient.setAuthToken(token);
    }
  }
}

// Configurar token al inicio
ensureAuthToken();

/**
 * Helper para construir query strings
 */
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

// =============================================================================
// Base URLs
// =============================================================================
const USER_BILLING_URL = '/billing';
const ADMIN_BILLING_URL = '/admin/billing';

// =============================================================================
// API Service
// =============================================================================

export const billingApi = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Configurar token de autenticación
   */
  setAuthToken(token: string) {
    billingApiClient.setAuthToken(token);
  },

  // ===========================================================================
  // ENDPOINTS DE USUARIO - Facturas
  // ===========================================================================

  /**
   * Obtener mis facturas
   */
  async getMyInvoices(params?: QueryInvoicesDto): Promise<PaginatedInvoicesResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedInvoicesResponse>(
      `${USER_BILLING_URL}/invoices${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener factura por ID
   */
  async getInvoiceById(id: string): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.get<Invoice>(`${USER_BILLING_URL}/invoices/${id}`);
    return response.data!;
  },

  /**
   * Obtener factura por número
   */
  async getInvoiceByNumber(invoiceNumber: string): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.get<Invoice>(
      `${USER_BILLING_URL}/invoices/number/${invoiceNumber}`
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE USUARIO - Pagos
  // ===========================================================================

  /**
   * Obtener mis pagos
   */
  async getMyPayments(params?: QueryBillingPaymentsDto): Promise<PaginatedBillingPaymentsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedBillingPaymentsResponse>(
      `${USER_BILLING_URL}/payments${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener pago por ID
   */
  async getPaymentById(id: string): Promise<BillingPayment> {
    ensureAuthToken();
    const response = await billingApiClient.get<BillingPayment>(
      `${USER_BILLING_URL}/payments/${id}`
    );
    return response.data!;
  },

  /**
   * Solicitar reembolso de pago
   */
  async requestRefund(paymentId: string, data: RefundBillingPaymentDto): Promise<BillingRefund> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingRefund>(
      `${USER_BILLING_URL}/payments/${paymentId}/refund`,
      data
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE USUARIO - Métodos de Pago
  // ===========================================================================

  /**
   * Obtener mis métodos de pago
   */
  async getMyPaymentMethods(): Promise<PaginatedBillingPaymentMethodsResponse> {
    ensureAuthToken();
    const response = await billingApiClient.get<PaginatedBillingPaymentMethodsResponse>(
      `${USER_BILLING_URL}/payment-methods`
    );
    return response.data!;
  },

  /**
   * Agregar método de pago
   */
  async addPaymentMethod(
    data: Omit<CreateBillingPaymentMethodDto, 'userId'>
  ): Promise<BillingPaymentMethod> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingPaymentMethod>(
      `${USER_BILLING_URL}/payment-methods`,
      data
    );
    return response.data!;
  },

  /**
   * Obtener método de pago por ID
   */
  async getPaymentMethodById(id: string): Promise<BillingPaymentMethod> {
    ensureAuthToken();
    const response = await billingApiClient.get<BillingPaymentMethod>(
      `${USER_BILLING_URL}/payment-methods/${id}`
    );
    return response.data!;
  },

  /**
   * Actualizar método de pago
   */
  async updatePaymentMethod(
    id: string,
    data: UpdateBillingPaymentMethodDto
  ): Promise<BillingPaymentMethod> {
    ensureAuthToken();
    const response = await billingApiClient.patch<BillingPaymentMethod>(
      `${USER_BILLING_URL}/payment-methods/${id}`,
      data
    );
    return response.data!;
  },

  /**
   * Establecer método de pago como predeterminado
   */
  async setDefaultPaymentMethod(id: string): Promise<BillingPaymentMethod> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingPaymentMethod>(
      `${USER_BILLING_URL}/payment-methods/${id}/set-default`
    );
    return response.data!;
  },

  /**
   * Eliminar método de pago
   */
  async deletePaymentMethod(id: string): Promise<void> {
    ensureAuthToken();
    await billingApiClient.delete(`${USER_BILLING_URL}/payment-methods/${id}`);
  },

  // ===========================================================================
  // ENDPOINTS DE USUARIO - Resumen
  // ===========================================================================

  /**
   * Obtener resumen de facturación
   */
  async getBillingSummary(): Promise<UserBillingSummary> {
    ensureAuthToken();
    const response = await billingApiClient.get<UserBillingSummary>(`${USER_BILLING_URL}/summary`);
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Facturas
  // ===========================================================================

  /**
   * Listar todas las facturas (Admin)
   */
  async getAllInvoices(params?: QueryInvoicesDto): Promise<PaginatedInvoicesResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedInvoicesResponse>(
      `${ADMIN_BILLING_URL}/invoices${queryString}`
    );
    return response.data!;
  },

  /**
   * Crear factura (Admin)
   */
  async createInvoice(data: CreateInvoiceDto): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.post<Invoice>(`${ADMIN_BILLING_URL}/invoices`, data);
    return response.data!;
  },

  /**
   * Obtener factura por ID (Admin)
   */
  async getInvoiceByIdAdmin(id: string): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.get<Invoice>(`${ADMIN_BILLING_URL}/invoices/${id}`);
    return response.data!;
  },

  /**
   * Actualizar factura (Admin)
   */
  async updateInvoice(id: string, data: UpdateInvoiceDto): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.patch<Invoice>(
      `${ADMIN_BILLING_URL}/invoices/${id}`,
      data
    );
    return response.data!;
  },

  /**
   * Marcar factura como pagada (Admin)
   */
  async markInvoicePaid(id: string, data: MarkInvoicePaidDto): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.post<Invoice>(
      `${ADMIN_BILLING_URL}/invoices/${id}/mark-paid`,
      data
    );
    return response.data!;
  },

  /**
   * Cancelar factura (Admin)
   */
  async cancelInvoice(id: string, data?: CancelInvoiceDto): Promise<Invoice> {
    ensureAuthToken();
    const response = await billingApiClient.post<Invoice>(
      `${ADMIN_BILLING_URL}/invoices/${id}/cancel`,
      data || {}
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Pagos
  // ===========================================================================

  /**
   * Listar todos los pagos (Admin)
   */
  async getAllPayments(
    params?: QueryBillingPaymentsDto
  ): Promise<PaginatedBillingPaymentsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedBillingPaymentsResponse>(
      `${ADMIN_BILLING_URL}/payments${queryString}`
    );
    return response.data!;
  },

  /**
   * Crear pago (Admin)
   */
  async createPayment(data: CreateBillingPaymentDto): Promise<BillingPayment> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingPayment>(
      `${ADMIN_BILLING_URL}/payments`,
      data
    );
    return response.data!;
  },

  /**
   * Obtener pago por ID (Admin)
   */
  async getPaymentByIdAdmin(id: string): Promise<BillingPayment> {
    ensureAuthToken();
    const response = await billingApiClient.get<BillingPayment>(
      `${ADMIN_BILLING_URL}/payments/${id}`
    );
    return response.data!;
  },

  /**
   * Completar pago (Admin)
   */
  async completePayment(id: string, data: CompleteBillingPaymentDto): Promise<BillingPayment> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingPayment>(
      `${ADMIN_BILLING_URL}/payments/${id}/complete`,
      data
    );
    return response.data!;
  },

  /**
   * Marcar pago como fallido (Admin)
   */
  async failPayment(id: string, data: FailBillingPaymentDto): Promise<BillingPayment> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingPayment>(
      `${ADMIN_BILLING_URL}/payments/${id}/fail`,
      data
    );
    return response.data!;
  },

  /**
   * Crear reembolso de pago (Admin)
   */
  async createRefund(paymentId: string, data: CreateBillingRefundDto): Promise<BillingRefund> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingRefund>(
      `${ADMIN_BILLING_URL}/payments/${paymentId}/refund`,
      data
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Reembolsos
  // ===========================================================================

  /**
   * Listar todos los reembolsos (Admin)
   */
  async getAllRefunds(params?: QueryBillingRefundsDto): Promise<PaginatedBillingRefundsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedBillingRefundsResponse>(
      `${ADMIN_BILLING_URL}/refunds${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener reembolso por ID (Admin)
   */
  async getRefundById(id: string): Promise<BillingRefund> {
    ensureAuthToken();
    const response = await billingApiClient.get<BillingRefund>(
      `${ADMIN_BILLING_URL}/refunds/${id}`
    );
    return response.data!;
  },

  /**
   * Procesar reembolso (Admin)
   */
  async processRefund(id: string, data?: ProcessBillingRefundDto): Promise<BillingRefund> {
    ensureAuthToken();
    const response = await billingApiClient.post<BillingRefund>(
      `${ADMIN_BILLING_URL}/refunds/${id}/process`,
      data || {}
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Transacciones
  // ===========================================================================

  /**
   * Listar todas las transacciones (Admin)
   */
  async getAllTransactions(
    params?: QueryBillingTransactionsDto
  ): Promise<PaginatedBillingTransactionsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await billingApiClient.get<PaginatedBillingTransactionsResponse>(
      `${ADMIN_BILLING_URL}/transactions${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener transacción por ID (Admin)
   */
  async getTransactionById(id: string): Promise<BillingTransaction> {
    ensureAuthToken();
    const response = await billingApiClient.get<BillingTransaction>(
      `${ADMIN_BILLING_URL}/transactions/${id}`
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Estadísticas y Reportes
  // ===========================================================================

  /**
   * Obtener estadísticas de billing (Admin)
   */
  async getBillingStats(params: BillingReportQueryDto): Promise<BillingStats> {
    ensureAuthToken();
    const queryString = buildQueryString(params as unknown as Record<string, unknown>);
    const response = await billingApiClient.get<BillingStats>(
      `${ADMIN_BILLING_URL}/stats${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener resumen de billing de un usuario (Admin)
   */
  async getUserBillingSummary(userId: string): Promise<UserBillingSummary> {
    ensureAuthToken();
    const response = await billingApiClient.get<UserBillingSummary>(
      `${ADMIN_BILLING_URL}/users/${userId}/summary`
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE ADMIN - Mantenimiento
  // ===========================================================================

  /**
   * Verificar facturas vencidas (Admin)
   */
  async checkOverdueInvoices(): Promise<OverdueCheckResult> {
    ensureAuthToken();
    const response = await billingApiClient.post<OverdueCheckResult>(
      `${ADMIN_BILLING_URL}/check-overdue`
    );
    return response.data!;
  },

  /**
   * Verificar métodos de pago por vencer (Admin)
   */
  async checkExpiringPaymentMethods(): Promise<ExpiringMethodsCheckResult> {
    ensureAuthToken();
    const response = await billingApiClient.post<ExpiringMethodsCheckResult>(
      `${ADMIN_BILLING_URL}/check-expiring-methods`
    );
    return response.data!;
  },

  // ===========================================================================
  // ENDPOINTS DE USUARIO - Configuración
  // ===========================================================================

  /**
   * Actualizar configuración de billing del usuario
   */
  async updateBillingSettings(data: UpdateBillingSettingsDto): Promise<void> {
    ensureAuthToken();
    await billingApiClient.patch(`${USER_BILLING_URL}/settings`, data);
  },
};

export default billingApi;
