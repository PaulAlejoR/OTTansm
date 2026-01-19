# Documentacion de Recommendations - Frontend Integration

## Informacion General

### Base URL
```
http://localhost:4000/api
```

### Swagger Documentation
```
http://localhost:4000/api/docs
```

---

## Modelos e Interfaces TypeScript

### DTOs (Data Transfer Objects)

#### CreateRecommendationDto
```typescript
interface CreateRecommendationDto {
  userId: string;                    // UUID del usuario (obligatorio)
  videoId: string;                   // UUID del video (obligatorio)
  source: string;                    // Fuente de la recomendacion (max 50 chars)
  algorithm?: string;                // Algoritmo usado (max 100 chars)
  score: number;                     // Score de 0.0000 a 1.0000
  rank?: number;                     // Posicion en la lista (min 1)
  context?: string;                  // Contexto: homepage, video_page, etc.
  metadata?: Record<string, any>;    // Metadata adicional
  expiresAt?: string;                // Fecha de expiracion (ISO)
}
```

#### BulkCreateRecommendationsDto
```typescript
interface BulkCreateRecommendationsDto {
  userId: string;                    // UUID del usuario
  source: string;                    // Fuente de recomendaciones
  algorithm?: string;                // Algoritmo usado
  context?: string;                  // Contexto
  expiresAt?: string;                // Expiracion para todas
  recommendations: Array<{
    videoId: string;
    score: number;
    rank?: number;
    metadata?: Record<string, any>;
  }>;
}
```

#### GenerateRecommendationsDto
```typescript
interface GenerateRecommendationsDto {
  userId: string;                    // UUID del usuario
  algorithm?: 'collaborative_filtering' | 'content_based' | 'hybrid' | 'trending' | 'similar_users';
  context?: 'homepage' | 'video_page' | 'search_results' | 'category' | 'channel';
  limit?: number;                    // 1-100 (default: 20)
  categoryId?: string;               // Filtrar por categoria
  includeWatched?: boolean;          // Incluir videos ya vistos
}
```

#### RecommendationFeedbackDto
```typescript
interface RecommendationFeedbackDto {
  helpful: boolean;                  // Si fue util
  reason?: string;                   // Razon del feedback
}
```

#### UserRecommendationsQueryDto
```typescript
interface UserRecommendationsQueryDto {
  page?: number;                     // Pagina (default: 1)
  limit?: number;                    // Items por pagina (default: 20)
  context?: string;                  // Filtrar por contexto
  algorithm?: string;                // Filtrar por algoritmo
  minScore?: number;                 // Score minimo
  includeViewed?: boolean;           // Incluir ya vistas
  includeExpired?: boolean;          // Incluir expiradas
}
```

#### SimilarVideosQueryDto
```typescript
interface SimilarVideosQueryDto {
  limit?: number;                    // Numero de resultados (default: 10)
  excludeWatched?: boolean;          // Excluir videos vistos
  categoryId?: string;               // Filtrar por categoria
}
```

#### TrendingRecommendationsQueryDto
```typescript
interface TrendingRecommendationsQueryDto {
  limit?: number;                    // Numero de resultados (default: 20)
  timeframe?: 'day' | 'week' | 'month';  // Periodo de tiempo
  categoryId?: string;               // Filtrar por categoria
  region?: string;                   // Region geografica
}
```

---

### Interfaces de Respuesta

#### Recommendation
```typescript
interface Recommendation {
  id: string;
  userId: string;
  videoId: string;
  source: string;
  algorithm?: string;
  score: number;
  rank?: number;
  context?: string;
  isViewed: boolean;
  viewedAt?: Date;
  isClicked: boolean;
  clickedAt?: Date;
  metadata: Record<string, any>;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;

  // Relaciones opcionales
  video?: {
    id: string;
    title: string;
    thumbnailUrl?: string;
    duration: number;
    views: number;
    channelId: string;
  };
}
```

#### RecommendationAnalytics
```typescript
interface RecommendationAnalytics {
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

## Mapa de Rutas

### Rutas Publicas (No requieren autenticacion)

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/recommendations/trending` | Obtener videos en tendencia |
| GET | `/recommendations/similar/:videoId` | Obtener videos similares |

