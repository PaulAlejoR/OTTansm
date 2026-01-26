/**
 * Admin Categories Page - Gestión de categorías
 * Route: /admin/categories
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  useAdminCategories,
  useCategoryTree,
  useCategoryStats,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useToggleCategoryStatus,
} from '@/hooks/useCategory';
import { CategoryTree, CategoryGrid } from '@/components/features/category';
import type { Category, CreateCategoryDto } from '@/types/category.types';
import { BadgePlus, Video } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [view, setView] = useState<'grid' | 'tree'>('tree');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Queries
  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useAdminCategories();
  const { data: tree = [], isLoading: isLoadingTree } = useCategoryTree();
  const { data: stats, isLoading: isLoadingStats } = useCategoryStats();

  // Mutations
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();
  const toggleStatusMutation = useToggleCategoryStatus();

  const handleCreateCategory = async (data: CreateCategoryDto) => {
    try {
      await createMutation.mutateAsync(data);
      setShowCreateModal(false);
      alert('Categoría creada exitosamente');
    } catch (error: unknown) {
      console.error('Error creating category:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al crear categoría';
      alert(errorMessage);
    }
  };

  const handleToggleStatus = async (id: string, isActive: boolean) => {
    if (!confirm(`¿Deseas ${isActive ? 'activar' : 'desactivar'} esta categoría?`)) {
      return;
    }

    try {
      await toggleStatusMutation.mutateAsync({ id, isActive });
      alert('Estado actualizado exitosamente');
    } catch (error: unknown) {
      console.error('Error toggling status:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al actualizar estado';
      alert(errorMessage);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) {
      return;
    }

    try {
      await deleteMutation.mutateAsync({ id, hard: false });
      alert('Categoría eliminada exitosamente');
    } catch (error: unknown) {
      console.error('Error deleting category:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al eliminar categoría';
      alert(errorMessage);
    }
  };

  const isLoading = isLoadingCategories || isLoadingTree || isLoadingStats;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-white">Gestión de Categorías</h1>
            <p className="text-gray-400">Administra las categorías del sistema</p>
          </div>

          <Link
            href="/admin/contenido/categorias/crear"
            className="hover:bg-primary-700 flex items-center gap-2 rounded-lg bg-indigo-500 px-3 py-2 text-white transition-colors"
          >
            <BadgePlus className="w-5 text-white" />
            Nueva Categoría
          </Link>
        </div>
      </header>

      {/* Stats */}
      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Total</p>
          <p className="text-2xl font-bold text-white">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              (stats?.total ?? 0)
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Activas</p>
          <p className="text-2xl font-bold text-green-400">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              (stats?.active ?? 0)
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Inactivas</p>
          <p className="text-2xl font-bold text-red-400">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              (stats?.inactive ?? 0)
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Con Videos</p>
          <p className="text-primary-400 text-2xl font-bold">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              (stats?.withVideos ?? 0)
            )}
          </p>
        </div>
      </section>

      {/* View Toggle */}
      <div className="mb-6 flex items-center gap-2">
        <button
          onClick={() => setView('tree')}
          className={`rounded-lg px-4 py-2 transition-colors ${
            view === 'tree'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          Vista de Árbol
        </button>
        <button
          onClick={() => setView('grid')}
          className={`rounded-lg px-4 py-2 transition-colors ${
            view === 'grid'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          Vista de Grid
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="border-primary-500 h-12 w-12 animate-spin rounded-full border-b-2" />
        </div>
      ) : (
        <>
          {view === 'tree' ? (
            <div className="rounded-lg bg-gray-800 p-4">
              <CategoryTree
                tree={tree}
                selectedId={selectedCategory?.id}
                onSelect={(node) => setSelectedCategory(node as Category)}
                showVideoCount={true}
                showIcons={true}
                collapsible={true}
              />
            </div>
          ) : (
            categories && (
              <CategoryGrid
                categories={categories.data}
                columns={5}
                showCount={true}
                showIcon={true}
                onCategoryClick={(cat) => setSelectedCategory(cat as Category)}
              />
            )
          )}
        </>
      )}

      {/* Selected Category Actions */}
      {selectedCategory && (
        <div className="fixed right-8 bottom-8 min-w-[300px] rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">{selectedCategory.name}</h3>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleToggleStatus(selectedCategory.id, !selectedCategory.isActive)}
              className="w-full rounded bg-gray-700 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-600"
            >
              {selectedCategory.isActive ? 'Desactivar' : 'Activar'}
            </button>
            <Link
              href={`/admin/contenido/categorias/${selectedCategory.id}`}
              className="bg-primary-600 hover:bg-primary-700 block w-full rounded px-4 py-2 text-center text-sm text-white transition-colors"
            >
              Editar
            </Link>
            <button
              onClick={() => handleDelete(selectedCategory.id)}
              className="w-full rounded bg-red-600 px-4 py-2 text-sm text-white transition-colors hover:bg-red-700"
            >
              Eliminar
            </button>
          </div>
        </div>
      )}

      {/* Create Modal - Simplified */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-lg bg-gray-800 p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Nueva Categoría</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                handleCreateCategory({
                  name: formData.get('name') as string,
                  description: formData.get('description') as string,
                });
              }}
              className="space-y-4"
            >
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-300">Nombre *</label>
                <input
                  name="name"
                  type="text"
                  required
                  className="focus:ring-primary-500 w-full rounded-lg bg-gray-700 px-3 py-2 text-white outline-none focus:ring-2"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-300">Descripción</label>
                <textarea
                  name="description"
                  rows={3}
                  className="focus:ring-primary-500 w-full resize-none rounded-lg bg-gray-700 px-3 py-2 text-white outline-none focus:ring-2"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg bg-gray-700 px-4 py-2 text-white hover:bg-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="bg-primary-600 hover:bg-primary-700 rounded-lg px-4 py-2 text-white disabled:opacity-50"
                >
                  {createMutation.isPending ? 'Creando...' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
