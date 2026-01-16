# Playlist Module

Módulo de gestión de playlists para la plataforma OTT. Permite a los usuarios crear, organizar y compartir colecciones de videos con control de visibilidad, reordenamiento de videos y estadísticas de uso.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### PlaylistResponse

```typescript
interface PlaylistResponse {
  id: string;
  userId: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  visibility: PlaylistVisibility;
  videosCount: number;
  viewsCount: number;
  likesCount: number;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    username: string;
    avatarUrl?: string;
  };
  videos?: VideoInPlaylist[];
  isOwner?: boolean;
}
```

### VideoInPlaylist

```typescript
interface VideoInPlaylist {
  id: string;
  videoId: string;
  position: number;
  createdAt: Date;
  video?: {
    id: string;
    title: string;
    slug?: string;
    thumbnailUrl?: string;
    duration?: number;
    viewsCount: number;
    status: string;
    channel?: {
      id: string;
      name: string;
      slug?: string;
    };
  };
}
```

### PaginatedPlaylists

```typescript
interface PaginatedPlaylists {
  data: PlaylistResponse[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}
```

### PlaylistStats

```typescript
interface PlaylistStats {
  totalPlaylists: number;
  publicPlaylists: number;
  privatePlaylists: number;
  unlistedPlaylists: number;
  totalVideosInPlaylists: number;
  totalViews: number;
}
```

### AddVideoResult

```typescript
interface AddVideoResult {
  playlistVideoId: string;
  playlistId: string;
  videoId: string;
  position: number;
  message: string;
}
```

### RemoveVideoResult

```typescript
interface RemoveVideoResult {
  message: string;
  playlistId: string;
  videoId: string;
}
```

### ReorderResult

```typescript
interface ReorderResult {
  message: string;
  playlistId: string;
  videosReordered: number;
}
```

---

## Enums

### PlaylistVisibility

| Valor | Descripción |
|-------|-------------|
| `public` | Visible para todos |
| `private` | Solo visible para el propietario |
| `unlisted` | Visible solo con enlace directo |

### PlaylistSortBy

| Valor | Descripción |
|-------|-------------|
| `createdAt` | Fecha de creación |
| `updatedAt` | Última actualización |
| `name` | Nombre alfabético |
| `videosCount` | Número de videos |
| `viewsCount` | Número de vistas |
| `likesCount` | Número de likes |

### SortOrder

| Valor | Descripción |
|-------|-------------|
| `asc` | Ascendente |
| `desc` | Descendente |

---

## DTOs

### CreatePlaylistDto

```typescript
class CreatePlaylistDto {
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name: string;                    // Nombre de la playlist (requerido)

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;            // Descripción

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  thumbnailUrl?: string;           // URL del thumbnail

  @IsOptional()
  @IsEnum(PlaylistVisibility)
  visibility?: PlaylistVisibility; // Visibilidad (default: private)
}
```

### UpdatePlaylistDto

```typescript
class UpdatePlaylistDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name?: string;                   // Nombre

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;            // Descripción

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  thumbnailUrl?: string;           // URL del thumbnail

  @IsOptional()
  @IsEnum(PlaylistVisibility)
  visibility?: PlaylistVisibility; // Visibilidad
}
```

### UpdateVisibilityDto

```typescript
class UpdateVisibilityDto {
  @IsEnum(PlaylistVisibility)
  visibility: PlaylistVisibility;  // Nueva visibilidad (requerido)
}
```

### AddVideoToPlaylistDto

```typescript
class AddVideoToPlaylistDto {
  @IsUUID()
  videoId: string;                 // ID del video (requerido)

  @IsOptional()
  @IsInt()
  @Min(0)
  position?: number;               // Posición (0-based, opcional)
}
```

### AddMultipleVideosDto

```typescript
class AddMultipleVideosDto {
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(1)
  videoIds: string[];              // Array de IDs de videos (requerido)
}
```

### ReorderVideoDto

```typescript
class ReorderVideoDto {
  @IsUUID()
  videoId: string;                 // ID del video (requerido)

  @IsInt()
  @Min(0)
  newPosition: number;             // Nueva posición (0-based, requerido)
}
```

### BulkReorderVideosDto

```typescript
class BulkReorderVideosDto {
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  videos: VideoPositionDto[];      // Array de posiciones
}

class VideoPositionDto {
  @IsUUID()
  videoId: string;                 // ID del video

  @IsInt()
  @Min(0)
  position: number;                // Nueva posición
}
```

### CopyPlaylistDto

