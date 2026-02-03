// API Client base configuration

import type { ApiResponse, RequestConfig } from './types';
import { AppError } from '@/lib/validation/errors';
import { ERROR_CODES } from '@/lib/validation/constants';

// Re-export ApiResponse for convenience
export type { ApiResponse } from './types';

/**
 * Base API client class
 */
export class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;
  private refreshTokenHandler: (() => Promise<string | null>) | null = null;
  private isRefreshing = false;
  private refreshPromise: Promise<string | null> | null = null;

  constructor(baseUrl: string = process.env.NEXT_PUBLIC_API_URL || '/api') {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  /**
   * Set refresh token handler for automatic token refresh on 401
   */
  setRefreshTokenHandler(handler: () => Promise<string | null>) {
    this.refreshTokenHandler = handler;
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string) {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
    console.log('[ApiClient] Token set, defaultHeaders:', {
      hasAuth: !!this.defaultHeaders['Authorization'],
      authPreview: this.defaultHeaders['Authorization'].substring(0, 30) + '...',
    });
  }

  /**
   * Remove authorization token
   */
  removeAuthToken() {
    delete this.defaultHeaders['Authorization'];
  }

  /**
   * Make HTTP request
   */
  private async request<T>(
    method: string,
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    // Build URL with query params if provided
    let url = `${this.baseUrl}${endpoint}`;
    if (config?.params) {
      const searchParams = new URLSearchParams();
      Object.entries(config.params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value));
        }
      });
      const queryString = searchParams.toString();
      if (queryString) {
        url += (url.includes('?') ? '&' : '?') + queryString;
      }
    }
    
    const headers = {
      ...this.defaultHeaders,
      ...config?.headers,
    };

    // Debug: Log request details
    console.log('[ApiClient] Request:', {
      method,
      url,
      hasAuthHeader: !!headers['Authorization'],
      authHeader: headers['Authorization'] ? headers['Authorization'].substring(0, 30) + '...' : 'NONE',
    });

    try {
      const options: RequestInit = {
        method,
        headers,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
        signal: config?.signal,
      };

      if (data && method !== 'GET') {
        if (data instanceof FormData) {
          delete headers['Content-Type']; // Let browser set it
          options.body = data;
        } else {
          options.body = JSON.stringify(data);
        }
      }

      const response = await fetch(url, options);
      
      // Log response status
      console.log('[ApiClient] Response:', {
        status: response.status,
        statusText: response.statusText,
        url,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries()),
      });

      const result = await response.json();

      if (!response.ok) {
        // No mostrar error para logout - es esperado cuando no hay backend
        const isLogoutRequest = url.includes('/auth/logout');
        const isRefreshRequest = url.includes('/auth/refresh');

        // Handle 401 - try to refresh token and retry (except for auth endpoints)
        if (response.status === 401 && !isLogoutRequest && !isRefreshRequest && this.refreshTokenHandler) {
          console.log('[ApiClient] 401 received, attempting token refresh...');

          // Prevent multiple simultaneous refresh attempts
          if (!this.isRefreshing) {
            this.isRefreshing = true;
            this.refreshPromise = this.refreshTokenHandler();
          }

          try {
            const newToken = await this.refreshPromise;
            this.isRefreshing = false;
            this.refreshPromise = null;

            if (newToken) {
              console.log('[ApiClient] Token refreshed, retrying request...');
              // Update the header with new token
              this.setAuthToken(newToken);
              // Retry the original request with new token
              const retryHeaders: Record<string, string> = { ...headers, Authorization: `Bearer ${newToken}` };
              const retryOptions: RequestInit = {
                method,
                headers: retryHeaders,
                credentials: config?.withCredentials ? 'include' : 'same-origin',
                signal: config?.signal,
              };
              if (data && method !== 'GET') {
                if (data instanceof FormData) {
                  delete retryHeaders['Content-Type'];
                  retryOptions.body = data;
                } else {
                  retryOptions.body = JSON.stringify(data);
                }
              }
              const retryResponse = await fetch(url, retryOptions);
              const retryResult = await retryResponse.json();
              if (retryResponse.ok) {
                return retryResult;
              }
            }
          } catch (refreshError) {
            this.isRefreshing = false;
            this.refreshPromise = null;
            console.error('[ApiClient] Token refresh failed:', refreshError);
          }
        }

        if (!isLogoutRequest) {
          console.error('[ApiClient] Error response:', {
            status: response.status,
            statusText: response.statusText,
            url,
            result,
            headers: Object.fromEntries(response.headers.entries()),
          });
        }

        // Extraer mensaje de error del backend
        let errorMessage = result.error?.message || result.message || 'Error en la solicitud';

        // Mensajes específicos para códigos HTTP comunes
        if (response.status === 409) {
          errorMessage = result.error?.message || result.message || 'El recurso ya existe';
        } else if (response.status === 404) {
          errorMessage = result.error?.message || result.message || 'Recurso no encontrado';
        } else if (response.status === 401) {
          errorMessage = result.error?.message || result.message || 'No autorizado';
        } else if (response.status === 403) {
          errorMessage = result.error?.message || result.message || 'Acceso denegado';
        }

        throw new AppError(
          errorMessage,
          result.error?.code || ERROR_CODES.INTERNAL_ERROR,
          response.status,
          result.error?.details
        );
      }

      return result;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      // Network or parsing error
      throw new AppError(
        'Error de conexión con el servidor',
        ERROR_CODES.SERVICE_UNAVAILABLE,
        503,
        error
      );
    }
  }

  /**
   * GET request
   * @param endpoint - URL endpoint
   * @param paramsOrConfig - Either direct params object or RequestConfig with params property
   * @param config - Optional RequestConfig when using direct params
   */
  async get<T>(
    endpoint: string,
    paramsOrConfig?: Record<string, string | number | boolean | null | undefined> | { params?: unknown },
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    // Check if second argument is { params: ... } format
    let params: Record<string, string | number | boolean | null | undefined> | undefined;
    let finalConfig: RequestConfig | undefined = config;
    
    if (paramsOrConfig && 'params' in paramsOrConfig && paramsOrConfig.params) {
      // Convert params object to flat query params
      params = {};
      const rawParams = paramsOrConfig.params as Record<string, unknown>;
      Object.entries(rawParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params![key] = value as string | number | boolean;
        }
      });
    } else if (paramsOrConfig && !('params' in paramsOrConfig)) {
      params = paramsOrConfig as Record<string, string | number | boolean | null | undefined>;
    }
    
    const queryString = params && Object.keys(params).length > 0
      ? '?' +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined && v !== null)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : '';

    const fullUrl = endpoint + queryString;


    return this.request<T>('GET', fullUrl, undefined, finalConfig);
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {    console.log('🔍 [ApiClient] POST request to:', `${this.baseUrl}${endpoint}`);
    console.log('🔍 [ApiClient] POST Headers:', this.defaultHeaders);
    console.log('🔍 [ApiClient] POST Data:', data);    return this.request<T>('POST', endpoint, data, config);
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    console.log('🔍 [ApiClient] PUT request to:', `${this.baseUrl}${endpoint}`);
    console.log('🔍 [ApiClient] PUT Headers:', this.defaultHeaders);
    console.log('🔍 [ApiClient] PUT Data:', data);
    return this.request<T>('PUT', endpoint, data, config);
  }

  /**
   * PATCH request
   */
  async patch<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, data, config);
  }

  /**
   * DELETE request
   */
  async delete<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint, data, config);
  }

  /**
   * Upload file with progress
   */
  async upload<T>(
    endpoint: string,
    formData: FormData,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      ...this.defaultHeaders,
      ...config?.headers,
    };
    delete headers['Content-Type']; // Let browser set it for FormData

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Upload progress
      if (config?.onUploadProgress) {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = Math.round((event.loaded / event.total) * 100);
            config.onUploadProgress!(progress);
          }
        });
      }

      // Handle completion
      xhr.addEventListener('load', () => {
        try {
          const result = JSON.parse(xhr.responseText);

          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(result);
          } else {
            reject(
              new AppError(
                result.error?.message || 'Error en la carga',
                result.error?.code || ERROR_CODES.UPLOAD_FAILED,
                xhr.status,
                result.error?.details
              )
            );
          }
        } catch (error) {
          reject(
            new AppError('Error al procesar la respuesta', ERROR_CODES.INTERNAL_ERROR, 500, error)
          );
        }
      });

      // Handle error
      xhr.addEventListener('error', () => {
        reject(new AppError('Error de red durante la carga', ERROR_CODES.UPLOAD_FAILED, 0));
      });

      // Handle abort
      if (config?.signal) {
        config.signal.addEventListener('abort', () => {
          xhr.abort();
          reject(new AppError('Carga cancelada', ERROR_CODES.UPLOAD_FAILED, 0));
        });
      }

      xhr.open('POST', url);

      // Set headers
      Object.entries(headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });

      xhr.send(formData);
    });
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Export typed methods
export default apiClient;
