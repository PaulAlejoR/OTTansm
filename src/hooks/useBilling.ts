/**
 * Hooks de React Query para el módulo de Billing
 * Basado en docs/model/BILLING.md
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { billingService } from '@/services/billing';
import {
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
} from '@/types/billing.types';

// =============================================================================
// Query Keys
// =============================================================================

export const billingKeys = {
  all: ['billing'] as const,
  // Usuario
  myInvoices: (params?: QueryInvoicesDto) => [...billingKeys.all, 'my-invoices', params] as const,
  invoice: (id: string) => [...billingKeys.all, 'invoice', id] as const,
  invoiceByNumber: (number: string) => [...billingKeys.all, 'invoice-number', number] as const,
  myPayments: (params?: QueryBillingPaymentsDto) => [...billingKeys.all, 'my-payments', params] as const,
  payment: (id: string) => [...billingKeys.all, 'payment', id] as const,
  myPaymentMethods: () => [...billingKeys.all, 'my-payment-methods'] as const,
  paymentMethod: (id: string) => [...billingKeys.all, 'payment-method', id] as const,
  billingSummary: () => [...billingKeys.all, 'summary'] as const,
  // Admin
  allInvoices: (params?: QueryInvoicesDto) => [...billingKeys.all, 'admin-invoices', params] as const,
  allPayments: (params?: QueryBillingPaymentsDto) => [...billingKeys.all, 'admin-payments', params] as const,
  allRefunds: (params?: QueryBillingRefundsDto) => [...billingKeys.all, 'admin-refunds', params] as const,
  refund: (id: string) => [...billingKeys.all, 'refund', id] as const,
  allTransactions: (params?: QueryBillingTransactionsDto) => [...billingKeys.all, 'admin-transactions', params] as const,
  transaction: (id: string) => [...billingKeys.all, 'transaction', id] as const,
  billingStats: (params: BillingReportQueryDto) => [...billingKeys.all, 'stats', params] as const,
  userBillingSummary: (userId: string) => [...billingKeys.all, 'user-summary', userId] as const,
};

// =============================================================================
// HOOKS DE USUARIO - Facturas
// =============================================================================

/**
 * Hook para obtener mis facturas
 */
export function useMyInvoices(params?: QueryInvoicesDto) {
  return useQuery({
    queryKey: billingKeys.myInvoices(params),
    queryFn: () => billingService.getMyInvoices(params),
  });
}

/**
 * Hook para obtener factura por ID
 */
export function useInvoice(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.invoice(id),
    queryFn: () => billingService.getInvoiceById(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para obtener factura por número
 */
export function useInvoiceByNumber(invoiceNumber: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.invoiceByNumber(invoiceNumber),
    queryFn: () => billingService.getInvoiceByNumber(invoiceNumber),
    enabled: enabled && !!invoiceNumber,
  });
}

// =============================================================================
// HOOKS DE USUARIO - Pagos
// =============================================================================

/**
 * Hook para obtener mis pagos
 */
export function useMyBillingPayments(params?: QueryBillingPaymentsDto) {
  return useQuery({
    queryKey: billingKeys.myPayments(params),
    queryFn: () => billingService.getMyPayments(params),
  });
}

/**
 * Hook para obtener pago por ID
 */
export function useBillingPayment(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.payment(id),
    queryFn: () => billingService.getPaymentById(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para solicitar reembolso
 */
export function useRequestBillingRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, data }: { paymentId: string; data: RefundBillingPaymentDto }) =>
      billingService.requestRefund(paymentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.myPayments() });
      queryClient.invalidateQueries({ queryKey: billingKeys.billingSummary() });
    },
  });
}

// =============================================================================
// HOOKS DE USUARIO - Métodos de Pago
// =============================================================================

/**
 * Hook para obtener mis métodos de pago
 */
export function useMyBillingPaymentMethods() {
  return useQuery({
    queryKey: billingKeys.myPaymentMethods(),
    queryFn: () => billingService.getMyPaymentMethods(),
  });
}

