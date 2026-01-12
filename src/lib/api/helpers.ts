/**
 * API Response Helper
 * Utilidad para extraer datos de ApiResponse
 */

import type { ApiResponse } from '@/lib/api/types';
import { AppError } from '@/lib/validation/errors';
import { ERROR_CODES } from '@/lib/validation/constants';

/**
 * Extrae los datos de una ApiResponse, lanzando error si no es exitosa
 */
export function extractData<T>(response: ApiResponse<T>): T {
  if (!response.success || response.data === undefined) {
    throw new AppError(
      response.error?.message || 'Error en la respuesta del servidor',
      response.error?.code || ERROR_CODES.INTERNAL_ERROR,
      500
    );
  }
  return response.data;
}

/**
 * Extrae datos opcionales (puede ser null/undefined)
 */
export function extractOptionalData<T>(response: ApiResponse<T>): T | null {
  if (!response.success) {
    throw new AppError(
      response.error?.message || 'Error en la respuesta del servidor',
      response.error?.code || ERROR_CODES.INTERNAL_ERROR,
      500
    );
  }
  return response.data ?? null;
}

/**
 * Verifica si la respuesta fue exitosa sin extraer datos
 */
export function isSuccessResponse<T>(response: ApiResponse<T>): boolean {
  return response.success === true;
}
