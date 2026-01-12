# Documentación de Videos - Frontend Integration

## 📋 Información General

### Base URL

```
http://localhost:4000/api
```

### Swagger Documentation

```
http://localhost:4000/api/docs
```

---

## 📦 Modelos e Interfaces TypeScript

### DTOs (Data Transfer Objects)

#### CreateVideoDto

```typescript
interface CreateVideoDto {
  title: string; // 1-255 caracteres (obligatorio)
  description?: string; // Descripción del video (opcional)
  shortDescription?: string; // Máximo 500 caracteres (opcional)
  channelId: string; // UUID del canal (obligatorio)
  categoryId?: string; // UUID de categoría (opcional)
  url?: string; // URL del video (opcional)
  originalUrl?: string; // URL original (opcional)
  thumbnailUrl?: string; // URL de miniatura (opcional)
  visibility?: VideoVisibility; // public | private | unlisted | subscribers_only (default: public)
  tags?: string[]; // Array de tags (opcional)
  keywords?: string[]; // Palabras clave para SEO (opcional)
  language?: string; // Código de idioma ISO 639-1 (default: en)
  isAdult?: boolean; // Contenido adulto (opcional)
  ageRestriction?: number; // 0-21 (opcional)
  requiresPremium?: boolean; // Requiere suscripción premium (opcional)
  allowComments?: boolean; // Permitir comentarios (opcional)
  allowRatings?: boolean; // Permitir calificaciones (opcional)
  allowEmbedding?: boolean; // Permitir embedding (opcional)
  allowDownloads?: boolean; // Permitir descargas (opcional)
  isMonetized?: boolean; // Video monetizado (opcional)
  monetizationType?: MonetizationType; // ads | premium | pay_per_view (opcional)
  adEnabled?: boolean; // Habilitar anuncios (opcional)
  scheduledAt?: string; // Fecha de publicación programada (opcional)
  externalId?: string; // ID externo (YouTube, etc.) (opcional)
  source?: string; // Fuente del video (opcional)
  geoRestrictions?: string[]; // Códigos de países (opcional)
  allowedCountries?: string[]; // Países permitidos (opcional)
  blockedCountries?: string[]; // Países bloqueados (opcional)
  metadata?: Record<string, any>; // Metadata adicional (opcional)
}
```

#### UpdateVideoDto

```typescript
interface UpdateVideoDto {
  title?: string; // 1-255 caracteres
  description?: string;
  shortDescription?: string; // Máximo 500 caracteres
  categoryId?: string; // UUID
  thumbnailUrl?: string;
  status?: VideoStatus; // draft | processing | ready | published | unlisted | private | scheduled | archived | deleted | failed
  visibility?: VideoVisibility; // public | private | unlisted | subscribers_only
  tags?: string[];
  keywords?: string[];
  language?: string;
  isAdult?: boolean;
  ageRestriction?: number; // 0-21
  requiresPremium?: boolean;
  allowComments?: boolean;
  allowRatings?: boolean;
  allowEmbedding?: boolean;
  allowDownloads?: boolean;
  isMonetized?: boolean;
  monetizationType?: MonetizationType;
  adEnabled?: boolean;
  scheduledAt?: string;
  geoRestrictions?: string[];
  allowedCountries?: string[];
  blockedCountries?: string[];
  metadata?: Record<string, any>;
}
```

#### VideoQueryDto (Paginación y Filtros)

```typescript
interface VideoQueryDto {
  // Paginación
  page?: number; // Número de página (default: 1)
  limit?: number; // Items por página (default: 20, max: 100)
  cursor?: string; // Cursor para paginación

  // Ordenamiento
  sortBy?: 'createdAt' | 'publishedAt' | 'views' | 'likes' | 'duration' | 'title'; // Default: createdAt
  sortOrder?: 'asc' | 'desc'; // Default: desc

  // Filtros
  status?: VideoStatus;
  visibility?: VideoVisibility;
  channelId?: string; // UUID
  userId?: string; // UUID
  categoryId?: string; // UUID
  isPublished?: boolean;
  search?: string; // Búsqueda por título/descripción
  tags?: string[]; // Filtrar por tags
  language?: string; // Código de idioma
  minDuration?: number; // Duración mínima en segundos
  maxDuration?: number; // Duración máxima en segundos
  isPremium?: boolean;
  isMonetized?: boolean;
  fromDate?: string; // Fecha desde (ISO)
  toDate?: string; // Fecha hasta (ISO)
}
```

