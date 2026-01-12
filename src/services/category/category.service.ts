/**
 * Category Service
 * Capa de servicio de alto nivel para manejo de categorías
 * Incluye caché, utilidades y operaciones complejas
 */

import { categoryApi } from './category.api';
import type {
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
} from '@/types/category.types';

// ============================================================================
// CACHÉ SIMPLE EN MEMORIA
// ============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class SimpleCache {
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  set<T>(key: string, data: T, ttlMs: number = 60000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttlMs,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  invalidate(pattern?: string): void {
    if (!pattern) {
      this.cache.clear();
      return;
    }

    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

const cache = new SimpleCache();

// ============================================================================
// CONSTANTES
// ============================================================================

const CACHE_TTL = {
  TREE: 5 * 60 * 1000, // 5 minutos
  POPULAR: 2 * 60 * 1000, // 2 minutos
  STATS: 5 * 60 * 1000, // 5 minutos
  CATEGORY: 1 * 60 * 1000, // 1 minuto
  BREADCRUMB: 5 * 60 * 1000, // 5 minutos
};

// ============================================================================
// SERVICIO DE CATEGORÍAS
// ============================================================================

export const categoryService = {
  // ==========================================================================
  // CONSULTAS PÚBLICAS
  // ==========================================================================

  /**
   * Obtener categorías con paginación
   */
  async getCategories(params?: CategoryQueryDto): Promise<PaginatedCategoriesResponse> {
    return await categoryApi.getCategories(params);
  },

  /**
   * Obtener árbol de categorías (con caché)
   */
  async getCategoryTree(params?: CategoryTreeQueryDto): Promise<CategoryTreeNode[]> {
    const cacheKey = `tree:${JSON.stringify(params || {})}`;
    const cached = cache.get<CategoryTreeNode[]>(cacheKey);
    if (cached) return cached;

    const tree = await categoryApi.getCategoryTree(params);
    cache.set(cacheKey, tree, CACHE_TTL.TREE);
    return tree;
  },

  /**
   * Obtener categorías populares (con caché)
   */
  async getPopularCategories(params?: PopularCategoriesQueryDto): Promise<PopularCategory[]> {
    const cacheKey = `popular:${JSON.stringify(params || {})}`;
    const cached = cache.get<PopularCategory[]>(cacheKey);
    if (cached) return cached;

    const popular = await categoryApi.getPopularCategories(params);
    cache.set(cacheKey, popular, CACHE_TTL.POPULAR);
    return popular;
  },

  /**
   * Obtener estadísticas (con caché)
   */
  async getStats(): Promise<CategoryStats> {
    const cacheKey = 'stats';
    const cached = cache.get<CategoryStats>(cacheKey);
    if (cached) return cached;

    const stats = await categoryApi.getCategoryStats();
    cache.set(cacheKey, stats, CACHE_TTL.STATS);
    return stats;
  },

  /**
   * Obtener categoría por slug
   */
  async getCategoryBySlug(slug: string): Promise<Category> {
    const cacheKey = `slug:${slug}`;
    const cached = cache.get<Category>(cacheKey);
    if (cached) return cached;

    const category = await categoryApi.getCategoryBySlug(slug);
    cache.set(cacheKey, category, CACHE_TTL.CATEGORY);
    return category;
  },

  /**
   * Obtener categoría por ID
   */
  async getCategoryById(id: string): Promise<Category> {
    const cacheKey = `id:${id}`;
    const cached = cache.get<Category>(cacheKey);
    if (cached) return cached;

    const category = await categoryApi.getCategoryById(id);
    cache.set(cacheKey, category, CACHE_TTL.CATEGORY);
    return category;
  },

  /**
   * Obtener breadcrumb de categoría
   */
  async getBreadcrumb(id: string): Promise<CategoryBreadcrumb[]> {
    const cacheKey = `breadcrumb:${id}`;
    const cached = cache.get<CategoryBreadcrumb[]>(cacheKey);
    if (cached) return cached;

    const breadcrumb = await categoryApi.getCategoryBreadcrumb(id);
    cache.set(cacheKey, breadcrumb, CACHE_TTL.BREADCRUMB);
    return breadcrumb;
  },

  // ==========================================================================
  // OPERACIONES DE ADMINISTRACIÓN
  // ==========================================================================

  /**
   * Crear categoría
   */
  async createCategory(data: CreateCategoryDto): Promise<Category> {
    const category = await categoryApi.createCategory(data);
    cache.invalidate('tree');
    cache.invalidate('stats');
    cache.invalidate('popular');
    return category;
  },

  /**
   * Crear múltiples categorías
   */
  async createCategoriesBulk(data: BulkCreateCategoriesDto) {
    const result = await categoryApi.createCategoriesBulk(data);
    cache.invalidate(); // Invalidar todo
    return result;
  },

  /**
   * Actualizar categoría
   */
  async updateCategory(id: string, data: UpdateCategoryDto): Promise<Category> {
    const category = await categoryApi.updateCategory(id, data);
    cache.invalidate(`id:${id}`);
    cache.invalidate(`slug:`);
    cache.invalidate('tree');
    return category;
  },

  /**
   * Mover categoría
   */
  async moveCategory(id: string, newParentId: string | null): Promise<Category> {
    const category = await categoryApi.moveCategory(id, { newParentId });
    cache.invalidate('tree');
    cache.invalidate('breadcrumb');
    return category;
  },

  /**
   * Activar/desactivar categoría
   */
  async toggleStatus(id: string, isActive: boolean, applyToChildren = false) {
    const result = await categoryApi.toggleCategoryStatus(id, { isActive, applyToChildren });
    cache.invalidate();
    return result;
  },

  /**
   * Reordenar categorías
   */
  async reorder(categories: { id: string; displayOrder: number }[]) {
    const result = await categoryApi.reorderCategories({ categories });
    cache.invalidate('tree');
    return result;
  },

  /**
   * Eliminar categoría
   */
  async deleteCategory(id: string, hard = false) {
    const result = await categoryApi.deleteCategory(id, hard);
    cache.invalidate();
    return result;
  },

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Convertir árbol a lista plana con profundidad
   */
  flattenTree(
    tree: CategoryTreeNode[],
    depth = 0,
    result: CategoryOption[] = []
  ): CategoryOption[] {
    for (const node of tree) {
      result.push({
        id: node.id,
        name: node.name,
        slug: node.slug,
        parentId: null, // Se perdería en el flatten
        depth,
        hasChildren: node.children.length > 0,
      });

      if (node.children.length > 0) {
        this.flattenTree(node.children, depth + 1, result);
      }
    }
    return result;
  },

  /**
   * Obtener todas las categorías como opciones para selector
   */
  async getCategoryOptions(): Promise<CategoryOption[]> {
    const tree = await this.getCategoryTree();
    return this.flattenTree(tree);
  },

  /**
   * Obtener nombre de categoría formateado con profundidad
   * Ej: "── Subcategoría" o "──── Sub-subcategoría"
   */
  formatCategoryName(name: string, depth: number): string {
    if (depth === 0) return name;
    const indent = '──'.repeat(depth);
    return `${indent} ${name}`;
  },

  /**
   * Buscar categoría en árbol
   */
  findInTree(
    tree: CategoryTreeNode[],
    predicate: (node: CategoryTreeNode) => boolean
  ): CategoryTreeNode | null {
    for (const node of tree) {
      if (predicate(node)) return node;
      if (node.children.length > 0) {
        const found = this.findInTree(node.children, predicate);
        if (found) return found;
      }
    }
    return null;
  },

  /**
   * Obtener todos los IDs de una rama (categoría y sus descendientes)
   */
  getBranchIds(tree: CategoryTreeNode[], categoryId: string): string[] {
    const ids: string[] = [];

    const collectIds = (nodes: CategoryTreeNode[]): boolean => {
      for (const node of nodes) {
        if (node.id === categoryId) {
          // Encontrado: agregar este y todos sus descendientes
          const addAll = (n: CategoryTreeNode) => {
            ids.push(n.id);
            n.children.forEach(addAll);
          };
          addAll(node);
          return true;
        }
        if (collectIds(node.children)) return true;
      }
      return false;
    };

    collectIds(tree);
    return ids;
  },

  /**
   * Obtener categorías raíz (sin padre)
   */
  async getRootCategories(): Promise<CategorySummary[]> {
    const response = await categoryApi.getCategories({ parentId: undefined });
    return response.data.filter((cat) => !cat.thumbnailUrl); // O usar otro criterio
  },

  /**
   * Obtener hijos directos de una categoría
   */
  async getChildren(parentId: string): Promise<CategorySummary[]> {
    const response = await categoryApi.getCategories({ parentId });
    return response.data;
  },

  /**
   * Verificar si una categoría tiene hijos
   */
  async hasChildren(categoryId: string): Promise<boolean> {
    const children = await this.getChildren(categoryId);
    return children.length > 0;
  },

  /**
   * Limpiar caché manualmente
   */
  clearCache(): void {
    cache.invalidate();
  },

  /**
   * Generar slug a partir de nombre
   */
  generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remover acentos
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  },
};

export default categoryService;
