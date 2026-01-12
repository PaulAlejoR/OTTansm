# Módulo de Categorías

Sistema completo de gestión de categorías para la plataforma OTT Gremlins.

## 📁 Estructura del Módulo

```
src/
├── types/
│   └── category.types.ts          # Tipos TypeScript completos
├── services/
│   └── category/
│       ├── category.api.ts        # Cliente API
│       ├── category.service.ts    # Capa de servicio con caché
│       └── index.ts               # Barrel exports
├── hooks/
│   └── useCategory.ts             # React Query hooks
├── components/
│   └── features/
│       └── category/
│           ├── CategoryCard/      # Tarjeta de categoría
│           ├── CategoryGrid/      # Grid de categorías
│           ├── CategoryTree/      # Árbol jerárquico
│           ├── CategoryNav/       # Navegación horizontal
│           ├── CategoryBreadcrumb/ # Migas de pan
│           └── index.ts           # Exports
└── app/
    ├── categories/
    │   ├── page.tsx               # Lista de categorías
    │   ├── [slug]/
    │   │   └── page.tsx           # Detalle de categoría
    │   └── layout.tsx             # Layout
    └── admin/
        └── categories/
            └── page.tsx           # Admin de categorías
```

## 🎯 Características

### API Cliente (`category.api.ts`)

- ✅ Rutas públicas (getCategories, getCategoryTree, getPopularCategories, etc.)
- ✅ Rutas admin (crear, actualizar, mover, reordenar, eliminar)
- ✅ Manejo de query params
- ✅ TypeScript completamente tipado

### Servicio de Negocio (`category.service.ts`)

- ✅ Caché en memoria con TTL configurable
- ✅ Invalidación inteligente de caché
- ✅ Utilidades (flatten tree, generate slug, find in tree, etc.)
- ✅ Operaciones complejas simplificadas

### React Query Hooks (`useCategory.ts`)

- ✅ Hooks de consulta (useCategories, useCategoryTree, usePopularCategories, etc.)
- ✅ Hooks de mutación (useCreateCategory, useUpdateCategory, useDeleteCategory, etc.)
- ✅ Hooks compuestos (useCategoryPage, useCategoryNavigation, useCategoryAdmin)
- ✅ Query keys organizados
- ✅ Optimistic updates y cache updates

### Componentes

#### CategoryCard

Tarjeta individual de categoría con 3 variantes:

- `default`: Tarjeta estándar con thumbnail
- `compact`: Versión compacta para listas
- `featured`: Destacada con overlay de imagen

```tsx
<CategoryCard category={category} variant="default" showCount={true} showIcon={true} />
```

#### CategoryGrid

Grid responsivo de categorías:

- Columnas configurables (2-6)
- Gap configurable (sm, md, lg)
- Skeleton loading incluido

```tsx
<CategoryGrid
  categories={categories}
  columns={4}
  gap="md"
  showCount={true}
  onCategoryClick={(cat) => console.log(cat)}
/>
```

#### CategoryTree

Árbol jerárquico navegable:

- Expandible/colapsable
- Selección de nodos
- Profundidad máxima configurable
- Iconos personalizados

```tsx
<CategoryTree
  tree={tree}
  selectedId="category-id"
  onSelect={(node) => console.log(node)}
  collapsible={true}
  maxDepth={10}
/>
```

#### CategoryNav

Navegación horizontal con scroll:

- 3 variantes (default, pills, underline)
- Flechas de scroll automáticas
- Opción "Todas" configurable

```tsx
<CategoryNav categories={categories} selectedSlug="slug" variant="pills" showIcons={true} />
```

#### CategoryBreadcrumb

Migas de pan para navegación:

- Inicio personalizable
- Separador configurable
- Skeleton loading

```tsx
<CategoryBreadcrumb items={breadcrumb} showHome={true} homeLabel="Inicio" />
```

## 📄 Páginas

### `/categories`

Lista de todas las categorías:

- Navegación de categorías populares
- Grid de todas las categorías
- Server-side rendering
- Metadata SEO

### `/categories/[slug]`

Detalle de categoría:

- Breadcrumb de navegación
- Info de categoría con thumbnail
- Subcategorías si existen
- Grid de videos de la categoría
- Paginación
- Metadata dinámica

