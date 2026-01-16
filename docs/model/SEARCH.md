# Search Module

## Descripción General

El módulo Search proporciona capacidades de búsqueda avanzada para la plataforma OTT, incluyendo búsqueda full-text, autocompletado, búsqueda facetada, tendencias y descubrimiento de contenido personalizado. Diseñado para integrarse con Elasticsearch para búsquedas de alto rendimiento.

## Características Principales

- **Búsqueda Full-text**: Búsqueda en videos, canales, playlists y streams
- **Autocompletado**: Sugerencias en tiempo real mientras el usuario escribe
- **Búsqueda Facetada**: Filtros avanzados con agregaciones
- **Tendencias**: Términos de búsqueda populares por período
- **Descubrimiento**: Contenido personalizado, trending y recomendaciones
- **Historial**: Seguimiento del historial de búsquedas del usuario
- **Reindexación**: Administración del índice de búsqueda

---

## Enums

### SearchContentType

```typescript
enum SearchContentType {
  ALL = 'all',           // Todos los tipos de contenido
  VIDEO = 'video',       // Solo videos
  CHANNEL = 'channel',   // Solo canales
  PLAYLIST = 'playlist', // Solo playlists
  STREAM = 'stream',     // Solo streams en vivo
}
```

### SearchSortBy

```typescript
enum SearchSortBy {
  RELEVANCE = 'relevance', // Por relevancia (score)
  DATE = 'date',           // Por fecha de publicación
  VIEWS = 'views',         // Por número de vistas
  RATING = 'rating',       // Por calificación
  DURATION = 'duration',   // Por duración
  TITLE = 'title',         // Por título alfabético
}
```

### SearchSortOrder

```typescript
enum SearchSortOrder {
  ASC = 'asc',   // Ascendente
  DESC = 'desc', // Descendente
}
```

### DurationFilter

```typescript
enum DurationFilter {
  SHORT = 'short',   // < 4 minutos
  MEDIUM = 'medium', // 4-20 minutos
  LONG = 'long',     // > 20 minutos
}
```

### UploadDateFilter

```typescript
enum UploadDateFilter {
  TODAY = 'today',           // Hoy
  THIS_WEEK = 'this_week',   // Esta semana
  THIS_MONTH = 'this_month', // Este mes
  THIS_YEAR = 'this_year',   // Este año
}
```

### VideoQualityFilter

```typescript
enum VideoQualityFilter {
  HD = 'hd',           // 720p+
  FULL_HD = 'full_hd', // 1080p+
  UHD = 'uhd',         // 4K+
}
```

---

## DTOs

### Search Query DTOs

#### SearchQueryDto

```typescript
class SearchQueryDto {
  query: string;                    // Query de búsqueda, 1-500 caracteres (requerido)
  type?: SearchContentType;         // Tipo de contenido, default: ALL (opcional)
  page?: number;                    // Página, min 1, default: 1 (opcional)
  limit?: number;                   // Límite, 1-100, default: 20 (opcional)
  sortBy?: SearchSortBy;            // Campo de ordenación, default: RELEVANCE (opcional)
  sortOrder?: SearchSortOrder;      // Orden, default: DESC (opcional)
  categoryIds?: string[];           // UUIDs de categorías (opcional)
  channelIds?: string[];            // UUIDs de canales (opcional)
  tags?: string[];                  // Etiquetas a filtrar (opcional)
  language?: string;                // Código ISO 639-1, max 10 caracteres (opcional)
  duration?: DurationFilter;        // Filtro de duración (opcional)
  uploadDate?: UploadDateFilter;    // Filtro de fecha de subida (opcional)
  quality?: VideoQualityFilter;     // Filtro de calidad de video (opcional)
  includeAdult?: boolean;           // Incluir contenido adulto, default: false (opcional)
  premiumOnly?: boolean;            // Solo contenido premium, default: false (opcional)
  minViews?: number;                // Mínimo de vistas (opcional)
  minRating?: number;               // Calificación mínima, 0-5 (opcional)
  publishedAfter?: string;          // Fecha ISO 8601 (opcional)
  publishedBefore?: string;         // Fecha ISO 8601 (opcional)
}
```