#### CreateVideoQualityDto

```typescript
interface CreateVideoQualityDto {
  quality: string; // "720p" | "1080p" | "480p" | "360p" | "240p" | "2k" | "4k" | "auto"
  url: string; // URL del archivo de video
  resolution?: string; // Ej: "1920x1080"
  bitrate?: number; // Bitrate en kbps
  codec?: string; // Codec de video (h264, h265, etc.)
  container?: string; // Formato de contenedor (mp4, webm, etc.)
  fileSize?: number; // Tamaño del archivo en bytes
}
```

#### CreateSubtitleDto

```typescript
interface CreateSubtitleDto {
  language: string; // Código de idioma
  label: string; // Etiqueta visible (ej: "Spanish")
  url: string; // URL del archivo de subtítulos
  format?: SubtitleFormat; // vtt | srt | ass | sub
  kind?: SubtitleKind; // subtitles | captions | descriptions | chapters | metadata
  isDefault?: boolean; // Subtítulo por defecto
}
```

#### CreateThumbnailDto

```typescript
interface CreateThumbnailDto {
  url: string; // URL de la miniatura
  width?: number; // Ancho en píxeles
  height?: number; // Alto en píxeles
  type?: ThumbnailType; // default | hover | chapter
  isDefault?: boolean; // Miniatura por defecto
}
```

#### RateVideoDto

```typescript
interface RateVideoDto {
  rating: number; // 1 = like, -1 = dislike, 0 = remove rating
}
```

#### PublishVideoDto

```typescript
interface PublishVideoDto {
  publishAt?: string; // Fecha de publicación (ISO) - si no se proporciona, publica inmediatamente
  visibility?: VideoVisibility; // Visibilidad al publicar
}
```

---

### Interfaces de Respuesta

#### Video (Respuesta completa)

```typescript
interface Video {
  // Identificadores
  id: string;
  slug: string;

  // Información básica
  title: string;
  description: string | null;
  shortDescription: string | null;

  // Relaciones
  channelId: string;
  userId: string;
  categoryId: string | null;

  // URLs
  url: string | null;
  originalUrl: string | null;
  hlsUrl: string | null;
  dashUrl: string | null;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  posterUrl: string | null;

  // Metadata del video
  duration: number; // Duración en segundos
  width: number | null;
  height: number | null;
  aspectRatio: string | null;
  frameRate: number | null;
  bitrate: number | null;
  codec: string | null;
  container: string | null;
  fileSize: bigint | null;

  // Estado
  status: VideoStatus;
  visibility: VideoVisibility;
  isPublished: boolean;
  publishedAt: Date | null;
  scheduledAt: Date | null;

  // Restricciones
  isAdult: boolean;
  ageRestriction: number;
  requiresPremium: boolean;
  geoRestrictions: string[];
  allowedCountries: string[];
  blockedCountries: string[];

  // Monetización
  isMonetized: boolean;
  monetizationType: MonetizationType | null;
  adEnabled: boolean;

  // Configuración de interacción
  allowComments: boolean;
  allowRatings: boolean;
  allowEmbedding: boolean;
  allowDownloads: boolean;

  // Estadísticas
  views: number;
  uniqueViews: number;
  likes: number;
  dislikes: number;
  commentsCount: number;
  sharesCount: number;
  favoritesCount: number;
  watchTimeTotal: bigint;
  avgWatchPercentage: number;

  // SEO
  tags: string[];
  keywords: string[];
  language: string;
  captionsAvailable: string[];

  // Metadata
  source: string | null;
  externalId: string | null;
  metadata: Record<string, any>;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  // Relaciones incluidas (opcional)
  channel?: Channel;
  user?: User;
  category?: Category;
  qualities?: VideoFile[];
  subtitles?: Subtitle[];
  thumbnails?: Thumbnail[];
}
```

#### VideoFile (Calidad de video)

