# 🎯 Módulo de Recomendaciones

## Descripción General

El módulo de Recomendaciones proporciona un sistema completo de recomendación de contenido personalizado para la plataforma OTT. Incluye algoritmos de machine learning, videos en tendencia, videos similares y análisis de rendimiento.

## Índice

- [Estructura de Archivos](#estructura-de-archivos)
- [Enumeraciones](#enumeraciones)
- [Interfaces](#interfaces)
- [DTOs](#dtos)
- [API Endpoints](#api-endpoints)
- [Servicios](#servicios)
- [Hooks](#hooks)
- [Página de Administración](#página-de-administración)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Estructura de Archivos

```
src/
├── types/
│   └── recommendation.types.ts   # Tipos existentes del módulo
├── services/
│   └── recommendation/
│       ├── index.ts              # Exports del módulo
│       ├── recommendation.api.ts # Cliente API
│       └── recommendation.service.ts # Utilidades
├── hooks/
│   └── useRecommendation.ts      # React Query hooks
└── app/
    └── [locale]/(admin)/admin/recommendation/
        └── page.tsx              # Panel de administración
```

---

## Enumeraciones

### Algoritmos de Recomendación

```typescript
type RecommendationAlgorithm = 
  | 'collaborative_filtering'  // Basado en usuarios similares
  | 'content_based'           // Basado en contenido similar
  | 'hybrid'                  // Combinación de algoritmos
  | 'trending'                // Videos populares
  | 'similar_users';          // Patrones de usuarios similares
```

### Contextos

```typescript
type RecommendationContext = 
  | 'homepage'        // Página principal
  | 'video_page'      // Página de video
  | 'search_results'  // Resultados de búsqueda
  | 'category'        // Página de categoría
  | 'channel';        // Página de canal
```

### Timeframes para Trending

```typescript
type TrendingTimeframe = 'day' | 'week' | 'month';
```

---

## Interfaces

### IRecommendationEntity

Recomendación completa con detalles del video.

```typescript
interface IRecommendationEntity {
  id: string;
  userId: string;
  videoId: string;
  source: string;
  algorithm?: string;
  score: number;
  rank?: number;
  context?: string;
  isViewed: boolean;
  viewedAt?: string;
  isClicked: boolean;
  clickedAt?: string;
  metadata: Record<string, any>;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  video?: {
    id: string;
    title: string;
    thumbnailUrl?: string;
    duration: number;
    views: number;
    channelId?: string;
  };
}
```

### ISimilarVideo

Video similar con score de similitud.

```typescript
interface ISimilarVideo {
  id: string;
  title: string;
  thumbnailUrl?: string;
  duration: number;
  views: number;
  similarityScore: number;
}
```

### TrendingItem

Video en tendencia con información de ranking.

```typescript
interface TrendingItem {
  id: string;
  title: string;
  thumbnailUrl?: string;
  duration: number;
  views: number;
  likes?: number;
  trendingScore?: number;
  rank: number;
  previousRank?: number;
  changeDirection?: 'up' | 'down' | 'new' | 'same';
  channel?: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
}
```

### IRecommendationAnalytics

Analytics completos del sistema.

```typescript
interface IRecommendationAnalytics {
  totalRecommendations: number;
  viewedCount: number;
  clickedCount: number;
  viewRate: number;
  clickThroughRate: number;
  byAlgorithm: Record<string, {
    count: number;
    viewRate: number;
    clickRate: number;
  }>;
  byContext: Record<string, {
    count: number;
    viewRate: number;
    clickRate: number;
  }>;
  topPerformingVideos: Array<{
    videoId: string;
    title: string;
    clickRate: number;
  }>;
}
```

---

## DTOs

### CreateRecommendationDto

```typescript
interface CreateRecommendationDto {
  userId: string;
  videoId: string;
  source: string;
  algorithm?: string;
  score: number;            // 0.0 - 1.0
  rank?: number;
  context?: string;
  metadata?: Record<string, any>;
  expiresAt?: string;
}
```

### GenerateRecommendationsDto

```typescript
interface GenerateRecommendationsDto {
  userId?: string;
  algorithm?: 'collaborative_filtering' | 'content_based' | 'hybrid' | 'trending' | 'similar_users';
  context?: 'homepage' | 'video_page' | 'search_results' | 'category' | 'channel';
  limit?: number;           // 1-100, default: 20
  categoryId?: string;
  includeWatched?: boolean;
}
```

### RecommendationFeedbackDto

```typescript
interface RecommendationFeedbackDto {
  helpful: boolean;
  reason?: string;
}
```

### UserRecommendationsQueryDto

```typescript
interface UserRecommendationsQueryDto {
  page?: number;
  limit?: number;
  context?: string;
  algorithm?: string;
  minScore?: number;
  includeViewed?: boolean;
  includeExpired?: boolean;
}
```

### TrendingQueryDto

```typescript
interface TrendingQueryDto {
  limit?: number;            // default: 20
  timeframe?: 'day' | 'week' | 'month';
  categoryId?: string;
  region?: string;
}
```

---

## API Endpoints

### Rutas Públicas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/recommendations/trending` | Videos en tendencia |
| GET | `/recommendations/similar/:videoId` | Videos similares |

### Rutas de Usuario

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/recommendations/me` | Mis recomendaciones |
| POST | `/recommendations/generate` | Generar recomendaciones |
| PATCH | `/recommendations/:id/viewed` | Marcar como vista |
| PATCH | `/recommendations/:id/clicked` | Marcar como clickeada |
| POST | `/recommendations/:id/feedback` | Enviar feedback |
| DELETE | `/recommendations/me` | Limpiar recomendaciones |

### Rutas de Administrador

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/recommendations/user/:userId` | Recomendaciones de usuario |
| POST | `/recommendations/admin/generate/:userId` | Generar para usuario |
| POST | `/recommendations/admin` | Crear recomendación |
| POST | `/recommendations/admin/bulk` | Crear en bulk |
| GET | `/recommendations/admin/:id` | Obtener por ID |
| PUT | `/recommendations/admin/:id` | Actualizar |
| DELETE | `/recommendations/admin/:id` | Eliminar |
| DELETE | `/recommendations/admin/user/:userId` | Eliminar de usuario |
| GET | `/recommendations/analytics` | Obtener analytics |
| POST | `/recommendations/admin/cleanup` | Limpiar expiradas |

---

## Servicios

### recommendationApi

Cliente API completo.

```typescript
import { recommendationApi } from '@/services/recommendation';

// Videos en tendencia
const trending = await recommendationApi.getTrending({
  timeframe: 'week',
  limit: 20,
});

// Videos similares
const similar = await recommendationApi.getSimilarVideos('video-id', {
  limit: 10,
  excludeWatched: true,
});

// Generar recomendaciones
await recommendationApi.generateRecommendations({
  algorithm: 'hybrid',
  context: 'homepage',
  limit: 30,
});

// Analytics
const analytics = await recommendationApi.getAnalytics();
```

### Funciones de Utilidad

```typescript
import {
  getAlgorithmName,
  getAlgorithmIcon,
  getAlgorithmColor,
  getAlgorithmDescription,
  getContextName,
  getContextIcon,
  getTimeframeName,
  formatScoreAsPercentage,
  getScoreColor,
  getScoreIcon,
  calculateCTR,
  calculateViewRate,
  getRecommendationHealth,
  getBestAlgorithm,
  getBestContext,
  formatDuration,
  formatViews,
  formatRelativeTime,
  getRankChangeIcon,
  sortByScore,
  sortByRank,
  filterUnviewed,
  filterActive,
} from '@/services/recommendation';

// Ejemplos
getAlgorithmName('collaborative_filtering'); // 'Filtrado Colaborativo'
getAlgorithmIcon('hybrid'); // '🔄'
formatScoreAsPercentage(0.85); // '85.0%'
getScoreColor(0.9); // 'green'
formatViews(1500000); // '1.5M'
```

---

## Hooks

### Hooks Públicos

```typescript
import { useTrending, useSimilarVideos } from '@/hooks/useRecommendation';

// Videos en tendencia
const { data: trending, isLoading } = useTrending({
  timeframe: 'week',
  limit: 20,
});

// Videos similares
const { data: similar } = useSimilarVideos('video-id', {
  limit: 10,
});
```

### Hooks de Usuario

```typescript
import {
  useMyRecommendations,
  useGenerateRecommendations,
  useMarkAsViewed,
  useMarkAsClicked,
  useSendFeedback,
  useClearMyRecommendations,
} from '@/hooks/useRecommendation';

// Mis recomendaciones
const { data } = useMyRecommendations({ context: 'homepage' });

// Generar
const generate = useGenerateRecommendations();
await generate.mutateAsync({
  algorithm: 'hybrid',
  limit: 30,
});

// Tracking
const markViewed = useMarkAsViewed();
const markClicked = useMarkAsClicked();
await markViewed.mutateAsync('recommendation-id');

// Feedback
const feedback = useSendFeedback();
await feedback.mutateAsync({
  recommendationId: 'rec-id',
  data: { helpful: true, reason: 'Relevant content' },
});
```

### Hooks de Administrador

```typescript
import {
  useUserRecommendations,
  useGenerateForUser,
  useCreateRecommendation,
  useBulkCreateRecommendations,
  useRecommendation,
  useUpdateRecommendation,
  useDeleteRecommendation,
  useDeleteUserRecommendations,
  useRecommendationAnalytics,
  useCleanupExpired,
} from '@/hooks/useRecommendation';

// Recomendaciones de un usuario
const { data } = useUserRecommendations('user-id');

// Generar para usuario
const generateForUser = useGenerateForUser();
await generateForUser.mutateAsync({
  userId: 'user-id',
  data: { algorithm: 'content_based', limit: 20 },
});

// Analytics
const { data: analytics } = useRecommendationAnalytics();

// Limpiar expiradas
const cleanup = useCleanupExpired();
await cleanup.mutateAsync();
```

### Hooks de Discovery

```typescript
import {
  useDiscoveryFeed,
  useCollections,
  useCollection,
} from '@/hooks/useRecommendation';

const { data: feed } = useDiscoveryFeed();
const { data: collections } = useCollections({ featured: true });
```

### Hooks de Personalización

```typescript
import {
  usePersonalizationProfile,
  useUpdatePersonalizationPreferences,
} from '@/hooks/useRecommendation';

const { data: profile } = usePersonalizationProfile();
const updatePrefs = useUpdatePersonalizationPreferences();
await updatePrefs.mutateAsync({
  favoriteCategories: ['movies', 'documentaries'],
});
```

### Hooks Combinados

```typescript
import {
  useRecommendationDashboard,
  useVideoRecommendations,
  useUserRecommendationManagement,
} from '@/hooks/useRecommendation';

// Dashboard completo
const { analytics, trending, abTests, isLoading } = useRecommendationDashboard();

// Página de video
const { similar, markViewed, markClicked, sendFeedback } = useVideoRecommendations('video-id');

// Gestión de usuario (admin)
const {
  recommendations,
  generate,
  deleteAll,
  isGenerating,
} = useUserRecommendationManagement('user-id');
```

---

## Página de Administración

La página `/admin/recommendation` incluye 5 tabs:

### 1. Overview
- Estado del sistema (saludable/advertencia/crítico)
- Estadísticas principales (total, vistas, clicks, CTR)
- Mejor algoritmo y mejor contexto
- Rendimiento por algoritmo
- Videos con mejor rendimiento

### 2. Trending
- Videos en tendencia con filtro por timeframe
- Grid de videos con thumbnails
- Indicadores de cambio de ranking
- Duración y vistas

### 3. Usuarios
- Búsqueda de usuario por ID
- Generación de recomendaciones por algoritmo
- Lista de recomendaciones del usuario
- Eliminación de recomendaciones

### 4. Analytics
- Rendimiento por contexto
- Distribución por algoritmo
- Gráficos de barras
- Acción de limpieza de expiradas

### 5. A/B Tests
- Lista de tests A/B
- Estado de cada test
- Variantes y configuración
- Resultados y ganadores

---

## Algoritmos Disponibles

| Algoritmo | Descripción | Uso Recomendado |
|-----------|-------------|-----------------|
| `collaborative_filtering` | Basado en usuarios con gustos similares | Homepage, usuarios con historial |
| `content_based` | Basado en contenido similar al historial | Página de video, categorías |
| `hybrid` | Combinación de múltiples algoritmos | Uso general, mejor precisión |
| `trending` | Videos populares actualmente | Homepage, nuevos usuarios |
| `similar_users` | Patrones de usuarios similares | Usuarios con comportamiento similar |

---

## Métricas Clave

### View Rate
Porcentaje de recomendaciones que fueron vistas.
```typescript
viewRate = (viewedCount / totalRecommendations) * 100
```

### Click-Through Rate (CTR)
Porcentaje de recomendaciones que recibieron click.
```typescript
CTR = (clickedCount / totalRecommendations) * 100
```

### Estado del Sistema
- **Saludable**: CTR ≥ 5% y View Rate ≥ 50%
- **Advertencia**: CTR ≥ 2% o View Rate ≥ 30%
- **Crítico**: CTR < 2% y View Rate < 30%

---

## Ejemplos de Uso

### Mostrar Recomendaciones en Homepage

```tsx
import { useMyRecommendations, useMarkAsClicked } from '@/hooks/useRecommendation';

function HomepageRecommendations() {
  const { data, isLoading } = useMyRecommendations({
    context: 'homepage',
    limit: 10,
  });
  const markClicked = useMarkAsClicked();

  if (isLoading) return <Spinner />;

  return (
    <div className="grid grid-cols-5 gap-4">
      {data?.data.map((rec) => (
        <VideoCard
          key={rec.id}
          video={rec.video}
          score={rec.score}
          onClick={() => {
            markClicked.mutate(rec.id);
            router.push(`/video/${rec.videoId}`);
          }}
        />
      ))}
    </div>
  );
}
```

### Videos Similares en Página de Video

```tsx
import { useVideoRecommendations } from '@/hooks/useRecommendation';

function SimilarVideos({ videoId }: { videoId: string }) {
  const { similar, markClicked, isLoading } = useVideoRecommendations(videoId);

  return (
    <aside>
      <h3>Videos Similares</h3>
      {similar.map((video) => (
        <SimilarVideoItem
          key={video.id}
          video={video}
          similarity={video.similarityScore}
        />
      ))}
    </aside>
  );
}
```

### Dashboard de Rendimiento

```tsx
import { useRecommendationDashboard, getRecommendationHealth } from '@/hooks/useRecommendation';

function RecommendationDashboard() {
  const { analytics, trending, isLoading } = useRecommendationDashboard();

  if (isLoading) return <Spinner />;

  const health = getRecommendationHealth(analytics);

  return (
    <div>
      <StatusBanner status={health.status} message={health.message} />
      <MetricsGrid>
        <Metric label="CTR" value={`${analytics.clickThroughRate}%`} />
        <Metric label="View Rate" value={`${analytics.viewRate}%`} />
      </MetricsGrid>
      <TrendingSection videos={trending} />
    </div>
  );
}
```

---

## Changelog

### v1.0.0
- Implementación inicial del módulo de Recomendaciones
- API client completo
- Hooks de React Query
- Panel de administración con 5 tabs
- Soporte para múltiples algoritmos
- Analytics y métricas
- A/B Testing integrado
- Documentación completa