```typescript
class CopyPlaylistDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name?: string;                   // Nombre para la copia (default: "Copy of [original]")

  @IsOptional()
  @IsEnum(PlaylistVisibility)
  visibility?: PlaylistVisibility; // Visibilidad de la copia (default: private)
}
```

### PlaylistQueryDto

```typescript
class PlaylistQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;               // Página (default: 1)

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;             // Límite (default: 20)

  @IsOptional()
  @IsString()
  search?: string;                 // Buscar por nombre

  @IsOptional()
  @IsEnum(PlaylistVisibility)
  visibility?: PlaylistVisibility; // Filtrar por visibilidad

  @IsOptional()
  @IsUUID()
  userId?: string;                 // Filtrar por usuario

  @IsOptional()
  @IsEnum(PlaylistSortBy)
  sortBy?: PlaylistSortBy = PlaylistSortBy.CREATED_AT; // Ordenar por

  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.DESC; // Orden

  @IsOptional()
  @IsBoolean()
  includeVideos?: boolean = false; // Incluir videos en respuesta
}
```

### UserPlaylistsQueryDto

```typescript
class UserPlaylistsQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;               // Página

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;             // Límite

  @IsOptional()
  @IsEnum(PlaylistVisibility)
  visibility?: PlaylistVisibility; // Filtrar por visibilidad

  @IsOptional()
  @IsEnum(PlaylistSortBy)
  sortBy?: PlaylistSortBy = PlaylistSortBy.UPDATED_AT; // Ordenar por

  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.DESC; // Orden
}
```

### PlaylistVideosQueryDto

```typescript
class PlaylistVideosQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;               // Página

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 50;             // Límite (default: 50)
}
```

### PopularPlaylistsQueryDto

```typescript
class PopularPlaylistsQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;             // Cantidad a retornar (default: 10)
}
```

---

## Endpoints REST

### Public Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/playlists` | Obtener playlists públicas | No |
| `GET` | `/playlists/popular` | Obtener playlists populares | No |
| `GET` | `/playlists/stats` | Obtener estadísticas globales | No |
| `GET` | `/playlists/:id` | Obtener playlist por ID | No |
| `GET` | `/playlists/:id/videos` | Obtener videos de una playlist | No |
| `GET` | `/playlists/user/:userId` | Obtener playlists públicas de un usuario | No |

### Authenticated Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/playlists/me/playlists` | Obtener mis playlists | User |
| `GET` | `/playlists/me/stats` | Obtener mis estadísticas | User |
| `POST` | `/playlists` | Crear playlist | User |
| `PUT` | `/playlists/:id` | Actualizar playlist | Owner |
| `PATCH` | `/playlists/:id/visibility` | Cambiar visibilidad | Owner |
| `DELETE` | `/playlists/:id` | Eliminar playlist | Owner |

### Video Management Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/playlists/:id/videos` | Agregar video a playlist | Owner |
| `POST` | `/playlists/:id/videos/bulk` | Agregar múltiples videos | Owner |
| `DELETE` | `/playlists/:id/videos/:videoId` | Eliminar video de playlist | Owner |
| `PATCH` | `/playlists/:id/videos/reorder` | Reordenar un video | Owner |
| `PATCH` | `/playlists/:id/videos/reorder/bulk` | Reordenar múltiples videos | Owner |

### Copy & Clone

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/playlists/:id/copy` | Copiar una playlist | User |

### Admin Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/playlists/admin/all` | Obtener todas las playlists | Admin, Moderator |
| `DELETE` | `/playlists/admin/:id` | Eliminar cualquier playlist | Admin |

---

## Ejemplos de Uso

### Crear Playlist

```bash
curl -X POST http://localhost:3000/playlists \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "name": "Mis Videos Favoritos",
    "description": "Una colección de mis tutoriales favoritos de programación",
    "visibility": "public"
  }'
```

**Respuesta:**
```json
{
  "id": "playlist-uuid",
  "userId": "user-uuid",
  "name": "Mis Videos Favoritos",
  "description": "Una colección de mis tutoriales favoritos de programación",
  "thumbnailUrl": null,
  "visibility": "public",
  "videosCount": 0,
  "viewsCount": 0,
  "likesCount": 0,
  "createdAt": "2026-01-15T10:00:00Z",
  "updatedAt": "2026-01-15T10:00:00Z",
  "isOwner": true
}
```

### Actualizar Playlist

```bash
curl -X PUT http://localhost:3000/playlists/{playlistId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "name": "Tutoriales de TypeScript",
    "description": "Los mejores tutoriales de TypeScript",
    "thumbnailUrl": "https://cdn.example.com/thumbnails/ts-playlist.jpg"
  }'
```

