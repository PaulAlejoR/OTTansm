# Estructura de Datos de la API - OTT Platform

Este documento define la estructura completa de datos que debe ser compartida entre el frontend y
backend de la plataforma OTT.

## 📋 Tabla de Contenido

1. [Entidades Base](#entidades-base)
2. [DTOs de Request/Response](#dtos-de-requestresponse)
3. [Schemas de Validación](#schemas-de-validación)
4. [Estructura de Paginación](#estructura-de-paginación)
5. [Códigos de Error](#códigos-de-error)
6. [Enumeraciones](#enumeraciones)

---

## 🎯 Entidades Base

### User

```typescript
interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  USER = 'user',
  MODERATOR = 'moderator',
  GUEST = 'guest',
}
```

### Video

```typescript
interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  duration: number;
  views: number;
  likes: number;
  dislikes: number;
  channelId: string;
  categoryId: string;
  tags: string[];
  privacy: VideoPrivacy;
  status: VideoStatus;
  quality: VideoQuality;
  uploadedAt: Date;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

enum VideoPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  SUBSCRIBERS = 'subscribers',
}

enum VideoStatus {
  UPLOADING = 'uploading',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
  DELETED = 'deleted',
}
```

### Channel

```typescript
interface Channel {
  id: string;
  name: string;
  handle: string;
  description?: string;
  logo?: string;
  banner?: string;
  userId: string;
  subscribersCount: number;
  videosCount: number;
  totalViews: number;
  categoryId: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Stream

```typescript
interface Stream {
  id: string;
  title: string;
  description?: string;
  streamUrl: string;
  thumbnail?: string;
  channelId: string;
  categoryId: string;
  status: StreamStatus;
  viewersCount: number;
  startedAt?: Date;
  endedAt?: Date;
  scheduledFor?: Date;
  createdAt: Date;
  updatedAt: Date;
}

enum StreamStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  ENDED = 'ended',
  CANCELLED = 'cancelled',
}
```

### Comment

```typescript
interface Comment {
  id: string;
  content: string;
  videoId: string;
  userId: string;
  parentCommentId?: string;
  likesCount: number;
  repliesCount: number;
  status: CommentStatus;
  isPinned: boolean;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
}

enum CommentStatus {
  PUBLISHED = 'published',
  PENDING = 'pending',
  HELD_FOR_REVIEW = 'held_for_review',
  REJECTED = 'rejected',
  DELETED = 'deleted',
}
```

---

## 📨 DTOs de Request/Response

### Autenticación

#### POST /api/auth/register

**Request:**

```typescript
{
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  acceptTerms: boolean;
}
```

**Response:**

```typescript
{
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }
}
```

#### POST /api/auth/login

**Request:**

```typescript
{
  email: string;
  password: string;
  rememberMe?: boolean;
}
```

**Response:**

```typescript
{
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  };
  requiresTwoFactor?: boolean;
}
```

#### POST /api/auth/forgot-password

**Request:**

```typescript
{
  email: string;
}
```

**Response:**

```typescript
{
  message: string;
  sentTo: string;
}
```

#### POST /api/auth/reset-password

**Request:**

```typescript
{
  token: string;
  password: string;
  confirmPassword: string;
}
```

**Response:**

```typescript
{
  message: string;
}
```

### Videos

#### POST /api/videos/upload

**Request (multipart/form-data):**

```typescript
{
  file: File;
  title: string;
  description: string;
  categoryId: string;
  tags: string[];
  privacy: VideoPrivacy;
  thumbnail?: File;
  monetization?: {
    enabled: boolean;
    adsEnabled?: boolean;
  };
}
```

**Response:**

```typescript
{
  video: Video;
  uploadUrl: string;
}
```

#### GET /api/videos/:id

**Response:**

```typescript
{
  video: Video;
  channel: Channel;
  recommendations: Video[];
}
```

#### GET /api/videos

**Query Parameters:**

```typescript
{
  page?: number;
  pageSize?: number;
  categoryId?: string;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'most_viewed' | 'trending';
}
```

**Response:**

```typescript
{
  data: Video[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}
```

#### PUT /api/videos/:id

**Request:**

```typescript
{
  title?: string;
  description?: string;
  categoryId?: string;
  tags?: string[];
  privacy?: VideoPrivacy;
  thumbnail?: File;
}
```

**Response:**

```typescript
{
  video: Video;
}
```

#### DELETE /api/videos/:id

**Request:**

```typescript
{
  permanentDelete?: boolean;
}
```

**Response:**

```typescript
{
  message: string;
}
```

### Canales

#### POST /api/channels

**Request:**

```typescript
{
  name: string;
  handle: string;
  description?: string;
  categoryId: string;
  logo?: File;
  banner?: File;
  country?: string;
}
```

**Response:**

```typescript
{
  channel: Channel;
}
```

#### GET /api/channels/:id

**Response:**

```typescript
{
  channel: Channel;
  videos: Video[];
  playlists: Playlist[];
  stats: {
    subscribersCount: number;
    totalViews: number;
    averageViews: number;
  };
}
```

#### PUT /api/channels/:id

**Request:**

```typescript
{
  name?: string;
  description?: string;
  categoryId?: string;
  logo?: File;
  banner?: File;
  links?: Array<{
    title: string;
    url: string;
  }>;
}
```

**Response:**

```typescript
{
  channel: Channel;
}
```

#### POST /api/channels/:id/subscribe

**Request:**

```typescript
{
  notifications?: 'all' | 'personalized' | 'none';
}
```

**Response:**

```typescript
{
  subscription: {
    channelId: string;
    userId: string;
    notifications: string;
    subscribedAt: Date;
  }
}
```

### Comentarios

#### POST /api/comments

**Request:**

```typescript
{
  videoId: string;
  content: string;
  parentCommentId?: string;
}
```

**Response:**

```typescript
{
  comment: Comment;
}
```

#### PUT /api/comments/:id

**Request:**

```typescript
{
  content: string;
}
```

**Response:**

```typescript
{
  comment: Comment;
}
```

#### DELETE /api/comments/:id

**Response:**

```typescript
{
  message: string;
}
```

#### POST /api/comments/:id/like

**Response:**

```typescript
{
  comment: Comment;
}
```

#### GET /api/videos/:videoId/comments

**Query Parameters:**

```typescript
{
  page?: number;
  pageSize?: number;
  sortBy?: 'newest' | 'oldest' | 'most_liked';
}
```

**Response:**

```typescript
{
  data: Comment[];
  pagination: PaginationMetadata;
}
```

### Streams

#### POST /api/streams/setup

**Request:**

```typescript
{
  title: string;
  description?: string;
  categoryId: string;
  tags: string[];
  thumbnail?: File;
  privacy: StreamPrivacy;
  chatEnabled?: boolean;
  scheduledFor?: Date;
}
```

**Response:**

```typescript
{
  stream: Stream;
  streamKey: string;
  rtmpUrl: string;
  ingestUrl: string;
}
```

#### POST /api/streams/:id/start

**Response:**

```typescript
{
  stream: Stream;
  status: 'live';
}
```

#### POST /api/streams/:id/stop

**Request:**

```typescript
{
  saveRecording?: boolean;
}
```

**Response:**

```typescript
{
  stream: Stream;
  recordingUrl?: string;
}
```

#### GET /api/streams/:id/chat

**Query Parameters:**

```typescript
{
  since?: Date;
  limit?: number;
}
```

**Response:**

```typescript
{
  messages: ChatMessage[];
  nextCursor?: string;
}
```

#### POST /api/streams/:id/chat

**Request:**

```typescript
{
  message: string;
  isSuperChat?: boolean;
  amount?: number;
}
```

**Response:**

```typescript
{
  chatMessage: ChatMessage;
}
```

### Playlists

#### POST /api/playlists

**Request:**

```typescript
{
  title: string;
  description?: string;
  privacy: PlaylistPrivacy;
  thumbnail?: File;
  videoIds?: string[];
}
```

**Response:**

```typescript
{
  playlist: Playlist;
}
```

#### POST /api/playlists/:id/videos

**Request:**

```typescript
{
  videoId: string;
  position?: number;
  note?: string;
}
```

**Response:**

```typescript
{
  playlistItem: PlaylistItem;
}
```

#### DELETE /api/playlists/:id/videos/:itemId

**Response:**

```typescript
{
  message: string;
}
```

#### PUT /api/playlists/:id/reorder

**Request:**

```typescript
{
  items: Array<{
    itemId: string;
    position: number;
  }>;
}
```

**Response:**

```typescript
{
  playlist: Playlist;
}
```

---

## ✅ Schemas de Validación

Todos los schemas de validación se encuentran en:

- `src/lib/validation/schemas/auth.schema.ts`
- `src/lib/validation/schemas/video.schema.ts`
- `src/lib/validation/schemas/user.schema.ts`
- `src/lib/validation/schemas/comment.schema.ts`
- `src/lib/validation/schemas/stream.schema.ts`
- `src/lib/validation/schemas/playlist.schema.ts`
- `src/lib/validation/schemas/channel.schema.ts`

Estos schemas utilizan **Zod** para validación y pueden ser utilizados tanto en el frontend como en
el backend (si el backend usa TypeScript/Node.js).

---

## 📄 Estructura de Paginación

### PaginatedData<T>

```typescript
interface PaginatedData<T> {
  data: T[];
  pagination: PaginationMetadata;
}

interface PaginationMetadata {
  page: number; // Página actual (1-indexed)
  pageSize: number; // Elementos por página
  totalItems: number; // Total de elementos
  totalPages: number; // Total de páginas
  hasNext: boolean; // Hay siguiente página
  hasPrevious: boolean; // Hay página anterior
}
```

### Uso en Request

```typescript
// Query parameters para paginación
{
  page?: number;      // Default: 1
  pageSize?: number;  // Default: 20, Max: 100
}
```

---

## ❌ Códigos de Error

### ApiError Structure

```typescript
interface ApiError {
  code: string;
  message: string;
  statusCode: number;
  details?: ErrorDetails;
  timestamp: string;
  path?: string;
  method?: string;
}

interface ErrorDetails {
  field?: string;
  constraint?: string;
  value?: unknown;
  errors?: ValidationError[];
}

interface ValidationError {
  field: string;
  message: string;
  value?: unknown;
  constraints?: string[];
}
```

### Códigos de Error Comunes

| Código                  | Status | Descripción                     |
| ----------------------- | ------ | ------------------------------- |
| `BAD_REQUEST`           | 400    | Solicitud mal formada           |
| `UNAUTHORIZED`          | 401    | No autenticado                  |
| `FORBIDDEN`             | 403    | Sin permisos                    |
| `NOT_FOUND`             | 404    | Recurso no encontrado           |
| `CONFLICT`              | 409    | Conflicto (ej: email ya existe) |
| `VALIDATION_ERROR`      | 422    | Error de validación             |
| `TOO_MANY_REQUESTS`     | 429    | Límite de rate excedido         |
| `INTERNAL_SERVER_ERROR` | 500    | Error del servidor              |

### Ejemplos de Respuestas de Error

#### Validación

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Validation failed",
  "statusCode": 422,
  "details": {
    "errors": [
      {
        "field": "email",
        "message": "Email inválido",
        "value": "invalid-email"
      },
      {
        "field": "password",
        "message": "La contraseña debe tener al menos 8 caracteres",
        "value": "123"
      }
    ]
  },
  "timestamp": "2025-12-18T10:30:00.000Z",
  "path": "/api/auth/register",
  "method": "POST"
}
```

#### No encontrado

```json
{
  "code": "NOT_FOUND",
  "message": "Video not found",
  "statusCode": 404,
  "timestamp": "2025-12-18T10:30:00.000Z",
  "path": "/api/videos/123",
  "method": "GET"
}
```

#### No autorizado

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required",
  "statusCode": 401,
  "timestamp": "2025-12-18T10:30:00.000Z",
  "path": "/api/videos/upload",
  "method": "POST"
}
```

---

## 🔢 Enumeraciones

### UserRole

```typescript
enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  USER = 'user',
  MODERATOR = 'moderator',
  GUEST = 'guest',
}
```

### VideoPrivacy

```typescript
enum VideoPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  SUBSCRIBERS = 'subscribers',
}
```

### VideoQuality

```typescript
enum VideoQuality {
  P144 = '144p',
  P240 = '240p',
  P360 = '360p',
  P480 = '480p',
  P720 = '720p',
  P1080 = '1080p',
  P1440 = '1440p',
  P2160 = '2160p',
}
```

### StreamStatus

```typescript
enum StreamStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  ENDED = 'ended',
  CANCELLED = 'cancelled',
}
```

### CommentStatus

```typescript
enum CommentStatus {
  PUBLISHED = 'published',
  PENDING = 'pending',
  HELD_FOR_REVIEW = 'held_for_review',
  REJECTED = 'rejected',
  DELETED = 'deleted',
}
```

### PlaylistPrivacy

```typescript
enum PlaylistPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
}
```

---

## 🔐 Autenticación

### Headers Requeridos

```
Authorization: Bearer <access_token>
```

### Tokens

- **Access Token**: JWT válido por 15 minutos
- **Refresh Token**: JWT válido por 7 días

### Refresh Token Flow

```typescript
// POST /api/auth/refresh
{
  refreshToken: string;
}

