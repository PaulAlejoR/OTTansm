# Documentacion de Thumbnails - Frontend Integration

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

### Entidades Principales

#### ThumbnailEntity
```typescript
interface ThumbnailEntity {
  id: string;
  videoId: string;
  url: string;
  type: ThumbnailType;
  width?: number | null;
  height?: number | null;
  fileSize?: number | null;
  isDefault: boolean;
  isActive: boolean;
  timestampSeconds?: number | null;  // Para thumbnails de frame
  createdAt: Date;
  updatedAt: Date;
}
```

#### ThumbnailWithVideoEntity
```typescript
interface ThumbnailWithVideoEntity extends ThumbnailEntity {
  video?: {
    id: string;
    title: string;
    duration?: number | null;
  };
}
```

#### PaginatedThumbnailEntity
```typescript
interface PaginatedThumbnailEntity {
  data: ThumbnailEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
```

#### ThumbnailStatisticsEntity
```typescript
interface ThumbnailStatisticsEntity {
  total: number;
  active: number;
  inactive: number;
  byType: Record<string, number>;
  totalFileSize: number;
  avgFileSize: number;
  defaultCount: number;
  videosWithThumbnails: number;
}
```

#### ThumbnailJobEntity
```typescript
interface ThumbnailJobEntity {
  id: string;
  videoId: string;
  type: 'generate' | 'upload' | 'import' | 'resize';
  status: 'queued' | 'processing' | 'completed' | 'failed';
  timestampSeconds?: number;
  sourceUrl?: string;
  attempts: number;
  maxAttempts: number;
  error?: string;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
}
```

#### QueueStatsEntity
```typescript
interface QueueStatsEntity {
  total: number;
  queued: number;
  processing: number;
  completed: number;
  failed: number;
}
```

#### BulkOperationResultEntity
```typescript
interface BulkOperationResultEntity {
  success: boolean;
  processed: number;
  failed: number;
  errors: Array<{ id: string; error: string }>;
  createdIds?: string[];
  deletedIds?: string[];
}
```

---

### Enums

```typescript
enum ThumbnailType {
  DEFAULT = 'default',               // Miniatura principal
  AUTO = 'auto',                     // Generada automaticamente
  CUSTOM = 'custom',                 // Subida por usuario
  HOVER = 'hover',                   // Preview al pasar mouse
  CHAPTER = 'chapter',               // Miniatura de capitulo
  SPRITE = 'sprite',                 // Sprite de previews
  POSTER = 'poster'                  // Imagen poster
}
```

---

### DTOs

#### CreateThumbnailDto
```typescript
interface CreateThumbnailDto {
  videoId: string;                   // UUID del video
  url: string;                       // URL de la imagen
  type?: ThumbnailType;              // Default: default
  width?: number;                    // Ancho en pixeles
  height?: number;                   // Alto en pixeles
  isDefault?: boolean;               // Marcar como principal
}
```

#### UploadThumbnailDto
```typescript
interface UploadThumbnailDto {
  videoId: string;
  type?: ThumbnailType;
  isDefault?: boolean;
  file: File;                        // Archivo de imagen
}
```

#### GenerateThumbnailDto
```typescript
interface GenerateThumbnailDto {
  videoId: string;
  timestampSeconds?: number;         // Segundo del video
  type?: ThumbnailType;
  isDefault?: boolean;
}
```

#### GenerateMultipleThumbnailsDto
```typescript
interface GenerateMultipleThumbnailsDto {
  videoId: string;
  count?: number;                    // Numero de thumbnails (default: 3)
  interval?: 'even' | 'custom';      // Distribucion
  timestamps?: number[];             // Timestamps personalizados
}
```

#### UpdateThumbnailDto
```typescript
interface UpdateThumbnailDto {
  url?: string;
  type?: ThumbnailType;
  width?: number;
  height?: number;
  isDefault?: boolean;
  isActive?: boolean;
}
```

#### ResizeThumbnailDto
```typescript
interface ResizeThumbnailDto {
  width: number;
  height: number;
  maintainAspectRatio?: boolean;
  format?: 'jpg' | 'png' | 'webp';
  quality?: number;                  // 1-100
}
```

#### ThumbnailQueryDto
```typescript
interface ThumbnailQueryDto {
  page?: number;
  limit?: number;
  videoId?: string;
  type?: ThumbnailType;
  isDefault?: boolean;
  isActive?: boolean;
  sortBy?: 'createdAt' | 'type' | 'fileSize';
  sortOrder?: 'asc' | 'desc';
}
```

---

## Mapa de Rutas

