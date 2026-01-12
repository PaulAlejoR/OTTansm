/**
 * Category API Service
 * Conecta con el backend de categorías según CATEGORY.md
 * Base URL: http://localhost:4000/api
 */

import { ApiClient } from '@/lib/api/client';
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

    // Si no está, intentar desde auth-storage (Zustand)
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
      categoryApiClient.setAuthToken(token);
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
    return extractData(response);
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
    return extractData(response);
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
    return extractData(response);
  },

  /**
   * Obtener estadísticas de categorías
   * GET /categories/stats
   */
  async getCategoryStats(): Promise<CategoryStats> {
    return extractData(await categoryApiClient.get<CategoryStats>('/categories/stats'));
  },

  /**
   * Buscar categoría por slug
   * GET /categories/slug/:slug
   */
  async getCategoryBySlug(slug: string): Promise<Category> {
    return extractData(await categoryApiClient.get<Category>(`/categories/slug/${slug}`));
  },

  /**
   * Buscar categoría por ID
   * GET /categories/:id
   */
  async getCategoryById(id: string): Promise<Category> {
    return extractData(await categoryApiClient.get<Category>(`/categories/${id}`));
  },

  /**
   * Obtener breadcrumb de una categoría
   * GET /categories/:id/breadcrumb
   */
  async getCategoryBreadcrumb(id: string): Promise<CategoryBreadcrumb[]> {
    return extractData(
      await categoryApiClient.get<CategoryBreadcrumb[]>(`/categories/${id}/breadcrumb`)
    );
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
    return extractData(response);
  },

  /**
   * Crear nueva categoría
   * POST /categories
   * Requiere: admin
   */
  async createCategory(data: CreateCategoryDto): Promise<Category> {
    ensureAuthToken();
    return extractData(await categoryApiClient.post<Category>('/categories', data));
  },

  /**
   * Crear categorías en bulk
   * POST /categories/bulk
   * Requiere: admin
   */
  async createCategoriesBulk(data: BulkCreateCategoriesDto): Promise<BulkCreateResponse> {
    ensureAuthToken();
    return extractData(await categoryApiClient.post<BulkCreateResponse>('/categories/bulk', data));
  },

  /**
   * Actualizar categoría
   * PUT /categories/:id
   * Requiere: admin
   */
  async updateCategory(id: string, data: UpdateCategoryDto): Promise<Category> {
    ensureAuthToken();
    return extractData(await categoryApiClient.put<Category>(`/categories/${id}`, data));
  },

  /**
   * Mover categoría a nuevo padre
   * PATCH /categories/:id/move
   * Requiere: admin
   */
  async moveCategory(id: string, data: MoveCategoryDto): Promise<Category> {
    ensureAuthToken();
    return extractData(await categoryApiClient.patch<Category>(`/categories/${id}/move`, data));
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
    return extractData(
      await categoryApiClient.patch<StatusChangeResponse>(`/categories/${id}/status`, data)
    );
  },

  /**
   * Reordenar múltiples categorías
   * PATCH /categories/reorder
   * Requiere: admin
   */
  async reorderCategories(data: BulkReorderCategoriesDto): Promise<ReorderResponse> {
    ensureAuthToken();
    return extractData(await categoryApiClient.patch<ReorderResponse>('/categories/reorder', data));
  },

  /**
   * Eliminar categoría (soft delete por defecto)
   * DELETE /categories/:id
   * Requiere: admin
   */
  async deleteCategory(id: string, hard = false): Promise<DeleteCategoryResponse> {
    ensureAuthToken();
    const params = hard ? { hard: 'true' } : undefined;
    return extractData(
      await categoryApiClient.delete<DeleteCategoryResponse>(`/categories/${id}`, params)
    );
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
