/**
 * Category Service Exports
 * Barrel exports para el módulo de categorías
 */

export {
  categoryApi,
  categoryApiClient,
  setCategoryAuthToken,
  removeCategoryAuthToken,
} from './category.api';
export { categoryService } from './category.service';

// Re-export types for convenience
export type {
  Category,
  CategorySummary,
  CategoryTreeNode,
  PopularCategory,
  CategoryBreadcrumb,
  CategoryStats,
  CategoryOption,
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
  CategorySortBy,
  SortOrder,
} from '@/types/category.types';