#### AutocompleteQueryDto

```typescript
class AutocompleteQueryDto {
  query: string;                // Query parcial, 1-100 caracteres (requerido)
  limit?: number;               // Máximo de sugerencias, 1-20, default: 10 (opcional)
  type?: SearchContentType;     // Tipo de contenido, default: ALL (opcional)
  includeTrending?: boolean;    // Incluir tendencias, default: true (opcional)
}
```

### Faceted Search DTOs

#### RangeFilterDto

```typescript
class RangeFilterDto {
  min?: number;  // Valor mínimo (opcional)
  max?: number;  // Valor máximo (opcional)
}
```

#### FacetFilterDto

```typescript
class FacetFilterDto {
  categories?: string[];        // Facetas de categoría seleccionadas (opcional)
  channels?: string[];          // Facetas de canal seleccionadas (opcional)
  tags?: string[];              // Facetas de etiquetas seleccionadas (opcional)
  languages?: string[];         // Facetas de idioma seleccionadas (opcional)
  durationRange?: RangeFilterDto; // Filtro de rango de duración (opcional)
  viewsRange?: RangeFilterDto;    // Filtro de rango de vistas (opcional)
  ratingRange?: RangeFilterDto;   // Filtro de rango de calificación (opcional)
}
```

#### FacetedSearchDto

```typescript
class FacetedSearchDto extends SearchQueryDto {
  facets?: FacetFilterDto;      // Filtros de facetas a aplicar (opcional)
  requestedFacets?: string[];   // Agregaciones solicitadas (opcional)
                                // Ejemplo: ['categories', 'channels', 'tags', 'languages', 'duration']
}
```

### Trending & Discovery DTOs

#### TrendingSearchDto

```typescript
class TrendingSearchDto {
  period?: 'hour' | 'day' | 'week' | 'month'; // Período, default: 'day' (opcional)
  limit?: number;                              // Máximo resultados, 1-50, default: 20 (opcional)
  categoryId?: string;                         // UUID de categoría (opcional)
  region?: string;                             // Código de región/país, max 5 caracteres (opcional)
}
```

#### DiscoverContentDto

```typescript
class DiscoverContentDto {
  userId?: string;              // UUID de usuario para personalización (opcional)
  type?: SearchContentType;     // Tipo de contenido, default: VIDEO (opcional)
  limit?: number;               // Límite, 1-50, default: 20 (opcional)
  categoryIds?: string[];       // UUIDs de categorías (opcional)
  excludeIds?: string[];        // UUIDs de contenido a excluir (opcional)
  seedVideoId?: string;         // UUID de video semilla para relacionados (opcional)
}
```

### Search History DTOs

#### SaveSearchHistoryDto

```typescript
class SaveSearchHistoryDto {
  query: string;                  // Query de búsqueda, 1-500 caracteres (requerido)
  resultsCount?: number;          // Número de resultados encontrados (opcional)
  type?: SearchContentType;       // Tipo de contenido buscado (opcional)
}
```

#### SearchHistoryQueryDto

```typescript
class SearchHistoryQueryDto {
  limit?: number;  // Número de items, 1-100, default: 20 (opcional)
}
```

---

## Response DTOs

### SearchResultItemDto

```typescript
class SearchResultItemDto {
  id: string;                     // ID del item
  type: 'video' | 'channel' | 'playlist' | 'stream'; // Tipo de contenido
  title: string;                  // Título
  description?: string;           // Descripción
  thumbnailUrl?: string;          // URL del thumbnail
  duration?: number;              // Duración en segundos (para videos)
  views?: number;                 // Contador de vistas
  likes?: number;                 // Contador de likes
  rating?: number;                // Calificación (0-5)
  publishedAt?: Date;             // Fecha de publicación
  channel?: {                     // Información del canal
    id: string;
    name: string;
    avatarUrl?: string;
    isVerified?: boolean;
  };
  category?: {                    // Información de categoría
    id: string;
    name: string;
    slug: string;
  };
  tags?: string[];                // Etiquetas
  language?: string;              // Código de idioma
  isPremium?: boolean;            // Es contenido premium
  isAdult?: boolean;              // Es contenido adulto
  score?: number;                 // Score de relevancia
  highlights?: {                  // Fragmentos resaltados
    title?: string[];
    description?: string[];
  };
}
```