```typescript
interface VideoFile {
  id: string;
  videoId: string;
  quality: VideoQuality;
  resolution: string | null;
  bitrate: number | null;
  codec: string | null;
  container: string | null;
  url: string;
  fileSize: bigint | null;
  status: VideoQualityStatus; // queued | processing | ready | failed
  isReady: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Subtitle

```typescript
interface Subtitle {
  id: string;
  videoId: string;
  language: string;
  label: string;
  url: string;
  format: SubtitleFormat;
  kind: SubtitleKind;
  isDefault: boolean;
  status: SubtitleStatus;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Thumbnail

```typescript
interface Thumbnail {
  id: string;
  videoId: string;
  url: string;
  width: number | null;
  height: number | null;
  type: ThumbnailType;
  isDefault: boolean;
  createdAt: Date;
}
```

---

## 🗄️ Modelo de Base de Datos (Prisma)

### Modelo Video (Tabla principal)

```prisma
model Video {
  // Primary key
  id                  String              @id @default(uuid()) @db.Uuid

  // Foreign keys
  channelId           String              @map("channel_id") @db.Uuid
  userId              String              @map("user_id") @db.Uuid
  categoryId          String?             @map("category_id") @db.Uuid

  // Basic information
  title               String              @db.VarChar(255)
  slug                String?             @db.VarChar(255)
  description         String?             @db.Text
  shortDescription    String?             @map("short_description") @db.VarChar(500)

  // URLs and files
  url                 String?             @db.VarChar(500)
  originalUrl         String?             @map("original_url") @db.VarChar(500)
  hlsUrl              String?             @map("hls_url") @db.VarChar(500)
  dashUrl             String?             @map("dash_url") @db.VarChar(500)
  thumbnailUrl        String?             @map("thumbnail_url") @db.VarChar(500)
  previewUrl          String?             @map("preview_url") @db.VarChar(500)
  posterUrl           String?             @map("poster_url") @db.VarChar(500)

  // Video metadata
  duration            Int                 @default(0)
  width               Int?
  height              Int?
  aspectRatio         String?             @map("aspect_ratio") @db.VarChar(10)
  frameRate           Decimal?            @map("frame_rate") @db.Decimal(10, 2)
  bitrate             Int?
  codec               String?             @db.VarChar(50)
  container           String?             @db.VarChar(20)
  fileSize            BigInt?             @map("file_size")

  // Status and visibility
  status              VideoStatus         @default(draft)
  visibility          VideoVisibility     @default(public)
  isPublished         Boolean             @default(false) @map("is_published")
  publishedAt         DateTime?           @map("published_at") @db.Timestamptz(6)
  scheduledAt         DateTime?           @map("scheduled_at") @db.Timestamptz(6)

  // Content restrictions
  isAdult             Boolean             @default(false) @map("is_adult")
  ageRestriction      Int                 @default(0) @map("age_restriction")
  requiresPremium     Boolean             @default(false) @map("requires_premium")
  geoRestrictions     Json                @default("[]") @map("geo_restrictions") @db.JsonB
  allowedCountries    Json                @default("[]") @map("allowed_countries") @db.JsonB
  blockedCountries    Json                @default("[]") @map("blocked_countries") @db.JsonB

  // Monetization
  isMonetized         Boolean             @default(false) @map("is_monetized")
  monetizationType    MonetizationType?   @map("monetization_type")
  adEnabled           Boolean             @default(false) @map("ad_enabled")

  // Interaction settings
  allowComments       Boolean             @default(true) @map("allow_comments")
  allowRatings        Boolean             @default(true) @map("allow_ratings")
  allowEmbedding      Boolean             @default(true) @map("allow_embedding")
  allowDownloads      Boolean             @default(false) @map("allow_downloads")

  // Statistics
  views               Int                 @default(0)
  uniqueViews         Int                 @default(0) @map("unique_views")
  likes               Int                 @default(0)
  dislikes            Int                 @default(0)
  commentsCount       Int                 @default(0) @map("comments_count")
  sharesCount         Int                 @default(0) @map("shares_count")
  favoritesCount      Int                 @default(0) @map("favorites_count")
  watchTimeTotal      BigInt              @default(0) @map("watch_time_total")
  avgWatchPercentage  Decimal             @default(0) @map("avg_watch_percentage") @db.Decimal(5, 2)

  // SEO and discovery
  tags                Json                @default("[]") @db.JsonB
  keywords            Json                @default("[]") @db.JsonB
  language            String              @default("en") @db.VarChar(2)
  captionsAvailable   Json                @default("[]") @map("captions_available") @db.JsonB

  // Additional metadata
  source              String?             @db.VarChar(50)
  externalId          String?             @map("external_id") @db.VarChar(255)
  metadata            Json                @default("{}") @db.JsonB

  // Audit timestamps
  createdAt           DateTime            @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt           DateTime            @updatedAt @map("updated_at") @db.Timestamptz(6)
  deletedAt           DateTime?           @map("deleted_at") @db.Timestamptz(6)

  // Relations
  channel             Channel             @relation("ChannelVideos", fields: [channelId], references: [id], onDelete: Cascade)
  user                User                @relation(fields: [userId], references: [id], onDelete: Cascade)
  category            Category?           @relation(fields: [categoryId], references: [id], onDelete: SetNull)
  qualities           VideoFile[]
  subtitles           Subtitle[]
  thumbnails          Thumbnail[]
  comments            Comment[]
  ratings             VideoRating[]
  watchHistory        WatchHistory[]

  @@map("videos")
}
```

### Modelo VideoFile (Calidades)

```prisma
model VideoFile {
  // Primary key
  id                  String              @id @default(uuid()) @db.Uuid

  // Foreign key
  videoId             String              @map("video_id") @db.Uuid

  // Quality information
  quality             VideoQuality        @map("quality")
  resolution          String?             @db.VarChar(20)
  bitrate             Int?
  codec               String?             @db.VarChar(50)
  container           String?             @db.VarChar(20)

  // File information
  url                 String              @db.VarChar(500)
  fileSize            BigInt?             @map("file_size")

  // Status
  status              VideoQualityStatus  @default(processing)
  isReady             Boolean             @default(false) @map("is_ready")

  // Audit timestamps
  createdAt           DateTime            @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt           DateTime            @updatedAt @map("updated_at") @db.Timestamptz(6)

  // Relations
  video               Video               @relation(fields: [videoId], references: [id], onDelete: Cascade)

  @@unique([videoId, quality])
  @@map("video_files")
}
```

### Enums del Video

```prisma
enum VideoStatus {
  draft           // Borrador
  processing      // Procesando
  ready           // Listo para publicar
  published       // Publicado
  unlisted        // No listado
  private         // Privado
  scheduled       // Programado
  archived        // Archivado
  deleted         // Eliminado
  failed          // Falló el procesamiento
}

enum VideoVisibility {
  public              // Público
  private             // Privado
  unlisted            // No listado (accesible con link)
  subscribers_only    // Solo suscriptores
}

enum MonetizationType {
  ads             // Anuncios
  premium         // Premium/Suscripción
  pay_per_view    // Pago por ver
}

enum VideoQuality {
  auto            // Calidad automática
  fourk           // 4K (3840x2160)
  twok            // 2K (2560x1440)
  p1080           // 1080p Full HD
  p720            // 720p HD
  p480            // 480p SD
  p360            // 360p
  p240            // 240p
}

enum VideoQualityStatus {
  queued          // En cola
  processing      // Procesando
  ready           // Listo
  failed          // Falló
}

enum SubtitleFormat {
  vtt             // WebVTT
  srt             // SubRip
  ass             // Advanced SubStation
  sub             // MicroDVD
}

enum SubtitleKind {
  subtitles       // Subtítulos normales
  captions        // Subtítulos con descripciones
  descriptions    // Descripciones de audio
  chapters        // Capítulos
  metadata        // Metadata
}

enum ThumbnailType {
  default         // Miniatura por defecto
  hover           // Miniatura al pasar el mouse
  chapter         // Miniatura de capítulo
}
```

---

## 🗺️ Mapa de Rutas Completo

### Rutas Públicas (No requieren autenticación)

| Método | Ruta                         | Descripción                         |
| ------ | ---------------------------- | ----------------------------------- |
| GET    | `/videos`                    | Obtener todos los videos publicados |
| GET    | `/videos/trending`           | Obtener videos en tendencia         |
| GET    | `/videos/search?q={query}`   | Buscar videos                       |
| GET    | `/videos/slug/:slug`         | Obtener video por slug              |
| GET    | `/videos/:id`                | Obtener video por ID                |
| GET    | `/videos/:id/related`        | Obtener videos relacionados         |
| GET    | `/videos/:id/qualities`      | Obtener calidades disponibles       |
| GET    | `/videos/:id/subtitles`      | Obtener subtítulos del video        |
| GET    | `/videos/:id/thumbnails`     | Obtener miniaturas del video        |
| POST   | `/videos/:id/view`           | Incrementar contador de vistas      |
| GET    | `/videos/channel/:channelId` | Obtener videos de un canal          |

### Rutas Protegidas - Gestión de Videos (Requieren Bearer Token)

| Método | Ruta                     | Descripción                       |
| ------ | ------------------------ | --------------------------------- |
| POST   | `/videos`                | Crear nuevo video                 |
| POST   | `/videos/upload`         | Subir archivo de video            |
| PUT    | `/videos/:id`            | Actualizar video                  |
| PATCH  | `/videos/:id/status`     | Actualizar estado del video       |
| PATCH  | `/videos/:id/visibility` | Actualizar visibilidad            |
| PATCH  | `/videos/:id/metadata`   | Actualizar metadata               |
| DELETE | `/videos/:id`            | Eliminar video (soft/hard delete) |

### Rutas Protegidas - Publicación

| Método | Ruta                    | Descripción       |
| ------ | ----------------------- | ----------------- |
| POST   | `/videos/:id/publish`   | Publicar video    |
| POST   | `/videos/:id/unpublish` | Despublicar video |

### Rutas Protegidas - Estadísticas y Analytics

| Método | Ruta                    | Descripción                    |
| ------ | ----------------------- | ------------------------------ |
| PATCH  | `/videos/:id/stats`     | Actualizar estadísticas        |
| GET    | `/videos/:id/stats`     | Obtener estadísticas del video |
| GET    | `/videos/:id/analytics` | Obtener analytics detallados   |

### Rutas Protegidas - Calificaciones

| Método | Ruta                 | Descripción                      |
| ------ | -------------------- | -------------------------------- |
| POST   | `/videos/:id/rate`   | Calificar video (like/dislike)   |
| GET    | `/videos/:id/rating` | Obtener calificación del usuario |

### Rutas Protegidas - Gestión de Calidades

| Método | Ruta                               | Descripción              |
| ------ | ---------------------------------- | ------------------------ |
| POST   | `/videos/:id/qualities`            | Agregar calidad de video |
| DELETE | `/videos/:id/qualities/:qualityId` | Eliminar calidad         |

### Rutas Protegidas - Gestión de Subtítulos

| Método | Ruta                                | Descripción          |
| ------ | ----------------------------------- | -------------------- |
| POST   | `/videos/:id/subtitles`             | Agregar subtítulo    |
| PATCH  | `/videos/:id/subtitles/:subtitleId` | Actualizar subtítulo |
| DELETE | `/videos/:id/subtitles/:subtitleId` | Eliminar subtítulo   |

### Rutas Protegidas - Gestión de Miniaturas

| Método | Ruta                                          | Descripción                      |
| ------ | --------------------------------------------- | -------------------------------- |
| POST   | `/videos/:id/thumbnails`                      | Agregar miniatura                |
| PATCH  | `/videos/:id/thumbnails/:thumbnailId/default` | Establecer miniatura por defecto |
| DELETE | `/videos/:id/thumbnails/:thumbnailId`         | Eliminar miniatura               |

### Rutas Protegidas - YouTube Sync

| Método | Ruta                          | Descripción               |
| ------ | ----------------------------- | ------------------------- |
| POST   | `/videos/import/youtube`      | Importar video de YouTube |
| POST   | `/videos/import/youtube/bulk` | Importar múltiples videos |
| POST   | `/videos/:id/sync/youtube`    | Sincronizar con YouTube   |

### Rutas Protegidas - Procesamiento

| Método | Ruta                            | Descripción                     |
| ------ | ------------------------------- | ------------------------------- |
| POST   | `/videos/:id/process`           | Iniciar procesamiento           |
| GET    | `/videos/:id/processing/status` | Obtener estado de procesamiento |
| POST   | `/videos/:id/processing/cancel` | Cancelar procesamiento          |

### Rutas Protegidas - Mis Videos

| Método | Ruta                | Descripción        |
| ------ | ------------------- | ------------------ |
| GET    | `/videos/me/videos` | Obtener mis videos |

### Rutas Protegidas - Admin

| Método | Ruta                | Descripción              | Roles             |
| ------ | ------------------- | ------------------------ | ----------------- |
| GET    | `/videos/admin/all` | Obtener todos los videos | admin, superadmin |
| DELETE | `/videos/admin/:id` | Eliminar cualquier video | admin, superadmin |

---

## 🔐 Endpoints Detallados

### 1. Obtener Todos los Videos

**Endpoint:** `GET /videos`

**Query Parameters:**

```typescript
{
  page?: number;          // Default: 1
  limit?: number;         // Default: 20, Max: 100
  sortBy?: string;        // createdAt | publishedAt | views | likes
  sortOrder?: string;     // asc | desc (default: desc)
  search?: string;        // Buscar en título/descripción
  categoryId?: string;    // UUID de categoría
  tags?: string[];        // Array de tags
  language?: string;      // Código de idioma
  minDuration?: number;   // Duración mínima en segundos
  maxDuration?: number;   // Duración máxima en segundos
}
```

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Mi Video Increíble",
      "slug": "mi-video-increible-abc123",
      "description": "Descripción del video",
      "thumbnailUrl": "https://example.com/thumbnail.jpg",
      "duration": 320,
      "views": 1500,
      "likes": 120,
      "dislikes": 5,
      "channelId": "channel-uuid",
      "userId": "user-uuid",
      "status": "published",
      "visibility": "public",
      "isPublished": true,
      "publishedAt": "2026-01-10T10:00:00.000Z",
      "createdAt": "2026-01-09T15:00:00.000Z",
      "updatedAt": "2026-01-10T10:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

---

### 2. Crear Video

**Endpoint:** `POST /videos`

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
  "title": "Mi Nuevo Video",
  "description": "Descripción completa del video",
  "shortDescription": "Descripción corta",
  "channelId": "channel-uuid",
  "categoryId": "category-uuid",
  "tags": ["tecnología", "tutorial", "programación"],
  "keywords": ["javascript", "nodejs", "backend"],
  "visibility": "public",
  "language": "es",
  "allowComments": true,
  "allowRatings": true
}
```

**Response (201 Created):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Mi Nuevo Video",
  "slug": "mi-nuevo-video-abc123",
  "channelId": "channel-uuid",
  "userId": "user-uuid",
  "status": "draft",
  "visibility": "public",
  "createdAt": "2026-01-11T12:00:00.000Z"
}
```