**Respuesta:**
```json
{
  "id": "playlist-uuid",
  "name": "Tutoriales de TypeScript",
  "description": "Los mejores tutoriales de TypeScript",
  "thumbnailUrl": "https://cdn.example.com/thumbnails/ts-playlist.jpg",
  "visibility": "public",
  "videosCount": 5,
  "updatedAt": "2026-01-15T11:00:00Z"
}
```

### Cambiar Visibilidad

```bash
curl -X PATCH http://localhost:3000/playlists/{playlistId}/visibility \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "visibility": "private"
  }'
```

**Respuesta:**
```json
{
  "id": "playlist-uuid",
  "visibility": "private",
  "message": "Visibility updated successfully"
}
```

### Agregar Video a Playlist

```bash
curl -X POST http://localhost:3000/playlists/{playlistId}/videos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "videoId": "video-uuid",
    "position": 0
  }'
```

**Respuesta:**
```json
{
  "playlistVideoId": "pv-uuid",
  "playlistId": "playlist-uuid",
  "videoId": "video-uuid",
  "position": 0,
  "message": "Video added to playlist successfully"
}
```

### Agregar Múltiples Videos

```bash
curl -X POST http://localhost:3000/playlists/{playlistId}/videos/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "videoIds": [
      "video-uuid-1",
      "video-uuid-2",
      "video-uuid-3"
    ]
  }'
```

**Respuesta:**
```json
{
  "playlistId": "playlist-uuid",
  "added": 3,
  "message": "3 videos added to playlist successfully"
}
```

### Eliminar Video de Playlist

```bash
curl -X DELETE http://localhost:3000/playlists/{playlistId}/videos/{videoId} \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "message": "Video removed from playlist successfully",
  "playlistId": "playlist-uuid",
  "videoId": "video-uuid"
}
```

### Reordenar Un Video

```bash
curl -X PATCH http://localhost:3000/playlists/{playlistId}/videos/reorder \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "videoId": "video-uuid",
    "newPosition": 2
  }'
```

**Respuesta:**
```json
{
  "message": "Video reordered successfully",
  "playlistId": "playlist-uuid",
  "videosReordered": 1
}
```

### Reordenar Múltiples Videos (Bulk)

```bash
curl -X PATCH http://localhost:3000/playlists/{playlistId}/videos/reorder/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "videos": [
      { "videoId": "video-uuid-3", "position": 0 },
      { "videoId": "video-uuid-1", "position": 1 },
      { "videoId": "video-uuid-2", "position": 2 }
    ]
  }'
```

**Respuesta:**
```json
{
  "message": "Playlist reordered successfully",
  "playlistId": "playlist-uuid",
  "videosReordered": 3
}
```

### Copiar Playlist

```bash
curl -X POST http://localhost:3000/playlists/{playlistId}/copy \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "name": "Mi copia de Favoritos",
    "visibility": "private"
  }'
```

**Respuesta:**
```json
{
  "id": "new-playlist-uuid",
  "userId": "user-uuid",
  "name": "Mi copia de Favoritos",
  "description": "Una colección de mis tutoriales favoritos de programación",
  "visibility": "private",
  "videosCount": 5,
  "viewsCount": 0,
  "likesCount": 0,
  "createdAt": "2026-01-15T12:00:00Z"
}
```

### Obtener Playlists con Filtros

```bash
curl -X GET "http://localhost:3000/playlists?search=typescript&visibility=public&sortBy=viewsCount&sortOrder=desc&page=1&limit=10&includeVideos=true" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "playlist-uuid",
      "name": "Tutoriales de TypeScript",
      "description": "Los mejores tutoriales de TypeScript",
      "thumbnailUrl": "https://cdn.example.com/thumb.jpg",
      "visibility": "public",
      "videosCount": 12,
      "viewsCount": 5420,
      "likesCount": 234,
      "createdAt": "2026-01-10T10:00:00Z",
      "user": {
        "id": "user-uuid",
        "username": "devmaster",
        "avatarUrl": "https://cdn.example.com/avatar.jpg"
      },
      "videos": [
        {
          "id": "pv-uuid-1",
          "videoId": "video-uuid-1",
          "position": 0,
          "video": {
            "id": "video-uuid-1",
            "title": "TypeScript Básico",
            "thumbnailUrl": "https://cdn.example.com/ts1.jpg",
            "duration": 1800,
            "viewsCount": 15000
          }
        }
      ]
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3,
    "hasNext": true,
    "hasPrevious": false
  }
}
```

### Obtener Videos de una Playlist

