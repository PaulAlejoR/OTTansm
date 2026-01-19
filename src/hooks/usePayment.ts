/**
 * Payment Hooks - React Query hooks para Pagos
 * Gestión de estado y caché de operaciones de pagos
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentService } from '@/services/payment/payment.service';
import type {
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
  BulkCancelPaymentsDto,
  BulkProcessRefundsDto,
  ApplyCouponDto,
} from '@/types/payment.types';

// ==========================================================================
// QUERY KEYS
// ==========================================================================

export const paymentKeys = {
  all: ['payments'] as const,
  lists: () => [...paymentKeys.all, 'list'] as const,
  list: (filters: QueryPaymentsDto) => [...paymentKeys.lists(), filters] as const,
  myPayments: (filters?: QueryPaymentsDto) => [...paymentKeys.all, 'my-payments', filters] as const,
  details: () => [...paymentKeys.all, 'detail'] as const,
  detail: (id: string) => [...paymentKeys.details(), id] as const,

  methods: () => [...paymentKeys.all, 'methods'] as const,
  myMethods: (filters?: QueryPaymentMethodsDto) => [...paymentKeys.methods(), 'my', filters] as const,
  method: (id: string) => [...paymentKeys.methods(), id] as const,

  transactions: () => [...paymentKeys.all, 'transactions'] as const,
  myTransactions: (filters?: QueryTransactionsDto) =>
    [...paymentKeys.transactions(), 'my', filters] as const,
  allTransactions: (filters?: QueryTransactionsDto) =>
    [...paymentKeys.transactions(), 'all', filters] as const,

  refunds: () => [...paymentKeys.all, 'refunds'] as const,
  myRefunds: (filters?: QueryRefundsDto) => [...paymentKeys.refunds(), 'my', filters] as const,
  allRefunds: (filters?: QueryRefundsDto) => [...paymentKeys.refunds(), 'all', filters] as const,
  refund: (id: string) => [...paymentKeys.refunds(), id] as const,

  stats: (query: PaymentStatsQueryDto) => [...paymentKeys.all, 'stats', query] as const,
  mySummary: () => [...paymentKeys.all, 'my-summary'] as const,
  userSummary: (userId: string) => [...paymentKeys.all, 'user-summary', userId] as const,
};

// ==========================================================================
// PAYMENTS - QUERIES
// ==========================================================================

/**
 * Hook para obtener mis pagos
 */
export function useMyPayments(query?: QueryPaymentsDto) {
  return useQuery({
    queryKey: paymentKeys.myPayments(query),
    queryFn: () => paymentService.getMyPayments(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener todos los pagos (Admin)
 */
export function useAllPayments(query?: QueryPaymentsDto) {
  return useQuery({
    queryKey: paymentKeys.list(query || {}),
    queryFn: () => paymentService.getAllPayments(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener pago por ID
 */
export function usePayment(id: string | undefined) {
  return useQuery({
    queryKey: paymentKeys.detail(id!),
    queryFn: () => paymentService.getPaymentById(id!),
    enabled: !!id,
    staleTime: 1000 * 30, // 30 segundos
  });
}

// ==========================================================================
// PAYMENTS - MUTATIONS
// ==========================================================================

/**
 * Hook para crear pago
 */
export function useCreatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePaymentDto) => paymentService.createPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para procesar pago
 */
export function useProcessPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProcessPaymentDto) => paymentService.processPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para confirmar pago (3D Secure)
 */
export function useConfirmPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ConfirmPaymentDto) => paymentService.confirmPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para capturar pago autorizado (Admin)
 */
export function useCapturePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CapturePaymentDto) => paymentService.capturePayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para cancelar pago
 */
export function useCancelPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CancelPaymentDto }) =>
      paymentService.cancelPayment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para reintentar pago
 */
export function useRetryPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: RetryPaymentDto }) =>
      paymentService.retryPayment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para cancelar pagos en lote (Admin)
 */
export function useBulkCancelPayments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkCancelPaymentsDto) => paymentService.bulkCancelPayments(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

// ==========================================================================
// PAYMENT METHODS - QUERIES
// ==========================================================================

/**
 * Hook para obtener mis métodos de pago
 */
export function useMyPaymentMethods(query?: QueryPaymentMethodsDto) {
  return useQuery({
    queryKey: paymentKeys.myMethods(query),
    queryFn: () => paymentService.getMyPaymentMethods(query),
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

/**
 * Hook para obtener método de pago por ID
 */
export function usePaymentMethod(id: string | undefined) {
  return useQuery({
    queryKey: paymentKeys.method(id!),
    queryFn: () => paymentService.getPaymentMethodById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

// ==========================================================================
// PAYMENT METHODS - MUTATIONS
// ==========================================================================

/**
 * Hook para agregar método de pago
 */
export function useAddPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePaymentMethodDto) => paymentService.addPaymentMethod(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
    },
  });
}

/**
 * Hook para agregar tarjeta
 */
export function useAddCard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddCardDto) => paymentService.addCard(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
    },
  });
}

