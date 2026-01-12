# 📁 Category Module

Sistema de categorización jerárquica para organizar contenido multimedia (videos, streams, etc.) en
una estructura de árbol.

## 📑 Tabla de Contenidos

- [Modelo de Prisma](#modelo-de-prisma)
- [Rutas de la API](#rutas-de-la-api)
  - [Rutas Públicas](#rutas-públicas)
  - [Rutas de Administración](#rutas-de-administración)
- [DTOs (Modelos TypeScript)](#dtos-modelos-typescript)
  - [Create DTOs](#create-dtos)
  - [Update DTOs](#update-dtos)
  - [Query DTOs](#query-dtos)
- [Entidades](#entidades)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## 🗄️ Modelo de Prisma

```prisma
model Category {
  // Primary key
  id String @id @default(uuid()) @db.Uuid

  // Parent category for hierarchy
  parentId String? @map("parent_id") @db.Uuid

  // Category information
  name        String  @unique @db.VarChar(100)
  slug        String  @unique @db.VarChar(100)
  description String? @db.Text

  // Media
  thumbnailUrl String? @map("thumbnail_url") @db.VarChar(500)
  iconUrl      String? @map("icon_url") @db.VarChar(500)

  // Display ordering
  displayOrder Int @default(0) @map("display_order")

  // Status
  isActive Boolean @default(true) @map("is_active")

  // SEO
  metaTitle       String? @map("meta_title") @db.VarChar(255)
  metaDescription String? @map("meta_description") @db.Text
  metaKeywords    String? @map("meta_keywords") @db.VarChar(500)

  // Audit timestamps
  createdAt DateTime  @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt DateTime  @updatedAt @map("updated_at") @db.Timestamptz(6)
  deletedAt DateTime? @map("deleted_at") @db.Timestamptz(6)

  // Relations (self-referencing hierarchy)
  parent   Category?  @relation("CategoryHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children Category[] @relation("CategoryHierarchy")
  videos   Video[]
  streams  Stream[]

  // Indexes
  @@index([parentId], name: "idx_categories_parent_id")
  @@index([slug], name: "idx_categories_slug")
  @@index([isActive], name: "idx_categories_is_active")
  @@index([displayOrder], name: "idx_categories_display_order")

  @@map("categories")
}
```

### Características del Modelo

- **Jerarquía**: Soporta categorías anidadas usando `parentId` (self-referencing)
- **Slugs únicos**: Para URLs amigables y SEO
- **Soft Delete**: Campo `deletedAt` para eliminación suave
- **Ordenamiento**: Campo `displayOrder` para control de visualización
- **SEO**: Campos meta para optimización de motores de búsqueda
- **Relaciones**: Vinculado a videos y streams

---

## 🌐 Rutas de la API

Base URL: `http://localhost:4000/api/categories`

### 📂 Rutas Públicas

Rutas accesibles sin autenticación.

#### 1. Listar Categorías Activas

```
GET /categories
GET /categories?page=1&limit=20
```

**Descripción**: Obtiene todas las categorías activas con paginación opcional.

**Query Params**:

- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Elementos por página (default: 20)
- `sortBy` (opcional): Campo de ordenamiento (name, displayOrder, createdAt, etc.)
- `sortOrder` (opcional): asc | desc
- `search` (opcional): Búsqueda por nombre o descripción
- `parentId` (opcional): Filtrar por categoría padre

**Response**: `200 OK`

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Tecnología",
      "slug": "tecnologia",
      "description": "Videos sobre tecnología",
      "thumbnailUrl": "https://...",
      "iconUrl": "https://...",
      "displayOrder": 1,
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "total": 50,
    "page": 1,
    "limit": 20,
    "totalPages": 3
  }
}
```

---

#### 2. Obtener Árbol Jerárquico

```
GET /categories/tree
GET /categories/tree?maxDepth=2
```

**Descripción**: Obtiene la estructura jerárquica completa de categorías en formato árbol.

**Query Params**:

- `maxDepth` (opcional): Profundidad máxima del árbol (default: ilimitado)
- `includeInactive` (opcional): Incluir categorías inactivas (default: false)

**Response**: `200 OK`

```json
[
  {
    "id": "uuid-1",
    "name": "Tecnología",
    "slug": "tecnologia",
    "children": [
      {
        "id": "uuid-2",
        "name": "Programación",
        "slug": "programacion",
        "children": []
      },
      {
        "id": "uuid-3",
        "name": "Hardware",
        "slug": "hardware",
        "children": []
      }
    ]
  }
]
```

---

#### 3. Categorías Populares

```
GET /categories/popular
GET /categories/popular?limit=10
```

**Descripción**: Obtiene las categorías más populares basadas en el número de videos.

**Query Params**:

- `limit` (opcional): Número de categorías (default: 10, max: 50)

**Response**: `200 OK`

```json
[
  {
    "id": "uuid",
    "name": "Gaming",
    "slug": "gaming",
    "videoCount": 1500,
    "thumbnailUrl": "https://..."
  }
]
```

---

#### 4. Estadísticas de Categorías

```
GET /categories/stats
```

**Descripción**: Obtiene estadísticas generales de las categorías.

**Response**: `200 OK`

```json
{
  "total": 50,
  "active": 45,
  "inactive": 5,
  "withVideos": 40,
  "totalVideos": 10000,
  "avgVideosPerCategory": 250
}
```

---

#### 5. Buscar por Slug

```
GET /categories/slug/:slug
```

**Descripción**: Obtiene una categoría específica por su slug.

**Params**:

- `slug`: Slug de la categoría (ej: "tecnologia")

**Response**: `200 OK`

```json
{
  "id": "uuid",
  "name": "Tecnología",
  "slug": "tecnologia",
  "description": "Videos sobre tecnología",
  "thumbnailUrl": "https://...",
  "parentId": null,
  "displayOrder": 1,
  "isActive": true,
  "videoCount": 500,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

**Errors**:

- `404 Not Found`: Categoría no existe

---

#### 6. Buscar por ID

```
GET /categories/:id
```

**Descripción**: Obtiene una categoría específica por su UUID.

**Params**:

- `id`: UUID de la categoría

**Response**: `200 OK` (igual que búsqueda por slug)

**Errors**:

- `400 Bad Request`: UUID inválido
- `404 Not Found`: Categoría no existe

---

#### 7. Obtener Breadcrumb

```
GET /categories/:id/breadcrumb
```

**Descripción**: Obtiene la ruta completa desde la raíz hasta la categoría especificada.

**Params**:

- `id`: UUID de la categoría

**Response**: `200 OK`

```json
[
  {
    "id": "uuid-1",
    "name": "Entretenimiento",
    "slug": "entretenimiento"
  },
  {
    "id": "uuid-2",
    "name": "Música",
    "slug": "musica"
  },
  {
    "id": "uuid-3",
    "name": "Rock",
    "slug": "rock"
  }
]
```

---

### 🔐 Rutas de Administración

Rutas que requieren autenticación con rol `admin` o `moderator`.

**Headers requeridos**:

```
Authorization: Bearer <access_token>
```

---

#### 8. Listar Todas las Categorías (Admin)

```
GET /categories/admin/all
```

**Descripción**: Obtiene todas las categorías, incluyendo las inactivas y eliminadas.

**Roles**: `admin`, `moderator`

**Query Params**: Igual que la ruta pública de listado

**Response**: `200 OK` (igual que listado público pero incluye inactivas)

---

#### 9. Crear Categoría

```
POST /categories
```

**Descripción**: Crea una nueva categoría.

**Roles**: `admin`

**Body**:

```json
{
  "name": "Nueva Categoría",
  "slug": "nueva-categoria",
  "description": "Descripción de la categoría",
  "parentId": "uuid-parent",
  "thumbnailUrl": "https://...",
  "iconUrl": "https://...",
  "displayOrder": 10,
  "isActive": true,
  "metaTitle": "Nueva Categoría - Videos",
  "metaDescription": "Los mejores videos de...",
  "metaKeywords": "videos, contenido, streaming"
}
```

**Campos Requeridos**:

- `name`: Nombre de la categoría (2-100 caracteres)

**Campos Opcionales**:

- `slug`: Se genera automáticamente del nombre si no se proporciona
- `description`: Descripción de la categoría
- `parentId`: UUID de la categoría padre (null = raíz)
- `thumbnailUrl`: URL de la miniatura
- `iconUrl`: URL del ícono
- `displayOrder`: Orden de visualización (default: 0)
- `isActive`: Estado activo (default: true)
- `metaTitle`: Título SEO
- `metaDescription`: Descripción SEO
- `metaKeywords`: Palabras clave SEO

**Response**: `201 Created`

```json
{
  "id": "new-uuid",
  "name": "Nueva Categoría",
  "slug": "nueva-categoria",
  ...
}
```

**Errors**:

- `400 Bad Request`: Datos inválidos
- `409 Conflict`: Categoría con ese nombre o slug ya existe

---

#### 10. Crear Categorías en Bulk

```
POST /categories/bulk
```

**Descripción**: Crea múltiples categorías en una sola operación.

**Roles**: `admin`

**Body**:

```json
{
  "categories": [
    {
      "name": "Categoría 1",
      "description": "Descripción 1"
    },
    {
      "name": "Categoría 2",
      "parentId": "uuid-parent",
      "displayOrder": 5
    }
  ]
}
```

**Response**: `201 Created`

```json
{
  "created": 2,
  "categories": [
    {
      "id": "uuid-1",
      "name": "Categoría 1",
      ...
    },
    {
      "id": "uuid-2",
      "name": "Categoría 2",
      ...
    }
  ]
}
```

---

#### 11. Actualizar Categoría

```
PUT /categories/:id
```

**Descripción**: Actualiza una categoría existente.

**Roles**: `admin`

**Params**:

- `id`: UUID de la categoría

**Body**: Todos los campos son opcionales (igual que CreateCategoryDto)

**Response**: `200 OK`

```json
{
  "id": "uuid",
  "name": "Nombre Actualizado",
  ...
}
```

**Errors**:

- `404 Not Found`: Categoría no existe
- `409 Conflict`: Conflicto con nombre o slug

---

#### 12. Mover Categoría

```
PATCH /categories/:id/move
```

**Descripción**: Mueve una categoría a un nuevo padre o a la raíz.

**Roles**: `admin`

**Params**:

- `id`: UUID de la categoría a mover

**Body**:

```json
{
  "newParentId": "uuid-new-parent"
}
```

Para mover a la raíz:

```json
{
  "newParentId": null
}
```

**Response**: `200 OK`

```json
{
  "id": "uuid",
  "parentId": "uuid-new-parent",
  ...
}
```

**Errors**:

- `400 Bad Request`: No se puede mover una categoría a sí misma o a sus hijos
- `404 Not Found`: Categoría no existe

---

#### 13. Cambiar Estado

```
PATCH /categories/:id/status
```

**Descripción**: Activa o desactiva una categoría.

**Roles**: `admin`

**Params**:

- `id`: UUID de la categoría

**Body**:

```json
{
  "isActive": false,
  "applyToChildren": true
}
```

**Campos**:

- `isActive`: Nuevo estado (true/false)
- `applyToChildren` (opcional): Aplicar también a categorías hijas (default: false)

**Response**: `200 OK`

```json
{
  "id": "uuid",
  "isActive": false,
  "childrenUpdated": 5
}
```

---

#### 14. Reordenar Categorías

```
PATCH /categories/reorder
```

**Descripción**: Actualiza el orden de visualización de múltiples categorías.

**Roles**: `admin`

**Body**:

```json
{
  "categories": [
    {
      "id": "uuid-1",
      "displayOrder": 1
    },
    {
      "id": "uuid-2",
      "displayOrder": 2
    },
    {
      "id": "uuid-3",
      "displayOrder": 3
    }
  ]
}
```

**Response**: `200 OK`

```json
{
  "updated": 3,
  "categories": [...]
}
```

---

#### 15. Eliminar Categoría

```
DELETE /categories/:id
DELETE /categories/:id?hard=true
```

**Descripción**: Elimina una categoría (soft delete por defecto).

**Roles**: `admin`

**Params**:

- `id`: UUID de la categoría

**Query Params**:

- `hard` (opcional): true = eliminación permanente, false = soft delete (default: false)

**Response**: `200 OK`

```json
{
  "id": "uuid",
  "message": "Category deleted successfully",
  "permanent": false
}
```

**Errors**:

- `400 Bad Request`: No se puede eliminar categoría con hijos o videos asociados
- `404 Not Found`: Categoría no existe

---

## 📝 DTOs (Modelos TypeScript)

### Create DTOs

#### CreateCategoryDto

```typescript
export class CreateCategoryDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsOptional()
  @IsUUID()
  parentId?: string;

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  thumbnailUrl?: string;

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  iconUrl?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  displayOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  metaTitle?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  metaDescription?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  metaKeywords?: string;
}
```

#### BulkCreateCategoriesDto

```typescript
export class BulkCreateCategoriesDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCategoryDto)
  categories: CreateCategoryDto[];
}
```

---

### Update DTOs

#### UpdateCategoryDto

```typescript
export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
```

Todos los campos de `CreateCategoryDto` son opcionales.

#### MoveCategoryDto

```typescript
export class MoveCategoryDto {
  @IsOptional()
  @IsUUID()
  newParentId?: string;
}
```

#### ToggleCategoryStatusDto

```typescript
export class ToggleCategoryStatusDto {
  @IsBoolean()
  isActive: boolean;

  @IsOptional()
  @IsBoolean()
  applyToChildren?: boolean;
}
```

#### ReorderCategoryDto

```typescript
export class ReorderCategoryDto {
  @IsUUID()
  id: string;

  @IsInt()
  @Min(0)
  displayOrder: number;
}
```

#### BulkReorderCategoriesDto

```typescript
export class BulkReorderCategoriesDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReorderCategoryDto)
  categories: ReorderCategoryDto[];
}
```

---

### Query DTOs

#### CategoryQueryDto

```typescript
export class CategoryQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @IsOptional()
  @IsEnum(CategorySortBy)
  sortBy?: CategorySortBy = CategorySortBy.DISPLAY_ORDER;

  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.ASC;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsUUID()
  parentId?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  includeDeleted?: boolean;
}
```

#### CategoryTreeQueryDto

```typescript
export class CategoryTreeQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10)
  maxDepth?: number;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  includeInactive?: boolean = false;

  @IsOptional()
  @IsUUID()
  rootId?: string;
}
```

#### PopularCategoriesQueryDto

```typescript
export class PopularCategoriesQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  includeInactive?: boolean = false;
}
```

---

## 🏗️ Entidades

### CategoryEntity

```typescript
export class CategoryEntity {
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
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  // Relations
  parent?: CategoryEntity;
  children?: CategoryEntity[];
  videoCount?: number;
}
```

---

## 💡 Ejemplos de Uso

### Ejemplo 1: Crear estructura jerárquica

```bash
# 1. Crear categoría raíz
curl -X POST http://localhost:4000/api/categories \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Entretenimiento",
    "description": "Categoría principal de entretenimiento"
  }'

# Response: { "id": "uuid-root", ... }

# 2. Crear subcategorías
curl -X POST http://localhost:4000/api/categories/bulk \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "categories": [
      {
        "name": "Música",
        "parentId": "uuid-root",
        "displayOrder": 1
      },
      {
        "name": "Gaming",
        "parentId": "uuid-root",
        "displayOrder": 2
      }
    ]
  }'
```

### Ejemplo 2: Obtener árbol jerárquico

```bash
curl http://localhost:4000/api/categories/tree?maxDepth=3
```

### Ejemplo 3: Reordenar categorías

```bash
curl -X PATCH http://localhost:4000/api/categories/reorder \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "categories": [
      { "id": "uuid-1", "displayOrder": 1 },
      { "id": "uuid-2", "displayOrder": 2 },
      { "id": "uuid-3", "displayOrder": 3 }
    ]
  }'
```

### Ejemplo 4: Buscar y filtrar

```bash
# Buscar por nombre
curl "http://localhost:4000/api/categories?search=tech&sortBy=name"

# Obtener categorías de un padre específico
curl "http://localhost:4000/api/categories?parentId=uuid-parent"

# Paginación
curl "http://localhost:4000/api/categories?page=2&limit=10"
```

### Ejemplo 5: Mover categoría

```bash
# Mover a nuevo padre
curl -X PATCH http://localhost:4000/api/categories/uuid-category/move \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{ "newParentId": "uuid-new-parent" }'

# Mover a raíz
curl -X PATCH http://localhost:4000/api/categories/uuid-category/move \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{ "newParentId": null }'
```

### Ejemplo 6: Desactivar categoría y sus hijos

```bash
curl -X PATCH http://localhost:4000/api/categories/uuid/status \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "isActive": false,
    "applyToChildren": true
  }'
```

---

## 🔍 Validaciones

### Validaciones de Slug

- Solo letras minúsculas, números y guiones
- No puede empezar ni terminar con guion
- Patrón: `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`

### Validaciones de Jerarquía

- No se puede mover una categoría a sí misma
- No se puede mover una categoría a uno de sus descendientes
- No se puede eliminar una categoría con hijos o videos asociados

### Validaciones de Nombre

- Longitud: 2-100 caracteres
- Debe ser único en la base de datos

---

## 🧪 Testing

Script de prueba disponible en: `script/test-category-routes.ps1`

```powershell
# Ejecutar todas las pruebas
.\test-category-routes.ps1 -AutoLogin -Password "password123"

# Con token manual
.\test-category-routes.ps1 -Token "your-jwt-token"
```

---

## 📊 Índices de Base de Datos

- `idx_categories_parent_id`: Optimiza consultas jerárquicas
- `idx_categories_slug`: Búsqueda rápida por slug
- `idx_categories_is_active`: Filtrado por estado
- `idx_categories_display_order`: Ordenamiento eficiente

---

## 🔒 Permisos

| Ruta          | Público | User | Creator | Moderator | Admin |
| ------------- | ------- | ---- | ------- | --------- | ----- |
| GET (public)  | ✅      | ✅   | ✅      | ✅        | ✅    |
| GET admin/all | ❌      | ❌   | ❌      | ✅        | ✅    |
| POST          | ❌      | ❌   | ❌      | ❌        | ✅    |
| PUT           | ❌      | ❌   | ❌      | ❌        | ✅    |
| PATCH         | ❌      | ❌   | ❌      | ❌        | ✅    |
| DELETE        | ❌      | ❌   | ❌      | ❌        | ✅    |

---

## 🚀 Mejoras Futuras

- [ ] Cache de árbol jerárquico con Redis
- [ ] Soporte para categorías multi-idioma
- [ ] Sistema de sugerencias automáticas
- [ ] Analytics por categoría
- [ ] Importación/exportación masiva
- [ ] Validación de ciclos en jerarquía
- [ ] Historial de cambios (audit log)

---

**Última actualización**: 12 de enero de 2026
