/**
 * Category API Service
 * Conecta con el backend de categorías según CATEGORY.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import { extractData } from '@/lib/api/helpers';
import type {
  Category,
  CategorySummary,
  CategoryTreeNode,
  PopularCategory,
  CategoryBreadcrumb,
  CategoryStats,
  CreateCategoryDto,
  UpdateCategoryDto,
  MoveCategoryDto,
  ToggleCategoryStatusDto,
  BulkCreateCategoriesDto,
  BulkReorderCategoriesDto,
  CategoryQueryDto,
  CategoryTreeQueryDto,
  PopularCategoriesQueryDto,
  PaginatedCategoriesResponse,
  BulkCreateResponse,
  ReorderResponse,
  StatusChangeResponse,
  DeleteCategoryResponse,
} from '@/types/category.types';

// API Client configurado para el backend
const categoryApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

// Función para obtener el token del localStorage y configurarlo
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    // Intentar primero desde la key directa
    let token = localStorage.getItem('accessToken');
    console.log('🔑 [ensureAuthToken] Direct accessToken:', token ? 'Found' : 'Not found');

    // Si no está, intentar desde auth-storage (Zustand)
    if (!token) {
      const authState = localStorage.getItem('auth-storage');
      console.log('🔑 [ensureAuthToken] auth-storage:', authState ? 'Found' : 'Not found');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          token = parsed?.state?.accessToken;
          console.log('🔑 [ensureAuthToken] Parsed token from auth-storage:', token ? 'Found' : 'Not found');
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
    }

    if (token) {
      console.log('🔑 [ensureAuthToken] Setting token:', token.substring(0, 20) + '...');
      categoryApiClient.setAuthToken(token);
    } else {
      console.warn('🔑 [ensureAuthToken] No token found!');
    }
  }
}

/**
 * Convierte params a query string
 */
function toQueryParams<T extends object>(
  params?: T
): Record<string, string | number | boolean | null | undefined> | undefined {
  if (!params) return undefined;

  const result: Record<string, string | number | boolean | null | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      result[key] = value.join(',');
    } else if (
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      value === null
    ) {
      result[key] = value;
    } else {
      result[key] = String(value);
    }
  }
  return result;
}

/**
 * Category API Endpoints
 */