### VideoSearchResultDto

```typescript
class VideoSearchResultDto extends SearchResultItemDto {
  url?: string;           // URL del video
  hlsUrl?: string;        // URL de streaming HLS
  quality?: string;       // Calidad del video
  commentsCount?: number; // Contador de comentarios
  sharesCount?: number;   // Contador de compartidos
}
```

### ChannelSearchResultDto

```typescript
class ChannelSearchResultDto extends SearchResultItemDto {
  slug?: string;            // Slug del canal
  subscribersCount?: number; // Contador de suscriptores
  videosCount?: number;     // Contador de videos
  isVerified?: boolean;     // Es verificado
  bannerUrl?: string;       // URL del banner
}
```

### PlaylistSearchResultDto

```typescript
class PlaylistSearchResultDto extends SearchResultItemDto {
  videosCount?: number;   // Contador de videos
  visibility?: string;    // Visibilidad
  owner?: {               // Información del dueño
    id: string;
    username: string;
  };
}
```

### StreamSearchResultDto

```typescript
class StreamSearchResultDto extends SearchResultItemDto {
  status?: string;            // Estado del stream
  currentViewers?: number;    // Espectadores actuales
  scheduledStartAt?: Date;    // Inicio programado
  actualStartAt?: Date;       // Inicio real
}
```

### SearchMetaDto

```typescript
class SearchMetaDto {
  page: number;             // Página actual
  limit: number;            // Items por página
  total: number;            // Total de items
  totalPages: number;       // Total de páginas
  hasNextPage: boolean;     // Tiene página siguiente
  hasPreviousPage: boolean; // Tiene página anterior
  query: string;            // Query ejecutado
  took: number;             // Tiempo en milisegundos
  maxScore?: number;        // Score máximo
  suggestions?: string[];   // Sugerencias de ortografía
  didYouMean?: string;      // Sugerencia "quizás quisiste decir"
}
```

### FacetsResponseDto

```typescript
class FacetsResponseDto {
  categories?: FacetBucketDto[];  // Facetas de categoría
  channels?: FacetBucketDto[];    // Facetas de canal
  tags?: FacetBucketDto[];        // Facetas de etiquetas
  languages?: FacetBucketDto[];   // Facetas de idioma
  duration?: RangeFacetDto;       // Stats de rango de duración
  views?: RangeFacetDto;          // Stats de rango de vistas
  rating?: RangeFacetDto;         // Stats de rango de rating
  uploadDate?: FacetBucketDto[];  // Facetas de fecha de subida
}

class FacetBucketDto {
  key: string;     // Clave/valor de la faceta
  count: number;   // Contador de documentos
  label?: string;  // Etiqueta de display
}

class RangeFacetDto {
  min?: number;  // Valor mínimo
  max?: number;  // Valor máximo
  avg?: number;  // Valor promedio
}
```

### AutocompleteResponseDto

```typescript
class AutocompleteResponseDto {
  suggestions: AutocompleteSuggestionDto[]; // Sugerencias
  query: string;                            // Query original
  trending?: string[];                      // Búsquedas trending
}

class AutocompleteSuggestionDto {
  text: string;                                          // Texto de la sugerencia
  type: 'query' | 'video' | 'channel' | 'tag' | 'trending'; // Tipo
  id?: string;                                           // ID relacionado
  thumbnailUrl?: string;                                 // URL del thumbnail
  score?: number;                                        // Score de relevancia
  metadata?: Record<string, unknown>;                    // Metadata adicional
}
```

