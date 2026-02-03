/**
 * Category Types - TypeScript interfaces basadas en CATEGORY.md
 * Sistema de categorización jerárquica para contenido multimedia
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum CategorySortBy {
  NAME = 'name',
  DISPLAY_ORDER = 'displayOrder',
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  VIDEO_COUNT = 'videoCount',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

// ============================================================================
// DTOs (Data Transfer Objects) - Request Bodies
// ============================================================================

/**
 * DTO para crear una categoría
 */
export interface CreateCategoryDto {
  name: string;
  slug?: string;
  description?: string;
  parentId?: string;
  thumbnailUrl?: string;
  iconUrl?: string;
  displayOrder?: number;
  isActive?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

/**
 * DTO para crear categorías en bulk
 */
export interface BulkCreateCategoriesDto {
  categories: CreateCategoryDto[];
}

/**
 * DTO para actualizar una categoría
 */
export interface UpdateCategoryDto {
  name?: string;
  slug?: string;
  description?: string;
  parentId?: string;
  thumbnailUrl?: string;
  iconUrl?: string;
  displayOrder?: number;
  isActive?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

/**
 * DTO para mover una categoría
 */
export interface MoveCategoryDto {
  newParentId?: string | null;
}

/**
 * DTO para cambiar estado de categoría
 */
export interface ToggleCategoryStatusDto {
  isActive: boolean;
  applyToChildren?: boolean;
}

/**
 * DTO para reordenar una categoría
 */
export interface ReorderCategoryDto {
  id: string;
  displayOrder: number;
}

/**
 * DTO para reordenar múltiples categorías
 */
export interface BulkReorderCategoriesDto {
  categories: ReorderCategoryDto[];
}

/**
 * DTO para consulta de categorías
 */
export interface CategoryQueryDto {
  page?: number;
  limit?: number;
  sortBy?: CategorySortBy;
  sortOrder?: SortOrder;
  search?: string;
  parentId?: string;
  isActive?: boolean;
  includeDeleted?: boolean;
}

/**
 * DTO para consulta de árbol de categorías
 */
export interface CategoryTreeQueryDto {
  maxDepth?: number;
  includeInactive?: boolean;
  rootId?: string;
}

/**
 * DTO para categorías populares
 */
export interface PopularCategoriesQueryDto {
  limit?: number;
  includeInactive?: boolean;
}

// ============================================================================
// ENTIDADES / INTERFACES DE RESPUESTA
// ============================================================================

/**
 * Entidad de categoría completa
 */
export interface Category {
  id: string;
  parentId: string | null;
  name: string;
  slug: string;
  description: string | null;
  thumbnailUrl: string | null;
  iconUrl: string | null;
  displayOrder: number;
  isActive: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  metaKeywords: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;

  // Relaciones opcionales
  parent?: Category;
  children?: Category[];
  videoCount?: number;
}

/**
 * Categoría en formato de árbol (con hijos anidados)
 */
export interface CategoryTreeNode {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  iconUrl?: string | null;
  displayOrder: number;
  isActive: boolean;
  children: CategoryTreeNode[];
}

/**
 * Categoría popular (con contador de videos)
 */
export interface PopularCategory {
  id: string;
  name: string;
  slug: string;
  videoCount: number;
  thumbnailUrl: string | null;
  iconUrl?: string | null;
}

/**
 * Breadcrumb item
 */
export interface CategoryBreadcrumb {
  id: string;
  name: string;
  slug: string;
}

/**
 * Estadísticas de categorías
 */
export interface CategoryStats {
  total: number;
  active: number;
  inactive: number;
  withVideos: number;
  totalVideos: number;
  avgVideosPerCategory: number;
}

/**
 * Categoría resumida (para listados)
 */
export interface CategorySummary {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  thumbnailUrl: string | null;
  iconUrl: string | null;
  imageUrl?: string | null; // Alias for thumbnailUrl
  displayOrder: number;
  isActive: boolean;
  videoCount?: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Categoría para selector/dropdown
 */
export interface CategoryOption {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  depth: number;
  hasChildren: boolean;
}

// ============================================================================
// RESPUESTAS DE API
// ============================================================================

/**
 * Respuesta paginada de categorías
 */
export interface PaginatedCategoriesResponse {
  data: CategorySummary[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/**
 * Respuesta de creación bulk
 */
export interface BulkCreateResponse {
  created: number;
  categories: Category[];
}

/**
 * Respuesta de reordenamiento
 */
export interface ReorderResponse {
  updated: number;
  categories: Category[];
}

/**
 * Respuesta de cambio de estado
 */
export interface StatusChangeResponse {
  id: string;
  isActive: boolean;
  childrenUpdated?: number;
}

/**
 * Respuesta de eliminación
 */
export interface DeleteCategoryResponse {
  id: string;
  message: string;
  permanent: boolean;
}

// ============================================================================
// TIPOS AUXILIARES
// ============================================================================

/**
 * Filtros activos de categoría
 */
export interface ActiveCategoryFilters {
  search?: string;
  parentId?: string;
  isActive?: boolean;
}

/**
 * Opciones de ordenamiento
 */
export type CategorySortOption = {
  label: string;
  value: CategorySortBy;
  order: SortOrder;
};

/**
 * Estado de navegación de categorías
 */
export interface CategoryNavigationState {
  currentCategory: Category | null;
  breadcrumbs: CategoryBreadcrumb[];
  children: CategorySummary[];
}