---

### 3. Subir Video

**Endpoint:** `POST /videos/upload`

**Headers:**

```json
{
  "Content-Type": "multipart/form-data",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body (FormData):**

```
file: (binary video file)
title: "Mi Video Subido"
description: "Descripción del video"
channelId: "channel-uuid"
categoryId: "category-uuid"
visibility: "public"
tags: "tecnología,tutorial,programación"
```

**Response (201 Created):**

```json
{
  "video": {
    "id": "video-uuid",
    "title": "Mi Video Subido",
    "status": "processing"
  },
  "processingJobId": "job-uuid",
  "message": "Video uploaded and processing started"
}
```

---

### 4. Actualizar Video

**Endpoint:** `PUT /videos/:id`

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
  "title": "Título Actualizado",
  "description": "Nueva descripción",
  "tags": ["nuevo", "tag"],
  "visibility": "unlisted"
}
```

**Response (200 OK):**

```json
{
  "id": "video-uuid",
  "title": "Título Actualizado",
  "updatedAt": "2026-01-11T12:30:00.000Z"
}
```

---

### 5. Publicar Video

**Endpoint:** `POST /videos/:id/publish`

**Headers:**

```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body (opcional):**

```json
{
  "publishAt": "2026-01-15T10:00:00.000Z",
  "visibility": "public"
}
```

**Response (200 OK):**

```json
{
  "id": "video-uuid",
  "status": "published",
  "isPublished": true,
  "publishedAt": "2026-01-11T12:00:00.000Z"
}
```

---

### 6. Calificar Video (Like/Dislike)

**Endpoint:** `POST /videos/:id/rate`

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
  "rating": 1
}
```