### TrendingSearchesResponseDto

```typescript
class TrendingSearchesResponseDto {
  data: TrendingSearchItemDto[];  // Búsquedas trending
  period: string;                 // Período de datos
  updatedAt: Date;                // Última actualización
}

class TrendingSearchItemDto {
  query: string;                                    // Término de búsqueda
  count: number;                                    // Contador en el período
  trend: 'up' | 'down' | 'stable' | 'new';         // Dirección de tendencia
  changePercent?: number;                          // Cambio porcentual
  rank?: number;                                   // Posición en ranking
  category?: string;                               // Categoría si aplica
}
```

### DiscoverResponseDto

```typescript
class DiscoverResponseDto {
  sections: DiscoverSectionDto[];  // Secciones de descubrimiento
  userId?: string;                 // Personalizado para usuario
  generatedAt: Date;               // Timestamp de generación
}

class DiscoverSectionDto {
  id: string;                      // ID de la sección
  title: string;                   // Título de la sección
  type: 'trending' | 'recommended' | 'popular' | 'new' | 'category' | 'similar';
  items: SearchResultItemDto[];    // Items de la sección
  viewAllLink?: string;            // Link para ver todos
}
```

### SearchHistoryResponseDto

```typescript
class SearchHistoryResponseDto {
  data: SearchHistoryItemDto[];  // Items del historial
  total: number;                 // Total de items
}

class SearchHistoryItemDto {
  id: string;             // ID del item de historial
  query: string;          // Query de búsqueda
  resultsCount?: number;  // Resultados encontrados
  type?: string;          // Tipo de contenido buscado
  searchedAt: Date;       // Timestamp de búsqueda
}
```

---

## API Endpoints

### Búsqueda Pública

#### Búsqueda General

```http
GET /search?query=typescript&type=video&page=1&limit=20
Authorization: Bearer {token} (opcional)
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| query | string | Query de búsqueda (requerido) |
| type | enum | Tipo de contenido (all, video, channel, playlist, stream) |
| page | number | Número de página |
| limit | number | Resultados por página (1-100) |
| sortBy | enum | Campo de ordenación |
| sortOrder | enum | asc o desc |
| categoryIds | string[] | IDs de categorías |
| channelIds | string[] | IDs de canales |
| tags | string[] | Etiquetas a filtrar |
| language | string | Código de idioma |
| duration | enum | short, medium, long |
| uploadDate | enum | today, this_week, this_month, this_year |
| quality | enum | hd, full_hd, uhd |
| includeAdult | boolean | Incluir contenido adulto |
| premiumOnly | boolean | Solo contenido premium |
| minViews | number | Mínimo de vistas |
| minRating | number | Calificación mínima (0-5) |
| publishedAfter | string | Fecha ISO 8601 |
| publishedBefore | string | Fecha ISO 8601 |

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "type": "video",
      "title": "TypeScript Tutorial for Beginners",
      "description": "Learn TypeScript from scratch...",
      "thumbnailUrl": "https://...",
      "duration": 3600,
      "views": 150000,
      "likes": 5000,
      "rating": 4.8,
      "publishedAt": "2024-01-10T10:00:00Z",
      "channel": {
        "id": "uuid",
        "name": "Code Academy",
        "avatarUrl": "https://...",
        "isVerified": true
      },
      "category": {
        "id": "uuid",
        "name": "Programming",
        "slug": "programming"
      },
      "tags": ["typescript", "programming", "tutorial"],
      "language": "en",
      "isPremium": false,
      "score": 15.5,
      "highlights": {
        "title": ["<em>TypeScript</em> Tutorial for Beginners"],
        "description": ["Learn <em>TypeScript</em> from scratch..."]
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1500,
    "totalPages": 75,
    "hasNextPage": true,
    "hasPreviousPage": false,
    "query": "typescript",
    "took": 45,
    "maxScore": 15.5,
    "suggestions": ["typescript basics", "typescript advanced"],
    "didYouMean": null
  },
  "facets": {
    "categories": [
      { "key": "programming", "count": 800, "label": "Programming" },
      { "key": "web-development", "count": 500, "label": "Web Development" }
    ],
    "channels": [
      { "key": "code-academy", "count": 50, "label": "Code Academy" }
    ],
    "languages": [
      { "key": "en", "count": 1200, "label": "English" },
      { "key": "es", "count": 300, "label": "Spanish" }
    ]
  }
}
```