```bash
curl -X GET "http://localhost:3000/playlists/{playlistId}/videos?page=1&limit=20" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "pv-uuid-1",
      "videoId": "video-uuid-1",
      "position": 0,
      "createdAt": "2026-01-10T10:00:00Z",
      "video": {
        "id": "video-uuid-1",
        "title": "Introducción a TypeScript",
        "slug": "introduccion-typescript",
        "thumbnailUrl": "https://cdn.example.com/ts-intro.jpg",
        "duration": 1245,
        "viewsCount": 15420,
        "status": "published",
        "channel": {
          "id": "channel-uuid",
          "name": "Dev Academy",
          "slug": "dev-academy"
        }
      }
    },
    {
      "id": "pv-uuid-2",
      "videoId": "video-uuid-2",
      "position": 1,
      "createdAt": "2026-01-10T10:05:00Z",
      "video": {
        "id": "video-uuid-2",
        "title": "Tipos en TypeScript",
        "slug": "tipos-typescript",
        "thumbnailUrl": "https://cdn.example.com/ts-types.jpg",
        "duration": 2100,
        "viewsCount": 12350,
        "status": "published",
        "channel": {
          "id": "channel-uuid",
          "name": "Dev Academy",
          "slug": "dev-academy"
        }
      }
    }
  ],
  "meta": {
    "total": 12,
    "page": 1,
    "limit": 20,
    "totalPages": 1,
    "hasNext": false,
    "hasPrevious": false
  }
}
```

### Obtener Mis Playlists

```bash
curl -X GET "http://localhost:3000/playlists/me/playlists?sortBy=updatedAt&sortOrder=desc" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "playlist-uuid-1",
      "name": "Ver más tarde",
      "visibility": "private",
      "videosCount": 8,
      "viewsCount": 0,
      "updatedAt": "2026-01-15T10:00:00Z"
    },
    {
      "id": "playlist-uuid-2",
      "name": "Tutoriales de React",
      "visibility": "public",
      "videosCount": 15,
      "viewsCount": 2500,
      "updatedAt": "2026-01-14T15:30:00Z"
    }
  ],
  "meta": {
    "total": 5,
    "page": 1,
    "limit": 20,
    "totalPages": 1,
    "hasNext": false,
    "hasPrevious": false
  }
}
```

### Obtener Playlists Populares

```bash
curl -X GET "http://localhost:3000/playlists/popular?limit=5"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "playlist-uuid-1",
      "name": "Top 100 Videos de 2025",
      "videosCount": 100,
      "viewsCount": 125000,
      "likesCount": 8500,
      "user": {
        "id": "user-uuid",
        "username": "editorial",
        "avatarUrl": "https://cdn.example.com/editorial.jpg"
      }
    }
  ]
}
```

### Obtener Estadísticas Globales

```bash
curl -X GET http://localhost:3000/playlists/stats
```

**Respuesta:**
```json
{
  "totalPlaylists": 15420,
  "publicPlaylists": 8500,
  "privatePlaylists": 5200,
  "unlistedPlaylists": 1720,
  "totalVideosInPlaylists": 125000,
  "totalViews": 2500000
}
```

### Obtener Mis Estadísticas

```bash
curl -X GET http://localhost:3000/playlists/me/stats \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "totalPlaylists": 12,
  "publicPlaylists": 5,
  "privatePlaylists": 6,
  "unlistedPlaylists": 1,
  "totalVideosInPlaylists": 87,
  "totalViews": 3420
}
```

---

## Diagrama de Flujo

### Estructura de Playlist

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        ESTRUCTURA DE PLAYLIST                                │
└─────────────────────────────────────────────────────────────────────────────┘

                        ┌─────────────────┐
                        │     Playlist    │
                        │                 │
                        │  id             │
                        │  userId         │
                        │  name           │
                        │  description    │
                        │  thumbnailUrl   │
                        │  visibility     │
                        │  videosCount    │
                        │  viewsCount     │
                        │  likesCount     │
                        └────────┬────────┘
                                 │
                                 │ 1:N
                                 │
                                 ▼
                   ┌─────────────────────────┐
                   │    PlaylistVideo        │
                   │    (Join Table)         │
                   │                         │
                   │  id                     │
                   │  playlistId ────────────┤
                   │  videoId ───────────────┤───► Video
                   │  position (0-based)     │
                   │  createdAt              │
                   └─────────────────────────┘