/**
 * Hook para agregar método de pago
 */
export function useAddBillingPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<CreateBillingPaymentMethodDto, 'userId'>) =>
      billingService.addPaymentMethod(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.myPaymentMethods() });
      queryClient.invalidateQueries({ queryKey: billingKeys.billingSummary() });
    },
  });
}

/**
 * Hook para obtener método de pago por ID
 */
export function useBillingPaymentMethod(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.paymentMethod(id),
    queryFn: () => billingService.getPaymentMethodById(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para actualizar método de pago
 */
export function useUpdateBillingPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBillingPaymentMethodDto }) =>
      billingService.updatePaymentMethod(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.myPaymentMethods() });
      queryClient.invalidateQueries({ queryKey: billingKeys.paymentMethod(id) });
    },
  });
}

/**
 * Hook para establecer método de pago como predeterminado
 */
export function useSetDefaultBillingPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => billingService.setDefaultPaymentMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.myPaymentMethods() });
      queryClient.invalidateQueries({ queryKey: billingKeys.billingSummary() });
    },
  });
}

/**
 * Hook para eliminar método de pago
 */
export function useDeleteBillingPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => billingService.deletePaymentMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.myPaymentMethods() });
      queryClient.invalidateQueries({ queryKey: billingKeys.billingSummary() });
    },
  });
}

// =============================================================================
// HOOKS DE USUARIO - Resumen
// =============================================================================

/**
 * Hook para obtener resumen de facturación
 */
export function useBillingSummary() {
  return useQuery({
    queryKey: billingKeys.billingSummary(),
    queryFn: () => billingService.getBillingSummary(),
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}

/**
 * Hook para actualizar configuración de billing
 */
export function useUpdateBillingSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateBillingSettingsDto) =>
      billingService.updateBillingSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.billingSummary() });
    },
  });
}

// =============================================================================
// HOOKS DE ADMIN - Facturas
// =============================================================================

/**
 * Hook para listar todas las facturas (Admin)
 */
export function useAllInvoices(params?: QueryInvoicesDto) {
  return useQuery({
    queryKey: billingKeys.allInvoices(params),
    queryFn: () => billingService.getAllInvoices(params),
    staleTime: 60 * 1000, // 1 minuto
  });
}

/**
 * Hook para crear factura (Admin)
 */
export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateInvoiceDto) => billingService.createInvoice(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allInvoices() });
    },
  });
}

/**
 * Hook para obtener factura por ID (Admin)
 */
export function useInvoiceAdmin(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.invoice(id),
    queryFn: () => billingService.getInvoiceByIdAdmin(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para actualizar factura (Admin)
 */
export function useUpdateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateInvoiceDto }) =>
      billingService.updateInvoice(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allInvoices() });
      queryClient.invalidateQueries({ queryKey: billingKeys.invoice(id) });
    },
  });
}

/**
 * Hook para marcar factura como pagada (Admin)
 */
export function useMarkInvoicePaid() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: MarkInvoicePaidDto }) =>
      billingService.markInvoicePaid(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allInvoices() });
      queryClient.invalidateQueries({ queryKey: billingKeys.invoice(id) });
    },
  });
}

/**
 * Hook para cancelar factura (Admin)
 */
export function useCancelInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: CancelInvoiceDto }) =>
      billingService.cancelInvoice(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allInvoices() });
      queryClient.invalidateQueries({ queryKey: billingKeys.invoice(id) });
    },
  });
}

// =============================================================================
// HOOKS DE ADMIN - Pagos
// =============================================================================

/**
 * Hook para listar todos los pagos (Admin)
 */
export function useAllBillingPayments(params?: QueryBillingPaymentsDto) {
  return useQuery({
    queryKey: billingKeys.allPayments(params),
    queryFn: () => billingService.getAllPayments(params),
    staleTime: 60 * 1000,
  });
}

/**
 * Hook para crear pago (Admin)
 */