### Rutas Publicas

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/thumbnails/video/:videoId` | Thumbnails de un video |
| GET | `/thumbnails/:id` | Obtener thumbnail por ID |
| GET | `/thumbnails/video/:videoId/default` | Thumbnail por defecto |

### Rutas Protegidas

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/thumbnails` | Crear thumbnail (URL) |
| POST | `/thumbnails/upload` | Subir imagen |
| POST | `/thumbnails/generate` | Generar de video |
| POST | `/thumbnails/generate/multiple` | Generar multiples |
| PUT | `/thumbnails/:id` | Actualizar thumbnail |
| DELETE | `/thumbnails/:id` | Eliminar thumbnail |
| PATCH | `/thumbnails/:id/default` | Marcar como default |
| PATCH | `/thumbnails/:id/toggle` | Activar/desactivar |

### Rutas de Procesamiento

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/thumbnails/:id/resize` | Redimensionar |
| POST | `/thumbnails/video/:videoId/sprite` | Generar sprite |
| GET | `/thumbnails/jobs/:jobId` | Estado del job |
| GET | `/thumbnails/queue/stats` | Estado de la cola |

### Rutas Admin

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/thumbnails` | Listar todos | admin |
| GET | `/thumbnails/statistics` | Estadisticas | admin |
| POST | `/thumbnails/bulk/generate` | Generar en bulk | admin |
| DELETE | `/thumbnails/bulk` | Eliminar en bulk | admin |
| POST | `/thumbnails/regenerate-all/:videoId` | Regenerar todos | admin |

---

## Endpoints Detallados

### 1. Obtener Thumbnails de Video

**Endpoint:** `GET /thumbnails/video/:videoId`

**Query Parameters:**
```typescript
{
  type?: ThumbnailType;
  isActive?: boolean;
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "thumbnail-uuid-1",
      "videoId": "video-uuid",
      "url": "https://cdn.example.com/thumbnails/video-uuid/default.jpg",
      "type": "default",
      "width": 1280,
      "height": 720,
      "fileSize": 125000,
      "isDefault": true,
      "isActive": true,
      "timestampSeconds": null
    },
    {
      "id": "thumbnail-uuid-2",
      "videoId": "video-uuid",
      "url": "https://cdn.example.com/thumbnails/video-uuid/hover.webp",
      "type": "hover",
      "width": 480,
      "height": 270,
      "fileSize": 85000,
      "isDefault": false,
      "isActive": true,
      "timestampSeconds": 30
    }
  ]
}
```

---

### 2. Subir Thumbnail

**Endpoint:** `POST /thumbnails/upload`

