/**
 * useSMS - React Query Hooks para SMS
 * Hooks para envío, verificación y gestión de SMS
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { smsApi } from '@/services/sms/sms.api';
import { smsService } from '@/services/sms/sms.service';
import { extractData } from '@/lib/api/helpers';
import type {
  ISms,
  ISmsWithUser,
  ISmsStatistics,
  ISmsCostStatistics,
  IBulkSmsResult,
  IVerificationResult,
  IVerifyCodeResult,
  ISmsProviderInfo,
  IProviderTestResult,
  SendSmsDto,
  BulkSmsDto,
  SendVerificationDto,
  VerifyCodeDto,
  SmsQueryDto,
  SmsStatisticsQueryDto,
  PaginatedSmsResponse,
} from '@/types/sms.types';

// =============================================================================
// QUERY KEYS
// =============================================================================

export const smsKeys = {
  all: ['sms'] as const,
  lists: () => [...smsKeys.all, 'list'] as const,
  list: (query?: SmsQueryDto) => [...smsKeys.lists(), query] as const,
  details: () => [...smsKeys.all, 'detail'] as const,
  detail: (id: string) => [...smsKeys.details(), id] as const,
  user: (userId: string, query?: SmsQueryDto) => [...smsKeys.all, 'user', userId, query] as const,
  number: (phone: string, query?: SmsQueryDto) => [...smsKeys.all, 'number', phone, query] as const,
  statistics: (query?: SmsStatisticsQueryDto) => [...smsKeys.all, 'statistics', query] as const,
  statisticsByType: (query?: SmsStatisticsQueryDto) => [...smsKeys.all, 'statistics', 'by-type', query] as const,
  statisticsByProvider: (query?: SmsStatisticsQueryDto) => [...smsKeys.all, 'statistics', 'by-provider', query] as const,
  costs: (query?: SmsStatisticsQueryDto) => [...smsKeys.all, 'costs', query] as const,
  providers: () => [...smsKeys.all, 'providers'] as const,
};

// =============================================================================
// QUERY HOOKS - LISTADOS
// =============================================================================

/**
 * Hook para obtener lista de SMS
 */