// Response
{
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
```

---

## 📦 Upload de Archivos

### Multipart/Form-Data

Los endpoints que aceptan archivos usan `multipart/form-data`:

```typescript
// Headers
Content-Type: multipart/form-data

// Body
{
  file: File;           // Archivo binario
  title: string;        // Metadatos
  description: string;
  // ... otros campos
}
```

### Límites de Tamaño

- **Videos**: 10GB máximo
- **Imágenes**: 10MB máximo
- **Documentos**: 50MB máximo

---

## 🔄 WebSocket Events (Streaming)

### Conexión

```typescript
const socket = io('wss://api.example.com/streams/:streamId');
```

### Events

#### Client → Server

```typescript
// Enviar mensaje al chat
socket.emit('chat:message', {
  message: string;
  isSuperChat?: boolean;
  amount?: number;
});

// Reaccionar en vivo
socket.emit('stream:reaction', {
  type: 'like' | 'love' | 'wow';
});
```

#### Server → Client

```typescript
// Nuevo mensaje en el chat
socket.on('chat:message', (data: ChatMessage) => {});

// Cambio de viewersCount
socket.on('stream:viewers', (data: { count: number }) => {});

// Stream terminado
socket.on('stream:ended', (data: { endedAt: Date }) => {});

// Estadísticas en tiempo real
socket.on('stream:stats', (data: StreamStats) => {});
```

---

## 🎯 Rate Limiting

### Límites por Endpoint

| Endpoint             | Límite       | Ventana    |
| -------------------- | ------------ | ---------- |
| `/api/auth/login`    | 5 requests   | 15 minutos |
| `/api/auth/register` | 3 requests   | 1 hora     |
| `/api/videos/upload` | 10 requests  | 1 hora     |
| `/api/comments`      | 30 requests  | 1 minuto   |
| Otros endpoints      | 100 requests | 1 minuto   |

### Headers de Rate Limit

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640000000
```

---

## 📚 Recursos Adicionales

- [Documentación de API completa](./api/README.md)
- [Guía de integración](./guides/INTEGRATION.md)
- [Ejemplos de uso](./api/examples/)
- [Changelog](./CHANGELOG.md)

---

**Versión:** 1.0.0  
**Última actualización:** 18 de diciembre de 2025  
**Mantenido por:** Equipo de Desarrollo OTT Platform
