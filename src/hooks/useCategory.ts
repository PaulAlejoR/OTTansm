/**
 * Category Hooks
 * React Query hooks para gestión de categorías
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryService, categoryApi } from '@/services/category';
import type {
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryQueryDto,
  CategoryTreeQueryDto,
  PopularCategoriesQueryDto,
} from '@/types/category.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (params?: CategoryQueryDto) => [...categoryKeys.lists(), params] as const,
  tree: (params?: CategoryTreeQueryDto) => [...categoryKeys.all, 'tree', params] as const,
  popular: (params?: PopularCategoriesQueryDto) =>
    [...categoryKeys.all, 'popular', params] as const,
  stats: () => [...categoryKeys.all, 'stats'] as const,
  detail: (id: string) => [...categoryKeys.all, 'detail', id] as const,
  bySlug: (slug: string) => [...categoryKeys.all, 'slug', slug] as const,
  breadcrumb: (id: string) => [...categoryKeys.all, 'breadcrumb', id] as const,
  options: () => [...categoryKeys.all, 'options'] as const,
  children: (parentId: string) => [...categoryKeys.all, 'children', parentId] as const,
  admin: {
    all: () => [...categoryKeys.all, 'admin'] as const,
    list: (params?: CategoryQueryDto) => [...categoryKeys.admin.all(), 'list', params] as const,
  },
};

// ============================================================================
// CONSULTAS PÚBLICAS
// ============================================================================

/**
 * Hook para obtener lista paginada de categorías
 */