### `/admin/categories`

Panel de administración:

- Vista de árbol y grid
- Estadísticas (total, activas, inactivas, con videos)
- Crear categoría
- Editar/eliminar categoría
- Activar/desactivar categoría
- Panel de acciones rápidas

## 🚀 Uso Rápido

### Obtener categorías

```tsx
'use client';

import { useCategories } from '@/hooks/useCategory';
import { CategoryGrid } from '@/components/features/category';

export function CategoriesComponent() {
  const { data, isLoading } = useCategories({ page: 1, limit: 20 });

  if (isLoading) return <div>Cargando...</div>;

  return <CategoryGrid categories={data?.data || []} />;
}
```

### Crear categoría

```tsx
'use client';

import { useCreateCategory } from '@/hooks/useCategory';

export function CreateCategoryForm() {
  const createMutation = useCreateCategory();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync({
      name: 'Nueva Categoría',
      description: 'Descripción',
    });
  };

  return <form onSubmit={handleSubmit}>{/* form fields */}</form>;
}
```

### Árbol de categorías

```tsx
import { categoryService } from '@/services/category';
import { CategoryTree } from '@/components/features/category';

export default async function Page() {
  const tree = await categoryService.getCategoryTree();

  return <CategoryTree tree={tree} />;
}
```

## 🔧 Configuración

### Caché TTL

Modificar en `category.service.ts`:

```typescript
const CACHE_TTL = {
  TREE: 5 * 60 * 1000, // 5 minutos
  POPULAR: 2 * 60 * 1000, // 2 minutos
  STATS: 5 * 60 * 1000, // 5 minutos
  CATEGORY: 1 * 60 * 1000, // 1 minuto
  BREADCRUMB: 5 * 60 * 1000, // 5 minutos
};
```

### Stale time de React Query

Modificar en `useCategory.ts`:

```typescript
staleTime: 1000 * 60, // 1 minuto
```

## 🔌 Endpoints Backend

### Públicos

- `GET /api/categories` - Lista paginada
- `GET /api/categories/tree` - Árbol jerárquico
- `GET /api/categories/popular` - Categorías populares
- `GET /api/categories/stats` - Estadísticas
- `GET /api/categories/slug/:slug` - Por slug
- `GET /api/categories/:id` - Por ID
- `GET /api/categories/:id/breadcrumb` - Breadcrumb

### Admin (requieren autenticación)

- `GET /api/admin/categories` - Todas (incluye inactivas)
- `POST /api/admin/categories` - Crear
- `POST /api/admin/categories/bulk` - Crear múltiples
- `PATCH /api/admin/categories/:id` - Actualizar
- `PATCH /api/admin/categories/:id/move` - Mover
- `PATCH /api/admin/categories/:id/status` - Cambiar estado
- `POST /api/admin/categories/reorder` - Reordenar
- `DELETE /api/admin/categories/:id` - Eliminar

## 📊 Tipos Principales

### Category

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  thumbnailUrl?: string;
  iconUrl?: string;
  isActive: boolean;
  displayOrder: number;
  videoCount: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### CategoryTreeNode

```typescript
interface CategoryTreeNode {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string;
  videoCount?: number;
  children: CategoryTreeNode[];
}
```

## 🎨 Estilos

Todos los componentes usan:

- Tailwind CSS para estilos
- `cn()` utility para clases condicionales
- Variables CSS de tema (primary-_, gray-_)
- Responsive design incluido
- Dark mode por defecto

## 🧪 Testing

TODO: Agregar tests unitarios y de integración

## 📝 Notas

- El backend de categorías retorna datos **directamente** (sin wrapper ApiResponse)
- El caché se invalida automáticamente en mutaciones
- Los componentes tienen skeletons de loading incluidos
- Todas las páginas son SSR por defecto
- Admin requiere autenticación (agregar guard si no existe)

## 🔜 Mejoras Futuras

- [ ] Drag & drop para reordenar en admin
- [ ] Búsqueda de categorías
- [ ] Filtros avanzados
- [ ] Exportación de categorías
- [ ] Importación masiva
- [ ] Tests unitarios
- [ ] Tests E2E
- [ ] Modo claro (light mode)