#### Búsqueda Facetada

```http
POST /search/faceted
Authorization: Bearer {token} (opcional)
Content-Type: application/json
```

**Body:**
```json
{
  "query": "web development",
  "type": "video",
  "page": 1,
  "limit": 20,
  "facets": {
    "categories": ["programming"],
    "languages": ["en", "es"],
    "durationRange": {
      "min": 600,
      "max": 3600
    },
    "viewsRange": {
      "min": 1000
    },
    "ratingRange": {
      "min": 4.0
    }
  },
  "requestedFacets": ["categories", "channels", "tags", "languages", "duration"]
}
```

**Response:**
```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 350,
    "totalPages": 18,
    "hasNextPage": true,
    "hasPreviousPage": false,
    "query": "web development",
    "took": 78
  },
  "facets": {
    "categories": [
      { "key": "programming", "count": 200 },
      { "key": "web-development", "count": 150 }
    ],
    "channels": [
      { "key": "code-academy", "count": 30 }
    ],
    "tags": [
      { "key": "javascript", "count": 180 },
      { "key": "react", "count": 120 },
      { "key": "nodejs", "count": 90 }
    ],
    "languages": [
      { "key": "en", "count": 250 },
      { "key": "es", "count": 100 }
    ],
    "duration": {
      "min": 120,
      "max": 7200,
      "avg": 1800
    }
  }
}
```

#### Autocompletado

```http
GET /search/autocomplete?query=type&limit=10&type=all&includeTrending=true
Authorization: Bearer {token} (opcional)
```

**Response:**
```json
{
  "suggestions": [
    {
      "text": "typescript tutorial",
      "type": "query",
      "score": 0.95
    },
    {
      "text": "TypeScript Crash Course 2024",
      "type": "video",
      "id": "uuid",
      "thumbnailUrl": "https://...",
      "score": 0.88
    },
    {
      "text": "TypeScript Master",
      "type": "channel",
      "id": "uuid",
      "thumbnailUrl": "https://...",
      "score": 0.82
    },
    {
      "text": "typescript",
      "type": "tag",
      "score": 0.80
    },
    {
      "text": "types in javascript",
      "type": "trending",
      "score": 0.75
    }
  ],
  "query": "type",
  "trending": [
    "typescript 5.0",
    "type guards",
    "typescript generics"
  ]
}
```

#### Búsquedas Trending

