// Category and Tag validation schemas
import { z } from 'zod/v3';

// Create category schema
export const createCategorySchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100),
  slug: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Solo letras minúsculas, números y guiones'),
  description: z.string().max(500).optional(),
  parentCategoryId: z.string().optional(),
  icon: z.string().optional(),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Color hexadecimal inválido')
    .optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

// Update category schema
export const updateCategorySchema = z.object({
  categoryId: z.string().min(1, 'ID de la categoría es requerido'),
  name: z.string().min(1).max(100).optional(),
  slug: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  description: z.string().max(500).optional(),
  parentCategoryId: z.string().optional(),
  icon: z.string().optional(),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

// Delete category schema
export const deleteCategorySchema = z.object({
  categoryId: z.string().min(1, 'ID de la categoría es requerido'),
  moveContentToCategoryId: z.string().optional(),
});

// Create tag schema
export const createTagSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50),
  slug: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Solo letras minúsculas, números y guiones'),
  description: z.string().max(200).optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().default(true),
});

// Update tag schema
export const updateTagSchema = z.object({
  tagId: z.string().min(1, 'ID de la etiqueta es requerido'),
  name: z.string().min(1).max(50).optional(),
  slug: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  description: z.string().max(200).optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().optional(),
});

// Delete tag schema
export const deleteTagSchema = z.object({
  tagId: z.string().min(1, 'ID de la etiqueta es requerido'),
});

// Merge tags schema
export const mergeTagsSchema = z.object({
  sourceTagIds: z.array(z.string()).min(2, 'Debe incluir al menos 2 etiquetas'),
  targetTagId: z.string().min(1, 'ID de la etiqueta destino es requerido'),
});

// Get categories schema
export const getCategoriesSchema = z.object({
  parentCategoryId: z.string().optional(),
  includeInactive: z.boolean().default(false),
  includeSubcategories: z.boolean().default(false),
  sortBy: z.enum(['name', 'order', 'videoCount', 'createdAt']).default('order'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

// Get tags schema
export const getTagsSchema = z.object({
  categoryId: z.string().optional(),
  search: z.string().optional(),
  includeInactive: z.boolean().default(false),
  sortBy: z.enum(['name', 'usage', 'createdAt']).default('name'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  limit: z.number().int().min(1).max(100).default(50),
});

// Get trending tags schema
export const getTrendingTagsSchema = z.object({
  period: z.enum(['day', 'week', 'month', 'year']).default('week'),
  categoryId: z.string().optional(),
  limit: z.number().int().min(1).max(50).default(20),
});

// Export types
export type CreateCategorySchema = z.infer<typeof createCategorySchema>;
export type UpdateCategorySchema = z.infer<typeof updateCategorySchema>;
export type DeleteCategorySchema = z.infer<typeof deleteCategorySchema>;
export type CreateTagSchema = z.infer<typeof createTagSchema>;
export type UpdateTagSchema = z.infer<typeof updateTagSchema>;
export type DeleteTagSchema = z.infer<typeof deleteTagSchema>;
export type MergeTagsSchema = z.infer<typeof mergeTagsSchema>;
export type GetCategoriesSchema = z.infer<typeof getCategoriesSchema>;
export type GetTagsSchema = z.infer<typeof getTagsSchema>;
export type GetTrendingTagsSchema = z.infer<typeof getTrendingTagsSchema>;