**Headers:**
```json
{
  "Content-Type": "multipart/form-data",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body (FormData):**
```
file: (archivo jpg, png, webp)
videoId: "video-uuid"
type: "custom"
isDefault: true
```

**Response (201 Created):**
```json
{
  "id": "thumbnail-uuid",
  "videoId": "video-uuid",
  "url": "https://cdn.example.com/thumbnails/video-uuid/custom-123.jpg",
  "type": "custom",
  "width": 1920,
  "height": 1080,
  "fileSize": 245000,
  "isDefault": true,
  "isActive": true,
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 3. Generar Thumbnail de Video

**Endpoint:** `POST /thumbnails/generate`

**Request Body:**
```json
{
  "videoId": "video-uuid",
  "timestampSeconds": 60,
  "type": "default",
  "isDefault": true
}
```

**Response (202 Accepted):**
```json
{
  "jobId": "job-uuid",
  "videoId": "video-uuid",
  "status": "queued",
  "timestampSeconds": 60,
  "message": "Thumbnail generation queued"
}
```

---

### 4. Generar Multiples Thumbnails

**Endpoint:** `POST /thumbnails/generate/multiple`

**Request Body:**
```json
{
  "videoId": "video-uuid",
  "count": 5,
  "interval": "even"
}
```

**Response (202 Accepted):**
```json
{
  "jobId": "batch-job-uuid",
  "videoId": "video-uuid",
  "count": 5,
  "status": "queued",
  "message": "5 thumbnails queued for generation"
}
```

**Con timestamps personalizados:**
```json
{
  "videoId": "video-uuid",
  "interval": "custom",
  "timestamps": [10, 30, 60, 120, 180]
}
```

---

### 5. Generar Sprite de Previews

**Endpoint:** `POST /thumbnails/video/:videoId/sprite`

**Request Body:**
```json
{
  "columns": 10,
  "rows": 10,
  "width": 160,
  "height": 90,
  "interval": 5
}
```

**Response (202 Accepted):**
```json
{
  "jobId": "sprite-job-uuid",
  "videoId": "video-uuid",
  "expectedThumbnails": 100,
  "spriteWidth": 1600,
  "spriteHeight": 900,
  "status": "queued"
}
```

---

### 6. Redimensionar Thumbnail

**Endpoint:** `POST /thumbnails/:id/resize`

**Request Body:**
```json
{
  "width": 640,
  "height": 360,
  "maintainAspectRatio": true,
  "format": "webp",
  "quality": 85
}
```

**Response (200 OK):**
```json
{
  "id": "new-thumbnail-uuid",
  "originalId": "thumbnail-uuid",
  "url": "https://cdn.example.com/thumbnails/video-uuid/resized-640x360.webp",
  "width": 640,
  "height": 360,
  "fileSize": 45000,
  "format": "webp"
}
```

---

### 7. Obtener Estadisticas

**Endpoint:** `GET /thumbnails/statistics`

**Response (200 OK):**
```json
{
  "total": 15000,
  "active": 14500,
  "inactive": 500,
  "byType": {
    "default": 5000,
    "auto": 8000,
    "custom": 1500,
    "hover": 500
  },
  "totalFileSize": 3750000000,
  "avgFileSize": 250000,
  "defaultCount": 5000,
  "videosWithThumbnails": 4800
}
```

---

## Ejemplos de Integracion

### Servicio de Thumbnails en React

```typescript
import axios from 'axios';

const thumbnailApi = axios.create({
  baseURL: 'http://localhost:4000/api/thumbnails'
});

thumbnailApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class ThumbnailService {
  async getVideoThumbnails(videoId: string) {
    return (await thumbnailApi.get(`/video/${videoId}`)).data;
  }

  async getDefaultThumbnail(videoId: string) {
    return (await thumbnailApi.get(`/video/${videoId}/default`)).data;
  }

  async uploadThumbnail(videoId: string, file: File, options = {}) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('videoId', videoId);
    Object.entries(options).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    return (await thumbnailApi.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })).data;
  }

  async generateThumbnail(videoId: string, timestampSeconds: number) {
    return (await thumbnailApi.post('/generate', {
      videoId,
      timestampSeconds
    })).data;
  }

  async generateMultiple(videoId: string, count = 5) {
    return (await thumbnailApi.post('/generate/multiple', {
      videoId,
      count,
      interval: 'even'
    })).data;
  }

  async setDefault(id: string) {
    return (await thumbnailApi.patch(`/${id}/default`)).data;
  }

  async delete(id: string) {
    return (await thumbnailApi.delete(`/${id}`)).data;
  }

  async checkJobStatus(jobId: string) {
    return (await thumbnailApi.get(`/jobs/${jobId}`)).data;
  }
}

export default new ThumbnailService();
```

### Componente Selector de Thumbnails

```typescript
import React, { useState } from 'react';

interface ThumbnailSelectorProps {
  thumbnails: ThumbnailEntity[];
  selected: string;
  onSelect: (id: string) => void;
  onSetDefault: (id: string) => void;
}

const ThumbnailSelector: React.FC<ThumbnailSelectorProps> = ({
  thumbnails,
  selected,
  onSelect,
  onSetDefault
}) => {
  return (
    <div className="thumbnail-grid">
      {thumbnails.map(thumb => (
        <div
          key={thumb.id}
          className={`thumbnail-item ${selected === thumb.id ? 'selected' : ''}`}
          onClick={() => onSelect(thumb.id)}
        >
          <img src={thumb.url} alt="Thumbnail" />
          {thumb.isDefault && <span className="badge">Default</span>}
          <div className="actions">
            {!thumb.isDefault && (
              <button onClick={(e) => {
                e.stopPropagation();
                onSetDefault(thumb.id);
              }}>
                Set as Default
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ThumbnailSelector;
```

---

## Formatos Soportados

| Formato | Extension | Max Size | Uso Recomendado |
|---------|-----------|----------|-----------------|
| JPEG | .jpg, .jpeg | 5MB | Thumbnails principales |
| PNG | .png | 10MB | Transparencias |
| WebP | .webp | 5MB | Web optimizado |
| GIF | .gif | 10MB | Animated previews |

---

## Resoluciones Estandar

| Nombre | Resolucion | Aspecto | Uso |
|--------|------------|---------|-----|
| SD | 480x360 | 4:3 | Legacy |
| HD | 1280x720 | 16:9 | Standard |
| FHD | 1920x1080 | 16:9 | High quality |
| Hover | 320x180 | 16:9 | Preview |
| Mini | 120x90 | 4:3 | List view |

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Thumbnail creado |
| 202 | Accepted - Job en cola |
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Thumbnail no encontrado |
| 413 | Payload Too Large - Archivo muy grande |
| 415 | Unsupported Media Type - Formato no soportado |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Video: `/docs/models/VIDEO.md`
- Documentacion de Storage: `/docs/models/STORAGE.md`