export function useCreateBillingPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBillingPaymentDto) => billingService.createPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allPayments() });
    },
  });
}

/**
 * Hook para obtener pago por ID (Admin)
 */
export function useBillingPaymentAdmin(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.payment(id),
    queryFn: () => billingService.getPaymentByIdAdmin(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para completar pago (Admin)
 */
export function useCompleteBillingPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CompleteBillingPaymentDto }) =>
      billingService.completePayment(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allPayments() });
      queryClient.invalidateQueries({ queryKey: billingKeys.payment(id) });
    },
  });
}

/**
 * Hook para marcar pago como fallido (Admin)
 */
export function useFailBillingPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FailBillingPaymentDto }) =>
      billingService.failPayment(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allPayments() });
      queryClient.invalidateQueries({ queryKey: billingKeys.payment(id) });
    },
  });
}

/**
 * Hook para crear reembolso (Admin)
 */
export function useCreateBillingRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, data }: { paymentId: string; data: CreateBillingRefundDto }) =>
      billingService.createRefund(paymentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allPayments() });
      queryClient.invalidateQueries({ queryKey: billingKeys.allRefunds() });
    },
  });
}

// =============================================================================
// HOOKS DE ADMIN - Reembolsos
// =============================================================================

/**
 * Hook para listar todos los reembolsos (Admin)
 */
export function useAllBillingRefunds(params?: QueryBillingRefundsDto) {
  return useQuery({
    queryKey: billingKeys.allRefunds(params),
    queryFn: () => billingService.getAllRefunds(params),
    staleTime: 60 * 1000,
  });
}

/**
 * Hook para obtener reembolso por ID (Admin)
 */
export function useBillingRefund(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.refund(id),
    queryFn: () => billingService.getRefundById(id),
    enabled: enabled && !!id,
  });
}

/**
 * Hook para procesar reembolso (Admin)
 */
export function useProcessBillingRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: ProcessBillingRefundDto }) =>
      billingService.processRefund(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allRefunds() });
      queryClient.invalidateQueries({ queryKey: billingKeys.refund(id) });
    },
  });
}

// =============================================================================
// HOOKS DE ADMIN - Transacciones
// =============================================================================

/**
 * Hook para listar todas las transacciones (Admin)
 */
export function useAllBillingTransactions(params?: QueryBillingTransactionsDto) {
  return useQuery({
    queryKey: billingKeys.allTransactions(params),
    queryFn: () => billingService.getAllTransactions(params),
    staleTime: 60 * 1000,
  });
}

/**
 * Hook para obtener transacción por ID (Admin)
 */
export function useBillingTransaction(id: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.transaction(id),
    queryFn: () => billingService.getTransactionById(id),
    enabled: enabled && !!id,
  });
}

// =============================================================================
// HOOKS DE ADMIN - Estadísticas y Reportes
// =============================================================================

/**
 * Hook para obtener estadísticas de billing (Admin)
 */
export function useBillingStats(params: BillingReportQueryDto) {
  return useQuery({
    queryKey: billingKeys.billingStats(params),
    queryFn: () => billingService.getBillingStats(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

/**
 * Hook para obtener resumen de billing de un usuario (Admin)
 */
export function useUserBillingSummary(userId: string, enabled = true) {
  return useQuery({
    queryKey: billingKeys.userBillingSummary(userId),
    queryFn: () => billingService.getUserBillingSummary(userId),
    enabled: enabled && !!userId,
    staleTime: 2 * 60 * 1000,
  });
}

// =============================================================================
// HOOKS DE ADMIN - Mantenimiento
// =============================================================================

/**
 * Hook para verificar facturas vencidas (Admin)
 */
export function useCheckOverdueInvoices() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => billingService.checkOverdueInvoices(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: billingKeys.allInvoices() });
    },
  });
}

/**
 * Hook para verificar métodos de pago por vencer (Admin)
 */
export function useCheckExpiringPaymentMethods() {
  return useMutation({
    mutationFn: () => billingService.checkExpiringPaymentMethods(),
  });
}