- `rating: 1` = Like
- `rating: -1` = Dislike
- `rating: 0` = Remover calificación

**Response (200 OK):**

```json
{
  "videoId": "video-uuid",
  "userId": "user-uuid",
  "rating": 1,
  "createdAt": "2026-01-11T12:00:00.000Z"
}
```

---

### 7. Agregar Calidad de Video

**Endpoint:** `POST /videos/:id/qualities`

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
  "quality": "720p",
  "url": "https://cdn.example.com/video-720p.mp4",
  "resolution": "1280x720",
  "bitrate": 2500,
  "codec": "h264",
  "container": "mp4",
  "fileSize": 52428800
}
```

**Response (201 Created):**

```json
{
  "id": "quality-uuid",
  "videoId": "video-uuid",
  "quality": "p720",
  "url": "https://cdn.example.com/video-720p.mp4",
  "isReady": false,
  "status": "processing"
}
```

---

### 8. Agregar Subtítulo

**Endpoint:** `POST /videos/:id/subtitles`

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
  "language": "es",
  "label": "Spanish",
  "url": "https://cdn.example.com/subtitles/es.vtt",
  "format": "vtt",
  "kind": "subtitles",
  "isDefault": true
}
```

**Response (201 Created):**

```json
{
  "id": "subtitle-uuid",
  "videoId": "video-uuid",
  "language": "es",
  "label": "Spanish",
  "url": "https://cdn.example.com/subtitles/es.vtt",
  "isDefault": true
}
```