### Rutas Protegidas - Usuario

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/recommendations/me` | Obtener mis recomendaciones personalizadas |
| POST | `/recommendations/generate` | Generar nuevas recomendaciones |
| PATCH | `/recommendations/:id/viewed` | Marcar como vista |
| PATCH | `/recommendations/:id/clicked` | Marcar como clickeada |
| POST | `/recommendations/:id/feedback` | Enviar feedback |
| DELETE | `/recommendations/me` | Limpiar mis recomendaciones |

### Rutas Admin

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/recommendations/user/:userId` | Recomendaciones de un usuario | admin, moderator |
| POST | `/recommendations/admin/generate/:userId` | Generar para usuario | admin |
| POST | `/recommendations/admin` | Crear recomendacion | admin |
| POST | `/recommendations/admin/bulk` | Crear en bulk | admin |
| GET | `/recommendations/admin/:id` | Obtener por ID | admin, moderator |
| PUT | `/recommendations/admin/:id` | Actualizar recomendacion | admin |
| DELETE | `/recommendations/admin/:id` | Eliminar recomendacion | admin |
| DELETE | `/recommendations/admin/user/:userId` | Eliminar de usuario | admin |
| GET | `/recommendations/analytics` | Obtener analytics | admin, moderator |
| POST | `/recommendations/admin/cleanup` | Limpiar expiradas | admin |

---

## Endpoints Detallados

### 1. Obtener Videos en Tendencia

**Endpoint:** `GET /recommendations/trending`

**Query Parameters:**
```typescript
{
  limit?: number;        // Default: 20
  timeframe?: string;    // day | week | month
  categoryId?: string;   // UUID de categoria
  region?: string;       // Codigo de region
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "video-uuid",
      "title": "Video Trending",
      "thumbnailUrl": "https://...",
      "duration": 320,
      "views": 150000,
      "likes": 12000,
      "publishedAt": "2026-01-10T10:00:00.000Z",
      "channel": {
        "id": "channel-uuid",
        "name": "Canal Popular",
        "avatarUrl": "https://..."
      }
    }
  ],
  "meta": {
    "timeframe": "week",
    "region": "global"
  }
}
```

---

### 2. Obtener Videos Similares

**Endpoint:** `GET /recommendations/similar/:videoId`

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "video-uuid",
      "title": "Video Similar",
      "thumbnailUrl": "https://...",
      "duration": 245,
      "views": 50000,
      "similarityScore": 0.89
    }
  ],
  "sourceVideoId": "original-video-uuid"
}
```

---

### 3. Obtener Mis Recomendaciones

**Endpoint:** `GET /recommendations/me`

**Headers:**
```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Query Parameters:**
```typescript
{
  page?: number;
  limit?: number;
  context?: string;
  minScore?: number;
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "recommendation-uuid",
      "videoId": "video-uuid",
      "score": 0.92,
      "rank": 1,
      "context": "homepage",
      "algorithm": "collaborative_filtering",
      "isViewed": false,
      "isClicked": false,
      "video": {
        "id": "video-uuid",
        "title": "Video Recomendado",
        "thumbnailUrl": "https://...",
        "duration": 600,
        "views": 25000
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 50
  }
}
```

---

### 4. Generar Nuevas Recomendaciones

**Endpoint:** `POST /recommendations/generate`

**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body:**
```json
{
  "algorithm": "hybrid",
  "context": "homepage",
  "limit": 30,
  "includeWatched": false
}
```

**Response (201 Created):**
```json
{
  "generated": 30,
  "algorithm": "hybrid",
  "context": "homepage",
  "message": "Recommendations generated successfully"
}
```

---

### 5. Enviar Feedback

**Endpoint:** `POST /recommendations/:id/feedback`

**Request Body:**
```json
{
  "helpful": true,
  "reason": "Relevant to my interests"
}
```

**Response (200 OK):**
```json
{
  "id": "recommendation-uuid",
  "feedbackReceived": true,
  "message": "Thank you for your feedback"
}
```

---

## Ejemplos de Integracion

### React Hook para Recomendaciones

```typescript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useRecommendations = (context = 'homepage') => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('accessToken');
        const response = await axios.get('/api/recommendations/me', {
          headers: { Authorization: `Bearer ${token}` },
          params: { context, limit: 20 }
        });
        setRecommendations(response.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [context]);

  const markAsClicked = async (id) => {
    try {
      const token = localStorage.getItem('accessToken');
      await axios.patch(`/api/recommendations/${id}/clicked`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (err) {
      console.error('Error marking as clicked:', err);
    }
  };

  return { recommendations, loading, error, markAsClicked };
};

export default useRecommendations;
```

---

## Algoritmos Disponibles

| Algoritmo | Descripcion |
|-----------|-------------|
| `collaborative_filtering` | Basado en usuarios con gustos similares |
| `content_based` | Basado en contenido similar al historial |
| `hybrid` | Combinacion de collaborative y content-based |
| `trending` | Videos populares actualmente |
| `similar_users` | Basado en patrones de usuarios similares |

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Recomendaciones generadas |
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Recomendacion no encontrada |
| 422 | Unprocessable Entity - Errores de validacion |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Video: `/docs/models/VIDEO.md`