```http
GET /search/trending?period=day&limit=20&region=US
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| period | enum | hour, day, week, month (default: day) |
| limit | number | Máximo resultados, 1-50 (default: 20) |
| categoryId | string | UUID de categoría |
| region | string | Código de región/país |

**Response:**
```json
{
  "data": [
    {
      "query": "react 19",
      "count": 15000,
      "trend": "up",
      "changePercent": 250,
      "rank": 1,
      "category": "programming"
    },
    {
      "query": "next.js 15",
      "count": 12000,
      "trend": "new",
      "rank": 2,
      "category": "programming"
    },
    {
      "query": "ai programming",
      "count": 10000,
      "trend": "stable",
      "changePercent": 5,
      "rank": 3
    },
    {
      "query": "javascript basics",
      "count": 8500,
      "trend": "down",
      "changePercent": -15,
      "rank": 4,
      "category": "programming"
    }
  ],
  "period": "day",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

---

### Descubrimiento de Contenido

#### Discover

```http
GET /search/discover?type=video&limit=20&categoryIds=uuid1,uuid2
Authorization: Bearer {token} (opcional)
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| userId | string | UUID de usuario para personalización |
| type | enum | Tipo de contenido (default: video) |
| limit | number | Límite, 1-50 (default: 20) |
| categoryIds | string[] | UUIDs de categorías |
| excludeIds | string[] | UUIDs a excluir |
| seedVideoId | string | UUID de video semilla para relacionados |

**Response:**
```json
{
  "sections": [
    {
      "id": "trending",
      "title": "Trending Now",
      "type": "trending",
      "items": [
        {
          "id": "uuid",
          "type": "video",
          "title": "Top Video of the Day",
          "thumbnailUrl": "https://...",
          "views": 500000,
          "duration": 1200
        }
      ],
      "viewAllLink": "/search?sortBy=views&uploadDate=today"
    },
    {
      "id": "recommended",
      "title": "Recommended for You",
      "type": "recommended",
      "items": [...],
      "viewAllLink": "/recommendations"
    },
    {
      "id": "popular",
      "title": "Most Popular",
      "type": "popular",
      "items": [...],
      "viewAllLink": "/search?sortBy=views"
    },
    {
      "id": "new",
      "title": "New Releases",
      "type": "new",
      "items": [...],
      "viewAllLink": "/search?sortBy=date"
    },
    {
      "id": "category-programming",
      "title": "Programming",
      "type": "category",
      "items": [...],
      "viewAllLink": "/categories/programming"
    }
  ],
  "userId": "uuid",
  "generatedAt": "2024-01-15T10:30:00Z"
}
```

---

### Historial de Búsqueda (Autenticado)

#### Obtener Historial

```http
GET /search/history?limit=20
Authorization: Bearer {token}
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "query": "typescript tutorial",
      "resultsCount": 1500,
      "type": "video",
      "searchedAt": "2024-01-15T10:30:00Z"
    },
    {
      "id": "uuid",
      "query": "react hooks",
      "resultsCount": 2300,
      "type": "all",
      "searchedAt": "2024-01-15T09:15:00Z"
    }
  ],
  "total": 45
}
```

#### Limpiar Historial

```http
DELETE /search/history
Authorization: Bearer {token}
```

**Response:** `204 No Content`

---

### Administración (Admin)

#### Reindexar Todo el Contenido

```http
POST /search/admin/reindex
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "message": "Reindex started in background"
}
```

---

## Ejemplos de Uso

### Búsqueda Básica

```bash
# Búsqueda simple de videos
curl "http://localhost:3000/search?query=programming&type=video&limit=10"

# Búsqueda con filtros
curl "http://localhost:3000/search?query=tutorial&type=video&duration=medium&uploadDate=this_month&quality=hd&minRating=4"
```

### Búsqueda con Ordenación

```bash
# Más vistos
curl "http://localhost:3000/search?query=javascript&sortBy=views&sortOrder=desc"

# Más recientes
curl "http://localhost:3000/search?query=javascript&sortBy=date&sortOrder=desc"

# Mejor calificados
curl "http://localhost:3000/search?query=javascript&sortBy=rating&sortOrder=desc"
```

### Búsqueda Facetada

```bash
curl -X POST http://localhost:3000/search/faceted \
  -H "Content-Type: application/json" \
  -d '{
    "query": "machine learning",
    "type": "video",
    "facets": {
      "categories": ["programming", "data-science"],
      "languages": ["en"],
      "durationRange": { "min": 1800, "max": 7200 },
      "ratingRange": { "min": 4.5 }
    },
    "requestedFacets": ["categories", "channels", "tags", "languages"]
  }'
```

### Autocompletado en Tiempo Real

```bash
# Mientras el usuario escribe "mac"
curl "http://localhost:3000/search/autocomplete?query=mac&limit=8"

# Con tipo específico
curl "http://localhost:3000/search/autocomplete?query=mac&type=channel&limit=5"
```

### Gestión de Historial

```bash
# Obtener historial
curl -X GET http://localhost:3000/search/history \
  -H "Authorization: Bearer {token}"

# Limpiar historial
curl -X DELETE http://localhost:3000/search/history \
  -H "Authorization: Bearer {token}"