---

### 9. Agregar Miniatura

**Endpoint:** `POST /videos/:id/thumbnails`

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
  "url": "https://cdn.example.com/thumbnail.jpg",
  "width": 1280,
  "height": 720,
  "type": "default",
  "isDefault": true
}
```

**Response (201 Created):**

```json
{
  "id": "thumbnail-uuid",
  "videoId": "video-uuid",
  "url": "https://cdn.example.com/thumbnail.jpg",
  "isDefault": true
}
```

---

### 10. Incrementar Vista

**Endpoint:** `POST /videos/:id/view`

**Query Parameters:**

```
unique: true | false  (default: false)
```

**Headers (opcional para usuarios autenticados):**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (204 No Content)**

---

### 11. Obtener Estadísticas del Video

**Endpoint:** `GET /videos/:id/stats`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (200 OK):**

```json
{
  "videoId": "video-uuid",
  "views": 15000,
  "uniqueViews": 12000,
  "likes": 1200,
  "dislikes": 45,
  "commentsCount": 230,
  "sharesCount": 180,
  "favoritesCount": 450,
  "watchTimeTotal": 4800000,
  "avgWatchPercentage": 65.5,
  "engagementRate": 8.5
}
```

---

### 12. Buscar Videos

**Endpoint:** `GET /videos/search?q={query}`

**Query Parameters:**

```typescript
{
  q: string;              // Query de búsqueda (obligatorio)
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  categoryId?: string;
  language?: string;
}
```

**Response (200 OK):**

```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3,
    "query": "nodejs tutorial"
  }
}
```

---

### 13. Obtener Videos en Tendencia

**Endpoint:** `GET /videos/trending`

**Query Parameters:**

```typescript
{
  limit?: number;         // Default: 20, Max: 100
  timeframe?: string;     // today | week | month | year
  categoryId?: string;
  language?: string;
}
```

**Response (200 OK):**

```json
{
  "data": [...],
  "meta": {
    "limit": 20,
    "timeframe": "week"
  }
}
```

---

### 14. Eliminar Video

**Endpoint:** `DELETE /videos/:id`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Query Parameters:**

```
permanent: true | false  (default: false)
```

**Response (204 No Content)**

---

## 📝 Ejemplos de Integración

### React/Next.js - Cliente de Videos

```typescript
import axios from 'axios';