export function useCategories(params?: CategoryQueryDto) {
  return useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => categoryService.getCategories(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener árbol de categorías
 */
export function useCategoryTree(params?: CategoryTreeQueryDto) {
  return useQuery({
    queryKey: categoryKeys.tree(params),
    queryFn: () => categoryService.getCategoryTree(params),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener categorías populares
 */
export function usePopularCategories(params?: PopularCategoriesQueryDto) {
  return useQuery({
    queryKey: categoryKeys.popular(params),
    queryFn: () => categoryService.getPopularCategories(params),
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

/**
 * Hook para obtener estadísticas de categorías
 */
export function useCategoryStats() {
  return useQuery({
    queryKey: categoryKeys.stats(),
    queryFn: () => categoryService.getStats(),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener categoría por ID
 */
export function useCategory(id: string | undefined) {
  return useQuery({
    queryKey: categoryKeys.detail(id!),
    queryFn: () => categoryService.getCategoryById(id!),
    enabled: !!id,
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener categoría por slug
 */
export function useCategoryBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: categoryKeys.bySlug(slug!),
    queryFn: () => categoryService.getCategoryBySlug(slug!),
    enabled: !!slug,
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener breadcrumb de categoría
 */
export function useCategoryBreadcrumb(id: string | undefined) {
  return useQuery({
    queryKey: categoryKeys.breadcrumb(id!),
    queryFn: () => categoryService.getBreadcrumb(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener categorías como opciones (para selectores)
 */
export function useCategoryOptions() {
  return useQuery({
    queryKey: categoryKeys.options(),
    queryFn: () => categoryService.getCategoryOptions(),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener hijos de una categoría
 */
export function useCategoryChildren(parentId: string | undefined) {
  return useQuery({
    queryKey: categoryKeys.children(parentId!),
    queryFn: () => categoryService.getChildren(parentId!),
    enabled: !!parentId,
    staleTime: 1000 * 60, // 1 minuto
  });
}

// ============================================================================
// CONSULTAS ADMIN
// ============================================================================

/**
 * Hook para obtener todas las categorías (admin)
 */
export function useAdminCategories(params?: CategoryQueryDto) {
  return useQuery({
    queryKey: categoryKeys.admin.list(params),
    queryFn: () => categoryApi.getAllCategoriesAdmin(params),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener categoría por ID
 */
export function useCategoryById(id: string) {
  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => categoryApi.getCategoryById(id),
    staleTime: 1000 * 30, // 30 segundos
    enabled: !!id,
  });
}

// ============================================================================
// MUTACIONES
// ============================================================================

/**
 * Hook para crear categoría
 */
export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCategoryDto) => categoryService.createCategory(data),
    onSuccess: () => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

/**
 * Hook para crear múltiples categorías
 */
export function useCreateCategoriesBulk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (categories: CreateCategoryDto[]) =>
      categoryService.createCategoriesBulk({ categories }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

/**
 * Hook para actualizar categoría
 */
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategoryDto }) =>
      categoryService.updateCategory(id, data),
    onSuccess: (updatedCategory) => {
      // Actualizar caché de la categoría específica
      queryClient.setQueryData(categoryKeys.detail(updatedCategory.id), updatedCategory);
      // Invalidar listas y árbol
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
      queryClient.invalidateQueries({ queryKey: categoryKeys.tree() });
    },
  });
}

/**
 * Hook para mover categoría
 */
export function useMoveCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, newParentId }: { id: string; newParentId: string | null }) =>
      categoryService.moveCategory(id, newParentId),
    onSuccess: () => {
      // Invalidar árbol y breadcrumbs
      queryClient.invalidateQueries({ queryKey: categoryKeys.tree() });
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

/**
 * Hook para activar/desactivar categoría
 */
export function useToggleCategoryStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      isActive,
      applyToChildren = false,
    }: {
      id: string;
      isActive: boolean;
      applyToChildren?: boolean;
    }) => categoryService.toggleStatus(id, isActive, applyToChildren),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

/**
 * Hook para reordenar categorías
 */
export function useReorderCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (categories: { id: string; displayOrder: number }[]) =>
      categoryService.reorder(categories),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.tree() });
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() });
    },
  });
}

/**
 * Hook para eliminar categoría
 */
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, hard = false }: { id: string; hard?: boolean }) =>
      categoryService.deleteCategory(id, hard),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

// ============================================================================
// HOOKS COMPUESTOS
// ============================================================================

/**
 * Hook para página de categoría por ID
 */
export function useCategoryPageById(id: string) {
  const categoryQuery = useCategory(id);
  const categoryId = categoryQuery.data?.id;
  const breadcrumbQuery = useCategoryBreadcrumb(categoryId);
  const childrenQuery = useCategoryChildren(categoryId);

  return {
    category: categoryQuery.data,
    breadcrumb: breadcrumbQuery.data ?? [],
    children: childrenQuery.data ?? [],
    isLoading: categoryQuery.isLoading,
    isError: categoryQuery.isError,
    error: categoryQuery.error,
    isLoadingBreadcrumb: breadcrumbQuery.isLoading,
    isLoadingChildren: childrenQuery.isLoading,
  };
}

/**
 * Hook para navegación de categorías
 * Obtiene árbol completo y categorías populares
 */
export function useCategoryNavigation() {
  const treeQuery = useCategoryTree({ includeInactive: false });
  const popularQuery = usePopularCategories({ limit: 100 });

  return {
    tree: treeQuery.data ?? [],
    popular: popularQuery.data ?? [],
    isLoading: treeQuery.isLoading || popularQuery.isLoading,
    isError: treeQuery.isError || popularQuery.isError,
    refetch: () => {
      treeQuery.refetch();
      popularQuery.refetch();
    },
  };
}

/**
 * Hook para admin de categorías
 * Incluye stats y lista completa
 */
export function useCategoryAdmin(params?: CategoryQueryDto) {
  const categoriesQuery = useAdminCategories(params);
  const statsQuery = useCategoryStats();
  const treeQuery = useCategoryTree({ includeInactive: true });

  return {
    categories: categoriesQuery.data,
    stats: statsQuery.data,
    tree: treeQuery.data ?? [],
    isLoading: categoriesQuery.isLoading,
    isLoadingStats: statsQuery.isLoading,
    isLoadingTree: treeQuery.isLoading,
    isError: categoriesQuery.isError,
    refetch: () => {
      categoriesQuery.refetch();
      statsQuery.refetch();
      treeQuery.refetch();
    },
  };
}