```

---

## Diagramas de Flujo

### Flujo de Búsqueda

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│   Search    │────▶│   Query     │
│   Request   │     │  Controller │     │   Parser    │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │   Apply     │
                                        │   Filters   │
                                        └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │ Elasticsearch│
                                        │   Query     │
                                        └──────┬──────┘
                                               │
                    ┌──────────────────────────┴──────────────────────────┐
                    │                                                      │
                    ▼                                                      ▼
           ┌─────────────────┐                                    ┌──────────────┐
           │  Search Results │                                    │    Facet     │
           │                 │                                    │ Aggregations │
           └────────┬────────┘                                    └──────┬───────┘
                    │                                                    │
                    └────────────────────┬───────────────────────────────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │   Format    │
                                  │  Response   │
                                  └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │ Save Search │
                                  │  History    │
                                  └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │   Return    │
                                  │  Response   │
                                  └─────────────┘
```

### Flujo de Autocompletado

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   User      │────▶│ Autocomplete│────▶│   Search    │
│   Types     │     │   Request   │     │   Service   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┴──────────────────────────┐
                    │                          │                          │
                    ▼                          ▼                          ▼
           ┌─────────────────┐        ┌─────────────────┐        ┌──────────────┐
           │ Query History   │        │  Elasticsearch  │        │   Trending   │
           │  Suggestions    │        │   Suggestions   │        │   Searches   │
           └────────┬────────┘        └────────┬────────┘        └──────┬───────┘
                    │                          │                        │
                    └──────────────────────────┼────────────────────────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │   Merge &   │
                                        │   Dedupe    │
                                        └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │   Rank &    │
                                        │   Score     │
                                        └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │   Return    │
                                        │ Suggestions │
                                        └─────────────┘
```

### Flujo de Descubrimiento

```
┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  Discover   │
│   Request   │     │  Endpoint   │
└─────────────┘     └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Check for  │
                    │    User     │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│ Personalized  │  │   Trending    │  │    Popular    │
│ Recommendations│  │   Content     │  │    Content    │
└───────┬───────┘  └───────┬───────┘  └───────┬───────┘
        │                  │                  │
        │          ┌───────┴───────┐          │
        │          │               │          │
        │          ▼               ▼          │
        │  ┌───────────────┐ ┌───────────────┐│
        │  │  New Releases │ │   Category    ││
        │  │               │ │   Content     ││
        │  └───────┬───────┘ └───────┬───────┘│
        │          │               │          │
        └──────────┼───────────────┼──────────┘
                   │               │
                   ▼               ▼
            ┌─────────────────────────┐
            │   Assemble Sections     │
            │   Format Response       │
            └────────────┬────────────┘
                         │
                         ▼
            ┌─────────────────────────┐
            │     Return Discover     │
            │        Response         │
            └─────────────────────────┘