export const categoryApi = {
  // ==========================================================================
  // RUTAS PÚBLICAS (No requieren autenticación)
  // ==========================================================================

  /**
   * Listar categorías activas con paginación
   * GET /categories
   */
  async getCategories(params?: CategoryQueryDto): Promise<PaginatedCategoriesResponse> {
    const response = await categoryApiClient.get<PaginatedCategoriesResponse>(
      '/categories',
      toQueryParams(params)
    );
    return response as unknown as PaginatedCategoriesResponse;
  },

  /**
   * Obtener árbol jerárquico de categorías
   * GET /categories/tree
   */
  async getCategoryTree(params?: CategoryTreeQueryDto): Promise<CategoryTreeNode[]> {
    // Si se solicita incluir inactivas, asegurar autenticación
    if (params?.includeInactive) {
      ensureAuthToken();
    }
    const response = await categoryApiClient.get<CategoryTreeNode[]>(
      '/categories/tree',
      toQueryParams(params)
    );
    // El backend devuelve directamente el array
    return response as unknown as CategoryTreeNode[];
  },

  /**
   * Obtener categorías populares
   * GET /categories/popular
   */
  async getPopularCategories(params?: PopularCategoriesQueryDto): Promise<PopularCategory[]> {
    const response = await categoryApiClient.get<PopularCategory[]>(
      '/categories/popular',
      toQueryParams(params)
    );
    // El backend devuelve directamente el array
    return response as unknown as PopularCategory[];
  },

  /**
   * Obtener estadísticas de categorías
   * GET /categories/stats
   */
  async getCategoryStats(): Promise<CategoryStats> {
    const response = await categoryApiClient.get<{
      totalCategories: number;
      activeCategories: number;
      rootCategories: number;
      totalVideos: number;
      categoriesWithVideos: number;
    }>('/categories/stats');
    
    // Mapear la respuesta del backend al formato esperado por el frontend
    const data = response as unknown as {
      totalCategories: number;
      activeCategories: number;
      rootCategories: number;
      totalVideos: number;
      categoriesWithVideos: number;
    };
    
    return {
      total: data.totalCategories,
      active: data.activeCategories,
      inactive: data.totalCategories - data.activeCategories,
      withVideos: data.categoriesWithVideos,
      totalVideos: data.totalVideos,
      avgVideosPerCategory: data.totalCategories > 0 
        ? Math.round(data.totalVideos / data.totalCategories) 
        : 0,
    };
  },

  /**
   * Buscar categoría por slug
   * GET /categories/slug/:slug
   */
  async getCategoryBySlug(slug: string): Promise<Category> {
    const response = await categoryApiClient.get<Category>(`/categories/slug/${slug}`);
    return response as unknown as Category;
  },

  /**
   * Buscar categoría por ID
   * GET /categories/:id
   */
  async getCategoryById(id: string): Promise<Category> {
    const response = await categoryApiClient.get<Category>(`/categories/${id}`);
    return response as unknown as Category;
  },

  /**
   * Obtener breadcrumb de una categoría
   * GET /categories/:id/breadcrumb
   */
  async getCategoryBreadcrumb(id: string): Promise<CategoryBreadcrumb[]> {
    const response = await categoryApiClient.get<CategoryBreadcrumb[]>(
      `/categories/${id}/breadcrumb`
    );
    return response as unknown as CategoryBreadcrumb[];
  },

  // ==========================================================================
  // RUTAS DE ADMINISTRACIÓN (Requieren autenticación)
  // ==========================================================================

  /**
   * Listar todas las categorías (incluyendo inactivas)
   * GET /categories/admin/all
   * Requiere: admin o moderator
   */
  async getAllCategoriesAdmin(params?: CategoryQueryDto): Promise<PaginatedCategoriesResponse> {
    ensureAuthToken();
    const response = await categoryApiClient.get<PaginatedCategoriesResponse>(
      '/categories/admin/all',
      toQueryParams(params)
    );
    // El backend devuelve directamente { data: [...], meta: {...} }
    // No necesita extractData porque ya está en el formato correcto
    return response as unknown as PaginatedCategoriesResponse;
  },

  /**
   * Crear nueva categoría
   * POST /categories
   * Requiere: admin
   */
  async createCategory(data: CreateCategoryDto): Promise<Category> {
    ensureAuthToken();
    const response = await categoryApiClient.post<Category>('/categories', data);
    return response as unknown as Category;
  },

  /**
   * Crear categorías en bulk
   * POST /categories/bulk
   * Requiere: admin
   */
  async createCategoriesBulk(data: BulkCreateCategoriesDto): Promise<BulkCreateResponse> {
    ensureAuthToken();
    const response = await categoryApiClient.post<BulkCreateResponse>('/categories/bulk', data);
    return response as unknown as BulkCreateResponse;
  },

  /**
   * Actualizar categoría
   * PUT /categories/:id
   * Requiere: admin
   */
  async updateCategory(id: string, data: UpdateCategoryDto): Promise<Category> {
    ensureAuthToken();
    const response = await categoryApiClient.patch<Category>(`/categories/${id}`, data);
    return response as unknown as Category;
  },

  /**
   * Mover categoría a nuevo padre
   * PATCH /categories/:id/move
   * Requiere: admin
   */
  async moveCategory(id: string, data: MoveCategoryDto): Promise<Category> {
    ensureAuthToken();
    const response = await categoryApiClient.patch<Category>(`/categories/${id}/move`, data);
    return response as unknown as Category;
  },

  /**
   * Cambiar estado de categoría (activar/desactivar)
   * PATCH /categories/:id/status
   * Requiere: admin
   */
  async toggleCategoryStatus(
    id: string,
    data: ToggleCategoryStatusDto
  ): Promise<StatusChangeResponse> {
    ensureAuthToken();
    const response = await categoryApiClient.patch<StatusChangeResponse>(
      `/categories/${id}/status`,
      data
    );
    return response as unknown as StatusChangeResponse;
  },

  /**
   * Reordenar múltiples categorías
   * PATCH /categories/reorder
   * Requiere: admin
   */
  async reorderCategories(data: BulkReorderCategoriesDto): Promise<ReorderResponse> {
    ensureAuthToken();
    const response = await categoryApiClient.patch<ReorderResponse>('/categories/reorder', data);
    return response as unknown as ReorderResponse;
  },

  /**
   * Eliminar categoría (soft delete por defecto)
   * DELETE /categories/:id
   * Requiere: admin
   */
  async deleteCategory(id: string, hard = false): Promise<DeleteCategoryResponse> {
    ensureAuthToken();
    const params = hard ? { hard: 'true' } : undefined;
    const response = await categoryApiClient.delete<DeleteCategoryResponse>(
      `/categories/${id}`,
      params
    );
    return response as unknown as DeleteCategoryResponse;
  },
};

/**
 * Actualizar token de autenticación
 */
export function setCategoryAuthToken(token: string) {
  categoryApiClient.setAuthToken(token);
}

/**
 * Remover token de autenticación
 */
export function removeCategoryAuthToken() {
  categoryApiClient.removeAuthToken();
}

export { categoryApiClient };
export default categoryApi;


