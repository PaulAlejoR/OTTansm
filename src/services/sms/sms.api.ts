/**
 * SMS API - Cliente de API para SMS
 * Endpoints para envío, verificación y gestión de SMS
 */

import { apiClient, type ApiResponse } from '@/lib/api/client';
import type {
  ISms,
  ISmsWithUser,
  ISmsStatistics,
  ISmsCostStatistics,
  ISmsSendResult,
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
// API CLIENT
// =============================================================================

const BASE_URL = '/sms';

export const smsApi = {
  // ===========================================================================
  // ENVÍO DE SMS
  // ===========================================================================

  /**
   * Enviar SMS individual
   */
  sendSms: async (data: SendSmsDto): Promise<ApiResponse<ISms>> => {
    return apiClient.post(`${BASE_URL}/send`, data);
  },

  /**
   * Enviar SMS masivo
   */
  sendBulkSms: async (data: BulkSmsDto): Promise<ApiResponse<IBulkSmsResult>> => {
    return apiClient.post(`${BASE_URL}/send/bulk`, data);
  },

  /**
   * Enviar código de verificación
   */
  sendVerification: async (data: SendVerificationDto): Promise<ApiResponse<IVerificationResult>> => {
    return apiClient.post(`${BASE_URL}/send/verification`, data);
  },

  /**
   * Verificar código SMS
   */
  verifyCode: async (data: VerifyCodeDto): Promise<ApiResponse<IVerifyCodeResult>> => {
    return apiClient.post(`${BASE_URL}/verify`, data);
  },

  // ===========================================================================
  // CONSULTAS
  // ===========================================================================

  /**
   * Listar todos los SMS
   */
  getAllSms: async (query?: SmsQueryDto): Promise<ApiResponse<PaginatedSmsResponse>> => {
    const params = new URLSearchParams();
    
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.status) params.append('status', query.status);
    if (query?.smsType) params.append('smsType', query.smsType);
    if (query?.userId) params.append('userId', query.userId);
    if (query?.toNumber) params.append('toNumber', query.toNumber);
    if (query?.fromDate) params.append('fromDate', query.fromDate);
    if (query?.toDate) params.append('toDate', query.toDate);
    if (query?.provider) params.append('provider', query.provider);
    if (query?.sortBy) params.append('sortBy', query.sortBy);
    if (query?.sortOrder) params.append('sortOrder', query.sortOrder);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener SMS por ID
   */
  getSmsById: async (id: string): Promise<ApiResponse<ISmsWithUser>> => {
    return apiClient.get(`${BASE_URL}/${id}`);
  },

  /**
   * Obtener SMS de un usuario
   */
  getUserSms: async (userId: string, query?: SmsQueryDto): Promise<ApiResponse<PaginatedSmsResponse>> => {
    const params = new URLSearchParams();
    
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.status) params.append('status', query.status);
    if (query?.smsType) params.append('smsType', query.smsType);
    if (query?.sortBy) params.append('sortBy', query.sortBy);
    if (query?.sortOrder) params.append('sortOrder', query.sortOrder);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/user/${userId}${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener SMS a un número
   */
  getSmsByNumber: async (phoneNumber: string, query?: SmsQueryDto): Promise<ApiResponse<PaginatedSmsResponse>> => {
    const params = new URLSearchParams();
    
    if (query?.page) params.append('page', String(query.page));
    if (query?.limit) params.append('limit', String(query.limit));
    if (query?.status) params.append('status', query.status);
    if (query?.smsType) params.append('smsType', query.smsType);

    const queryString = params.toString();
    const encodedNumber = encodeURIComponent(phoneNumber);
    return apiClient.get(`${BASE_URL}/number/${encodedNumber}${queryString ? `?${queryString}` : ''}`);
  },

  // ===========================================================================
  // ESTADÍSTICAS
  // ===========================================================================

  /**
   * Obtener estadísticas generales
   */
  getStatistics: async (query?: SmsStatisticsQueryDto): Promise<ApiResponse<ISmsStatistics>> => {
    const params = new URLSearchParams();
    
    if (query?.fromDate) params.append('fromDate', query.fromDate);
    if (query?.toDate) params.append('toDate', query.toDate);
    if (query?.provider) params.append('provider', query.provider);
    if (query?.smsType) params.append('smsType', query.smsType);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/statistics${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener estadísticas por tipo
   */
  getStatisticsByType: async (query?: SmsStatisticsQueryDto): Promise<ApiResponse<Array<{ type: string; count: number; deliveryRate: number }>>> => {
    const params = new URLSearchParams();
    
    if (query?.fromDate) params.append('fromDate', query.fromDate);
    if (query?.toDate) params.append('toDate', query.toDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/statistics/by-type${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener estadísticas por proveedor
   */
  getStatisticsByProvider: async (query?: SmsStatisticsQueryDto): Promise<ApiResponse<Array<{ provider: string; count: number; deliveryRate: number; cost: number }>>> => {
    const params = new URLSearchParams();
    
    if (query?.fromDate) params.append('fromDate', query.fromDate);
    if (query?.toDate) params.append('toDate', query.toDate);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/statistics/by-provider${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Obtener estadísticas de costos
   */
  getCostStatistics: async (query?: SmsStatisticsQueryDto): Promise<ApiResponse<ISmsCostStatistics>> => {
    const params = new URLSearchParams();
    
    if (query?.fromDate) params.append('fromDate', query.fromDate);
    if (query?.toDate) params.append('toDate', query.toDate);
    if (query?.provider) params.append('provider', query.provider);

    const queryString = params.toString();
    return apiClient.get(`${BASE_URL}/statistics/costs${queryString ? `?${queryString}` : ''}`);
  },

  // ===========================================================================
  // PROVEEDORES
  // ===========================================================================

  /**
   * Listar proveedores de SMS
   */
  getProviders: async (): Promise<ApiResponse<ISmsProviderInfo[]>> => {
    return apiClient.get(`${BASE_URL}/providers`);
  },

  /**
   * Probar proveedor
   */
  testProvider: async (providerName: string): Promise<ApiResponse<IProviderTestResult>> => {
    return apiClient.post(`${BASE_URL}/providers/test`, { provider: providerName });
  },

  /**
   * Activar/desactivar proveedor
   */
  toggleProvider: async (providerName: string, isActive: boolean): Promise<ApiResponse<ISmsProviderInfo>> => {
    return apiClient.patch(`${BASE_URL}/providers/${providerName}/toggle`, { isActive });
  },

  // ===========================================================================
  // OPERACIONES DE SMS
  // ===========================================================================

  /**
   * Reenviar SMS
   */
  resendSms: async (id: string): Promise<ApiResponse<ISms>> => {
    return apiClient.post(`${BASE_URL}/${id}/resend`);
  },

  /**
   * Cancelar SMS programado
   */
  cancelSms: async (id: string): Promise<ApiResponse<ISms>> => {
    return apiClient.post(`${BASE_URL}/${id}/cancel`);
  },
};

export default smsApi;