const videoApi = axios.create({
  baseURL: 'http://localhost:4000/api/videos',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token
videoApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Servicios de Video
class VideoService {
  // Obtener videos
  async getVideos(params = {}) {
    const response = await videoApi.get('/', { params });
    return response.data;
  }

  // Buscar videos
  async searchVideos(query, params = {}) {
    const response = await videoApi.get('/search', {
      params: { q: query, ...params },
    });
    return response.data;
  }

  // Obtener video por ID
  async getVideoById(id) {
    const response = await videoApi.get(`/${id}`);
    return response.data;
  }

  // Crear video
  async createVideo(videoData) {
    const response = await videoApi.post('/', videoData);
    return response.data;
  }

  // Subir video
  async uploadVideo(file, metadata) {
    const formData = new FormData();
    formData.append('file', file);
    Object.keys(metadata).forEach((key) => {
      if (Array.isArray(metadata[key])) {
        formData.append(key, metadata[key].join(','));
      } else {
        formData.append(key, metadata[key]);
      }
    });

    const response = await videoApi.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log(`Upload Progress: ${percentCompleted}%`);
      },
    });
    return response.data;
  }

  // Actualizar video
  async updateVideo(id, updates) {
    const response = await videoApi.put(`/${id}`, updates);
    return response.data;
  }

  // Publicar video
  async publishVideo(id, publishData = {}) {
    const response = await videoApi.post(`/${id}/publish`, publishData);
    return response.data;
  }

  // Calificar video
  async rateVideo(id, rating) {
    const response = await videoApi.post(`/${id}/rate`, { rating });
    return response.data;
  }

  // Incrementar vista
  async incrementView(id, unique = true) {
    await videoApi.post(`/${id}/view`, null, {
      params: { unique },
    });
  }

  // Obtener estadísticas
  async getStats(id) {
    const response = await videoApi.get(`/${id}/stats`);
    return response.data;
  }

  // Agregar calidad
  async addQuality(id, qualityData) {
    const response = await videoApi.post(`/${id}/qualities`, qualityData);
    return response.data;
  }

  // Agregar subtítulo
  async addSubtitle(id, subtitleData) {
    const response = await videoApi.post(`/${id}/subtitles`, subtitleData);
    return response.data;
  }

  // Agregar miniatura
  async addThumbnail(id, thumbnailData) {
    const response = await videoApi.post(`/${id}/thumbnails`, thumbnailData);
    return response.data;
  }

  // Eliminar video
  async deleteVideo(id, permanent = false) {
    await videoApi.delete(`/${id}`, {
      params: { permanent },
    });
  }
}