```

### Flujo de Gestión de Videos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    FLUJO DE GESTIÓN DE VIDEOS                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐                                          ┌─────────────────┐
│    User     │                                          │ PlaylistService │
└──────┬──────┘                                          └────────┬────────┘
       │                                                          │
       │  POST /playlists/:id/videos                              │
       │  { videoId, position? }                                  │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 1. Verify ownership │
       │                                               │ 2. Validate video   │
       │                                               │ 3. Check duplicate  │
       │                                               │ 4. Calculate pos    │
       │                                               │ 5. Insert record    │
       │                                               │ 6. Update count     │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  { playlistVideoId, position, message }                  │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │                                                          │
       │  PATCH /playlists/:id/videos/reorder/bulk                │
       │  { videos: [{ videoId, position }] }                     │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 1. Verify ownership │
       │                                               │ 2. Validate all IDs │
       │                                               │ 3. Transaction:     │
       │                                               │    - Update each    │
       │                                               │      position       │
       │                                               │ 4. Commit           │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  { message, videosReordered }                            │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
```

### Control de Visibilidad

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CONTROL DE VISIBILIDAD                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                     ┌──────────────────────────────────────────┐
                     │              Playlist                     │
                     │         visibility: enum                  │
                     └──────────────────┬───────────────────────┘
                                        │
            ┌───────────────────────────┼───────────────────────────┐
            │                           │                           │
            ▼                           ▼                           ▼
    ┌───────────────┐          ┌───────────────┐          ┌───────────────┐
    │    PUBLIC     │          │   UNLISTED    │          │    PRIVATE    │
    │               │          │               │          │               │
    │ • Aparece en  │          │ • NO aparece  │          │ • NO aparece  │
    │   búsquedas   │          │   en búsquedas│          │   en búsquedas│
    │               │          │               │          │               │
    │ • Visible en  │          │ • Accesible   │          │ • Solo owner  │
    │   perfil user │          │   con URL     │          │   puede ver   │
    │               │          │   directa     │          │               │
    │ • Cualquiera  │          │               │          │ • Requiere    │
    │   puede ver   │          │ • Ideal para  │          │   autenticación│
    │               │          │   compartir   │          │               │
    └───────────────┘          └───────────────┘          └───────────────┘
```

### Flujo de Copia de Playlist

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FLUJO DE COPIA DE PLAYLIST                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐                                          ┌─────────────────┐
│    User     │                                          │ PlaylistService │
└──────┬──────┘                                          └────────┬────────┘
       │                                                          │
       │  POST /playlists/:id/copy                                │
       │  { name?, visibility? }                                  │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 1. Fetch original   │
       │                                               │    playlist         │
       │                                               └──────────┬──────────┘
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 2. Check access     │
       │                                               │    (public/unlisted │
       │                                               │     or owner)       │
       │                                               └──────────┬──────────┘
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 3. Create new       │
       │                                               │    playlist with    │
       │                                               │    new owner        │
       │                                               └──────────┬──────────┘
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ 4. Copy all videos  │
       │                                               │    maintaining      │
       │                                               │    positions        │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  { newPlaylist }                                         │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │


┌─────────────────────┐                    ┌─────────────────────┐
│  Original Playlist  │                    │    Copied Playlist  │
│  (Owner: User A)    │                    │    (Owner: User B)  │
│                     │       COPY         │                     │
│  • Video 1 (pos 0)  │  ─────────────────►│  • Video 1 (pos 0)  │
│  • Video 2 (pos 1)  │                    │  • Video 2 (pos 1)  │
│  • Video 3 (pos 2)  │                    │  • Video 3 (pos 2)  │
│                     │                    │                     │
│  visibility: public │                    │  visibility: private│
│  viewsCount: 5000   │                    │  viewsCount: 0      │
│  likesCount: 250    │                    │  likesCount: 0      │
└─────────────────────┘                    └─────────────────────┘
```

---

## Notas Técnicas

### Posiciones de Videos

- Las posiciones son 0-based (el primer video tiene posición 0)
- Al agregar sin especificar posición, se agrega al final
- Al reordenar, las posiciones de los demás videos se ajustan automáticamente

### Límites

| Recurso | Límite |
|---------|--------|
| Videos por playlist | Sin límite |
| Playlists por usuario | Sin límite |
| Longitud del nombre | 1-255 caracteres |
| Longitud de descripción | 0-2000 caracteres |
| Videos en bulk add | Sin límite (array) |

### Thumbnails Automáticos

Si no se especifica `thumbnailUrl`, el sistema puede usar automáticamente:
1. El thumbnail del primer video de la playlist
2. Un thumbnail generado con un collage de los primeros 4 videos
3. Un placeholder por defecto

### Integración con Otros Módulos

- **Video Module**: Relación con videos a través de PlaylistVideo
- **User Module**: Propietario de la playlist
- **Channel Module**: Videos pueden mostrar info del canal
- **Analytics Module**: Tracking de vistas de playlist
- **Search Module**: Indexación de playlists públicas