```

### Arquitectura del Módulo

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                               Search Module                                     │
├────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                          SearchController                                │   │
│  │                                                                          │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐            │   │
│  │  │   Search   │ │  Faceted   │ │Autocomplete│ │  Trending  │            │   │
│  │  │  Endpoint  │ │   Search   │ │  Endpoint  │ │  Endpoint  │            │   │
│  │  └────────────┘ └────────────┘ └────────────┘ └────────────┘            │   │
│  │                                                                          │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐                           │   │
│  │  │  Discover  │ │  History   │ │   Admin    │                           │   │
│  │  │  Endpoint  │ │  Endpoints │ │  Reindex   │                           │   │
│  │  └────────────┘ └────────────┘ └────────────┘                           │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│                                     ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           SearchService                                  │   │
│  │                                                                          │   │
│  │  • search()               • facetedSearch()      • autocomplete()       │   │
│  │  • getTrendingSearches()  • discover()           • getSearchHistory()   │   │
│  │  • clearSearchHistory()   • reindexAll()         • saveSearchHistory()  │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│               ┌─────────────────────┼─────────────────────┐                    │
│               │                     │                     │                    │
│               ▼                     ▼                     ▼                    │
│  ┌─────────────────────┐  ┌─────────────────┐  ┌─────────────────────┐        │
│  │  SearchIndexing     │  │  Elasticsearch  │  │     Database        │        │
│  │  Service            │  │     Client      │  │     (Prisma)        │        │
│  │                     │  │                 │  │                     │        │
│  │  • indexDocument()  │  │  • Search       │  │  • SearchHistory    │        │
│  │  • removeDocument() │  │  • Aggregations │  │  • TrendingSearches │        │
│  │  • bulkIndex()      │  │  • Suggestions  │  │  • UserPreferences  │        │
│  │  • reindexAll()     │  │  • Analytics    │  │                     │        │
│  └─────────────────────┘  └─────────────────┘  └─────────────────────┘        │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## Filtros de Búsqueda

### Matriz de Filtros

| Filtro | Descripción | Valores | Tipo de Contenido |
|--------|-------------|---------|-------------------|
| `type` | Tipo de contenido | all, video, channel, playlist, stream | Todos |
| `categoryIds` | Categorías | UUIDs | Todos |
| `channelIds` | Canales específicos | UUIDs | Videos, Streams |
| `tags` | Etiquetas | Strings | Todos |
| `language` | Idioma | Código ISO 639-1 | Todos |
| `duration` | Duración | short, medium, long | Videos |
| `uploadDate` | Fecha de subida | today, this_week, this_month, this_year | Videos, Streams |
| `quality` | Calidad | hd, full_hd, uhd | Videos |
| `includeAdult` | Contenido adulto | boolean | Todos |
| `premiumOnly` | Solo premium | boolean | Todos |
| `minViews` | Mínimo de vistas | number | Videos, Streams |
| `minRating` | Calificación mínima | 0-5 | Videos |
| `publishedAfter` | Publicado después | ISO 8601 | Todos |
| `publishedBefore` | Publicado antes | ISO 8601 | Todos |

---

## Integración con Elasticsearch

### Índices

| Índice | Contenido | Campos Principales |
|--------|-----------|-------------------|
| `videos` | Videos | title, description, tags, channel, category |
| `channels` | Canales | name, description, slug |
| `playlists` | Playlists | name, description, videosCount |
| `streams` | Streams | title, description, status |
| `search_history` | Historial | userId, query, timestamp |
| `trending_searches` | Trending | query, count, period |

### Configuración de Analizadores

```json
{
  "analysis": {
    "analyzer": {
      "search_analyzer": {
        "type": "custom",
        "tokenizer": "standard",
        "filter": ["lowercase", "snowball", "synonym"]
      },
      "autocomplete_analyzer": {
        "type": "custom",
        "tokenizer": "edge_ngram",
        "filter": ["lowercase"]
      }
    }
  }
}
```

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| `SEARCH_QUERY_REQUIRED` | Query de búsqueda vacío |
| `SEARCH_QUERY_TOO_LONG` | Query excede 500 caracteres |
| `INVALID_CONTENT_TYPE` | Tipo de contenido no válido |
| `INVALID_SORT_FIELD` | Campo de ordenación no válido |
| `INVALID_DATE_RANGE` | Rango de fechas inválido |
| `ELASTICSEARCH_ERROR` | Error de conexión con Elasticsearch |
| `REINDEX_IN_PROGRESS` | Ya hay una reindexación en proceso |
| `HISTORY_NOT_FOUND` | Historial no encontrado |

---

## Consideraciones de Rendimiento

1. **Paginación**: Limitar resultados a máximo 100 por página
2. **Caché**: Cachear búsquedas trending y populares
3. **Debounce**: Implementar debounce en autocompletado (300ms)
4. **Índices**: Mantener índices optimizados y actualizados
5. **Sharding**: Distribuir índices grandes en múltiples shards
6. **Query DSL**: Usar queries eficientes con filtros bool
7. **Agregaciones**: Limitar facetas solicitadas para reducir carga
8. **Historial**: Limpiar historial antiguo periódicamente