export default new VideoService();
```

### Uso en Componente React

```typescript
import React, { useEffect, useState } from 'react';
import VideoService from './services/VideoService';

function VideoList() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadVideos();
  }, [page]);

  const loadVideos = async () => {
    try {
      setLoading(true);
      const data = await VideoService.getVideos({
        page,
        limit: 20,
        sortBy: 'publishedAt',
        sortOrder: 'desc'
      });
      setVideos(data.data);
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (videoId) => {
    try {
      await VideoService.rateVideo(videoId, 1);
      // Actualizar UI
      loadVideos();
    } catch (error) {
      console.error('Error rating video:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="video-grid">
      {videos.map(video => (
        <div key={video.id} className="video-card">
          <img src={video.thumbnailUrl} alt={video.title} />
          <h3>{video.title}</h3>
          <p>{video.views} views</p>
          <button onClick={() => handleLike(video.id)}>
            👍 {video.likes}
          </button>
        </div>
      ))}
    </div>
  );
}

export default VideoList;
```

---

## 🚨 Códigos de Error Comunes

| Código | Descripción                                       |
| ------ | ------------------------------------------------- |
| 200    | OK - Petición exitosa                             |
| 201    | Created - Video creado exitosamente               |
| 204    | No Content - Acción exitosa sin contenido         |
| 400    | Bad Request - Datos inválidos                     |
| 401    | Unauthorized - Token inválido o no proporcionado  |
| 403    | Forbidden - No tienes permisos para esta acción   |
| 404    | Not Found - Video no encontrado                   |
| 409    | Conflict - Conflicto de estado                    |
| 413    | Payload Too Large - Archivo demasiado grande      |
| 415    | Unsupported Media Type - Formato no soportado     |
| 422    | Unprocessable Entity - Errores de validación      |
| 429    | Too Many Requests - Límite de peticiones excedido |
| 500    | Internal Server Error - Error del servidor        |

---

## 📞 Soporte

Para más información, consulta:

- Swagger UI: http://localhost:4000/api/docs
- Documentación de Auth: `/docs/AUTH.md`
- Documentación de API: `/docs/API.md`