/**
 * Hook para actualizar método de pago
 */
export function useUpdatePaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePaymentMethodDto }) =>
      paymentService.updatePaymentMethod(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.method(variables.id) });
    },
  });
}

/**
 * Hook para establecer método como predeterminado
 */
export function useSetDefaultPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => paymentService.setDefaultPaymentMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
    },
  });
}

/**
 * Hook para verificar método de pago
 */
export function useVerifyPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: VerifyPaymentMethodDto }) =>
      paymentService.verifyPaymentMethod(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.method(variables.id) });
    },
  });
}

/**
 * Hook para eliminar método de pago
 */
export function useDeletePaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => paymentService.deletePaymentMethod(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.methods() });
    },
  });
}

// ==========================================================================
// TRANSACTIONS - QUERIES
// ==========================================================================

/**
 * Hook para obtener mis transacciones
 */
export function useMyTransactions(query?: QueryTransactionsDto) {
  return useQuery({
    queryKey: paymentKeys.myTransactions(query),
    queryFn: () => paymentService.getMyTransactions(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener todas las transacciones (Admin)
 */
export function useAllTransactions(query?: QueryTransactionsDto) {
  return useQuery({
    queryKey: paymentKeys.allTransactions(query),
    queryFn: () => paymentService.getAllTransactions(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

// ==========================================================================
// REFUNDS - QUERIES
// ==========================================================================

/**
 * Hook para obtener mis reembolsos
 */
export function useMyRefunds(query?: QueryRefundsDto) {
  return useQuery({
    queryKey: paymentKeys.myRefunds(query),
    queryFn: () => paymentService.getMyRefunds(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener todos los reembolsos (Admin)
 */
export function useAllRefunds(query?: QueryRefundsDto) {
  return useQuery({
    queryKey: paymentKeys.allRefunds(query),
    queryFn: () => paymentService.getAllRefunds(query),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener reembolso por ID
 */
export function useRefund(id: string | undefined) {
  return useQuery({
    queryKey: paymentKeys.refund(id!),
    queryFn: () => paymentService.getRefundById(id!),
    enabled: !!id,
    staleTime: 1000 * 30, // 30 segundos
  });
}

// ==========================================================================
// REFUNDS - MUTATIONS
// ==========================================================================

/**
 * Hook para crear reembolso
 */
export function useCreateRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRefundDto) => paymentService.createRefund(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.refunds() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para procesar reembolso (Admin)
 */
export function useProcessRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: ProcessRefundDto }) =>
      paymentService.processRefund(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.refunds() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

/**
 * Hook para procesar reembolsos en lote (Admin)
 */
export function useBulkProcessRefunds() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkProcessRefundsDto) => paymentService.bulkProcessRefunds(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.refunds() });
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}

// ==========================================================================
// CHECKOUT
// ==========================================================================

/**
 * Hook para crear sesión de checkout
 */
export function useCreateCheckoutSession() {
  return useMutation({
    mutationFn: (data: CreateCheckoutSessionDto) => paymentService.createCheckoutSession(data),
  });
}

// ==========================================================================
// STATISTICS & SUMMARY
// ==========================================================================

/**
 * Hook para obtener estadísticas de pagos (Admin)
 */
export function usePaymentStats(query: PaymentStatsQueryDto) {
  return useQuery({
    queryKey: paymentKeys.stats(query),
    queryFn: () => paymentService.getPaymentStats(query),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener mi resumen de pagos
 */
export function useMyPaymentSummary() {
  return useQuery({
    queryKey: paymentKeys.mySummary(),
    queryFn: () => paymentService.getMyPaymentSummary(),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener resumen de pagos de usuario (Admin)
 */
export function useUserPaymentSummary(userId: string | undefined) {
  return useQuery({
    queryKey: paymentKeys.userSummary(userId!),
    queryFn: () => paymentService.getUserPaymentSummary(userId!),
    enabled: !!userId,
    staleTime: 1000 * 60, // 1 minuto
  });
}

// ==========================================================================
// COUPONS
// ==========================================================================

/**
 * Hook para aplicar cupón
 */
export function useApplyCoupon() {
  return useMutation({
    mutationFn: (data: ApplyCouponDto) => paymentService.applyCoupon(data),
  });
}