export function useSmsList(
  query?: SmsQueryDto,
  options?: Omit<UseQueryOptions<PaginatedSmsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.list(query),
    queryFn: async () => extractData(await smsApi.getAllSms(query)),
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para obtener lista de SMS con scroll infinito
 */
export function useInfiniteSmsList(query?: Omit<SmsQueryDto, 'page'>) {
  return useInfiniteQuery({
    queryKey: smsKeys.list(query),
    queryFn: async ({ pageParam = 1 }) => extractData(await smsApi.getAllSms({ ...query, page: pageParam })),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.hasNextPage) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
}

/**
 * Hook para obtener SMS por ID
 */
export function useSmsDetail(
  id: string,
  options?: Omit<UseQueryOptions<ISmsWithUser>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.detail(id),
    queryFn: async () => extractData(await smsApi.getSmsById(id)),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para obtener SMS de un usuario
 */
export function useUserSms(
  userId: string,
  query?: SmsQueryDto,
  options?: Omit<UseQueryOptions<PaginatedSmsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.user(userId, query),
    queryFn: async () => extractData(await smsApi.getUserSms(userId, query)),
    enabled: !!userId,
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para obtener SMS a un número
 */
export function useSmsByNumber(
  phoneNumber: string,
  query?: SmsQueryDto,
  options?: Omit<UseQueryOptions<PaginatedSmsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.number(phoneNumber, query),
    queryFn: async () => extractData(await smsApi.getSmsByNumber(phoneNumber, query)),
    enabled: !!phoneNumber,
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

// =============================================================================
// QUERY HOOKS - ESTADÍSTICAS
// =============================================================================

/**
 * Hook para obtener estadísticas de SMS
 */
export function useSmsStatistics(
  query?: SmsStatisticsQueryDto,
  options?: Omit<UseQueryOptions<ISmsStatistics>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.statistics(query),
    queryFn: async () => extractData(await smsApi.getStatistics(query)),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para estadísticas por tipo
 */
export function useSmsStatisticsByType(
  query?: SmsStatisticsQueryDto,
  options?: Omit<UseQueryOptions<Array<{ type: string; count: number; deliveryRate: number }>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.statisticsByType(query),
    queryFn: async () => extractData(await smsApi.getStatisticsByType(query)),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para estadísticas por proveedor
 */
export function useSmsStatisticsByProvider(
  query?: SmsStatisticsQueryDto,
  options?: Omit<UseQueryOptions<Array<{ provider: string; count: number; deliveryRate: number; cost: number }>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.statisticsByProvider(query),
    queryFn: async () => extractData(await smsApi.getStatisticsByProvider(query)),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Hook para estadísticas de costos
 */
export function useSmsCosts(
  query?: SmsStatisticsQueryDto,
  options?: Omit<UseQueryOptions<ISmsCostStatistics>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.costs(query),
    queryFn: async () => extractData(await smsApi.getCostStatistics(query)),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

// =============================================================================
// QUERY HOOKS - PROVEEDORES
// =============================================================================

/**
 * Hook para obtener proveedores
 */
export function useSmsProviders(
  options?: Omit<UseQueryOptions<ISmsProviderInfo[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: smsKeys.providers(),
    queryFn: async () => extractData(await smsApi.getProviders()),
    staleTime: 10 * 60 * 1000,
    ...options,
  });
}

// =============================================================================
// MUTATION HOOKS - ENVÍO
// =============================================================================

/**
 * Hook para enviar SMS individual
 */
export function useSendSms(
  options?: UseMutationOptions<ISms, Error, SendSmsDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SendSmsDto) => extractData(await smsApi.sendSms(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: smsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: smsKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para enviar SMS masivo
 */
export function useSendBulkSms(
  options?: UseMutationOptions<IBulkSmsResult, Error, BulkSmsDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BulkSmsDto) => extractData(await smsApi.sendBulkSms(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: smsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: smsKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para enviar verificación
 */
export function useSendVerification(
  options?: UseMutationOptions<IVerificationResult, Error, SendVerificationDto>
) {
  return useMutation({
    mutationFn: async (data: SendVerificationDto) => extractData(await smsApi.sendVerification(data)),
    ...options,
  });
}

/**
 * Hook para verificar código
 */
export function useVerifyCode(
  options?: UseMutationOptions<IVerifyCodeResult, Error, VerifyCodeDto>
) {
  return useMutation({
    mutationFn: async (data: VerifyCodeDto) => extractData(await smsApi.verifyCode(data)),
    ...options,
  });
}

// =============================================================================
// MUTATION HOOKS - OPERACIONES
// =============================================================================

/**
 * Hook para reenviar SMS
 */
export function useResendSms(
  options?: UseMutationOptions<ISms, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => extractData(await smsApi.resendSms(id)),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: smsKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: smsKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para cancelar SMS
 */
export function useCancelSms(
  options?: UseMutationOptions<ISms, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => extractData(await smsApi.cancelSms(id)),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: smsKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: smsKeys.lists() });
    },
    ...options,
  });
}

// =============================================================================
// MUTATION HOOKS - PROVEEDORES
// =============================================================================

/**
 * Hook para probar proveedor
 */
export function useTestProvider(
  options?: UseMutationOptions<IProviderTestResult, Error, string>
) {
  return useMutation({
    mutationFn: async (providerName: string) => extractData(await smsApi.testProvider(providerName)),
    ...options,
  });
}

/**
 * Hook para toggle de proveedor
 */
export function useToggleProvider(
  options?: UseMutationOptions<ISmsProviderInfo, Error, { name: string; isActive: boolean }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, isActive }) => extractData(await smsApi.toggleProvider(name, isActive)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: smsKeys.providers() });
    },
    ...options,
  });
}

// =============================================================================
// UTILITY HOOKS
// =============================================================================

/**
 * Hook para verificación de teléfono completa
 */
export function usePhoneVerification() {
  const sendVerification = useSendVerification();
  const verifyCode = useVerifyCode();

  return {
    // States
    isSending: sendVerification.isPending,
    isVerifying: verifyCode.isPending,
    codeSent: sendVerification.isSuccess,
    verified: verifyCode.data?.verified || false,
    sendError: sendVerification.error,
    verifyError: verifyCode.error,
    
    // Actions
    sendCode: sendVerification.mutateAsync,
    verify: verifyCode.mutateAsync,
    reset: () => {
      sendVerification.reset();
      verifyCode.reset();
    },
  };
}

/**
 * Hook con formatters de SMS
 */
export function useSmsFormatters() {
  return {
    formatSmsType: smsService.formatSmsType,
    formatSmsStatus: smsService.formatSmsStatus,
    formatProvider: smsService.formatProvider,
    formatPhoneNumber: smsService.formatPhoneNumber,
    formatCost: smsService.formatCost,
    formatDateTime: smsService.formatDateTime,
    formatRelativeTime: smsService.formatRelativeTime,
    formatPercentage: smsService.formatPercentage,
    calculateMessageLength: smsService.calculateMessageLength,
    isValidE164: smsService.isValidE164,
    normalizeToE164: smsService.normalizeToE164,
    getDeliveryRateColor: smsService.getDeliveryRateColor,
    getStatusBadgeVariant: smsService.getStatusBadgeVariant,
    getProviderHealthColor: smsService.getProviderHealthColor,
    truncateMessage: smsService.truncateMessage,
  };
}