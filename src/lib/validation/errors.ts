// Custom error types for validation and API errors

import { ERROR_CODES, type ErrorCode } from './constants';

/**
 * Base error class for all custom errors
 */
export class AppError extends Error {
  constructor(
    message: string,
    public code: ErrorCode,
    public statusCode: number = 500,
    public details?: unknown
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      statusCode: this.statusCode,
      details: this.details,
    };
  }
}

/**
 * Validation error
 */
export class ValidationError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, ERROR_CODES.VALIDATION_ERROR, 422, details);
  }
}

/**
 * Authentication error
 */
export class AuthenticationError extends AppError {
  constructor(message: string = 'No autenticado', code: ErrorCode = ERROR_CODES.UNAUTHORIZED) {
    super(message, code, 401);
  }
}

/**
 * Authorization error
 */
export class AuthorizationError extends AppError {
  constructor(message: string = 'No autorizado', code: ErrorCode = ERROR_CODES.FORBIDDEN) {
    super(message, code, 403);
  }
}

/**
 * Not found error
 */
export class NotFoundError extends AppError {
  constructor(resource: string = 'Recurso', code: ErrorCode = ERROR_CODES.NOT_FOUND) {
    super(`${resource} no encontrado`, code, 404);
  }
}

/**
 * Conflict error
 */
export class ConflictError extends AppError {
  constructor(message: string, code: ErrorCode = ERROR_CODES.DUPLICATE_RESOURCE) {
    super(message, code, 409);
  }
}

/**
 * Rate limit error
 */
export class RateLimitError extends AppError {
  constructor(
    message: string = 'Límite de solicitudes excedido',
    public retryAfter?: number
  ) {
    super(message, ERROR_CODES.RATE_LIMIT_EXCEEDED, 429, { retryAfter });
  }
}

/**
 * Payment error
 */
export class PaymentError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, ERROR_CODES.PAYMENT_FAILED, 402, details);
  }
}

/**
 * Upload error
 */
export class UploadError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, ERROR_CODES.UPLOAD_FAILED, 400, details);
  }
}

/**
 * Processing error
 */
export class ProcessingError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, ERROR_CODES.PROCESSING_FAILED, 500, details);
  }
}

/**
 * Service unavailable error
 */
export class ServiceUnavailableError extends AppError {
  constructor(message: string = 'Servicio temporalmente no disponible') {
    super(message, ERROR_CODES.SERVICE_UNAVAILABLE, 503);
  }
}

/**
 * Format Zod errors into a user-friendly format
 */
export function formatZodError(error: {
  errors?: Array<{ path: (string | number)[]; message: string }>;
  message?: string;
}): { field: string; message: string }[] {
  if (!error.errors || !Array.isArray(error.errors)) {
    return [{ field: 'unknown', message: error.message || 'Error de validación' }];
  }

  return error.errors.map((err) => ({
    field: err.path.map(String).join('.'),
    message: err.message,
  }));
}

/**
 * Check if error is an AppError
 */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

/**
 * Extract error message from various error types
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Ha ocurrido un error desconocido';
}

/**
 * Create error response object
 */
export function createErrorResponse(error: unknown) {
  if (isAppError(error)) {
    return {
      success: false,
      error: {
        message: error.message,
        code: error.code,
        details: error.details,
      },
    };
  }

  return {
    success: false,
    error: {
      message: getErrorMessage(error),
      code: ERROR_CODES.INTERNAL_ERROR,
    },
  };
}
