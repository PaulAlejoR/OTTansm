# Documentación de Canales - Frontend Integration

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

#### CreateChannelDto
```typescript
interface CreateChannelDto {
  name: string;                     // 2-100 caracteres (obligatorio)
  slug?: string;                    // URL-friendly, auto-generado si no se provee (opcional)
  description?: string;             // Máximo 5000 caracteres (opcional)
  bio?: string;                     // Máximo 500 caracteres (opcional)
  avatarUrl?: string;               // URL del avatar (opcional)
  bannerUrl?: string;               // URL del banner (opcional)
  trailerVideoId?: string;          // UUID del video trailer (opcional)
  categoryId?: string;              // UUID de la categoría del canal (opcional)
  socialLinks?: SocialLinksDto;     // Enlaces a redes sociales (opcional)
  metadata?: Record<string, any>;   // Metadata adicional (opcional)
}
```

#### SocialLinksDto
```typescript
interface SocialLinksDto {
  youtube?: string;                 // URL de canal de YouTube
  twitter?: string;                 // URL de perfil de Twitter/X
  instagram?: string;               // URL de perfil de Instagram
  facebook?: string;                // URL de página de Facebook
  tiktok?: string;                  // URL de perfil de TikTok
  website?: string;                 // URL del sitio web
  discord?: string;                 // URL de invitación a Discord
  twitch?: string;                  // URL de canal de Twitch
}
```

#### UpdateChannelDto
```typescript
interface UpdateChannelDto {
  name?: string;                    // 2-100 caracteres
  slug?: string;                    // URL-friendly
  description?: string;             // Máximo 5000 caracteres
  bio?: string;                     // Máximo 500 caracteres
  avatarUrl?: string;
  bannerUrl?: string;
  trailerVideoId?: string;          // UUID
  categoryId?: string;              // UUID de la categoría
  socialLinks?: SocialLinksDto;
  metadata?: Record<string, any>;
}
```

#### VerifyChannelDto (Admin)
```typescript
interface VerifyChannelDto {
  isVerified: boolean;              // Estado de verificación (obligatorio)
  reason?: string;                  // Razón de la decisión (opcional, máx 500 caracteres)
}
```

#### MonetizeChannelDto (Admin)
```typescript
interface MonetizeChannelDto {
  isMonetized: boolean;             // Habilitar/deshabilitar monetización (obligatorio)
  reason?: string;                  // Razón de la decisión (opcional, máx 500 caracteres)
}
```

#### SubscribeChannelDto
```typescript
interface SubscribeChannelDto {
  notificationsEnabled?: boolean;   // Habilitar notificaciones (default: true)
}
```

#### UpdateSubscriptionDto
```typescript
interface UpdateSubscriptionDto {
  notificationsEnabled?: boolean;   // Habilitar/deshabilitar notificaciones
}
```

#### ChannelQueryDto (Paginación y Filtros)
```typescript
interface ChannelQueryDto {
  // Paginación
  page?: number;                    // Número de página (default: 1)
  limit?: number;                   // Items por página (default: 20, max: 100)

  // Filtros
  search?: string;                  // Buscar en nombre o descripción
  isVerified?: boolean;             // Filtrar por estado de verificación
  isMonetized?: boolean;            // Filtrar por estado de monetización
  isActive?: boolean;               // Filtrar por estado activo
  minSubscribers?: number;          // Mínimo de suscriptores

  // Opciones
  includeUser?: boolean;            // Incluir información del usuario (default: false)

  // Ordenamiento
  sortBy?: ChannelSortBy;           // Campo para ordenar (default: createdAt)
  sortOrder?: 'asc' | 'desc';       // Orden (default: desc)
}
```

#### PopularChannelsQueryDto
```typescript
interface PopularChannelsQueryDto {
  limit?: number;                   // Número de canales a retornar (default: 10, max: 50)
  days?: number;                    // Período de tiempo en días (default: 30, max: 365)
}
```

#### SubscriberQueryDto
```typescript
interface SubscriberQueryDto {
  page?: number;                    // Número de página (default: 1)
  limit?: number;                   // Items por página (default: 20, max: 100)
  tier?: string;                    // Filtrar por tier de suscripción
}
```

#### MySubscriptionsQueryDto
```typescript
interface MySubscriptionsQueryDto {
  page?: number;                    // Número de página (default: 1)
  limit?: number;                   // Items por página (default: 20, max: 100)
  notificationsEnabled?: boolean;   // Filtrar por notificaciones habilitadas
}
```

### Enums

#### ChannelSortBy
```typescript
enum ChannelSortBy {
  NAME = 'name',
  SUBSCRIBERS = 'subscribersCount',
  VIDEOS = 'videosCount',
  VIEWS = 'totalViews',
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt'
}
```

#### ChannelSubscriptionTier
```typescript
enum ChannelSubscriptionTier {
  free = 'free',
  basic = 'basic',
  premium = 'premium'
}
```

### Entidades de Respuesta

#### ChannelEntity
```typescript
interface ChannelEntity {
  id: string;                       // UUID del canal
  userId: string;                   // UUID del propietario
  name: string;                     // Nombre del canal
  slug?: string;                    // URL-friendly slug
  description?: string;             // Descripción del canal
  bio?: string;                     // Bio corta
  avatarUrl?: string;               // URL del avatar
  bannerUrl?: string;               // URL del banner
  trailerVideoId?: string;          // UUID del video trailer
  categoryId?: string;              // UUID de la categoría
  category?: {                      // Información de la categoría
    id: string;
    name: string;
    slug: string;
  };
  isVerified: boolean;              // Estado de verificación
  isMonetized: boolean;             // Estado de monetización
  isActive: boolean;                // Estado activo
  subscribersCount: number;         // Número de suscriptores
  videosCount: number;              // Número de videos
  totalViews: number;               // Total de vistas
  totalLikes: number;               // Total de likes
  socialLinks?: SocialLinksEntity;  // Enlaces a redes sociales
  createdAt: Date;                  // Fecha de creación
  updatedAt: Date;                  // Fecha de actualización
  isSubscribed?: boolean;           // Si el usuario actual está suscrito (cuando autenticado)
}
```

#### ChannelSubscriptionEntity
```typescript
interface ChannelSubscriptionEntity {
  id: string;                       // UUID de la suscripción
  channelId: string;                // UUID del canal
  userId: string;                   // UUID del usuario
  notificationsEnabled: boolean;    // Notificaciones habilitadas
  tier: string;                     // Tier de suscripción (free, basic, premium)
  createdAt: Date;                  // Fecha de suscripción
}
```

#### SocialLinksEntity
```typescript
interface SocialLinksEntity {
  youtube?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  website?: string;
  discord?: string;
  twitch?: string;
}
```

---

## 🗄️ Modelo Prisma

### Channel
```prisma
model Channel {
  // Primary key
  id String @id @default(uuid()) @db.Uuid

  // Foreign key (one channel per user)
  userId String @unique @map("user_id") @db.Uuid

  // Channel information
  name        String  @db.VarChar(100)
  slug        String? @unique @db.VarChar(100)
  description String? @db.Text
  bio         String? @db.Text

  // Media
  avatarUrl      String? @map("avatar_url") @db.VarChar(500)
  bannerUrl      String? @map("banner_url") @db.VarChar(500)
  trailerVideoId String? @map("trailer_video_id") @db.Uuid

  // Category
  categoryId String? @map("category_id") @db.Uuid

  // Channel settings
  isVerified  Boolean @default(false) @map("is_verified")
  isMonetized Boolean @default(false) @map("is_monetized")
  isActive    Boolean @default(true) @map("is_active")

  // Statistics
  subscribersCount Int    @default(0) @map("subscribers_count")
  videosCount      Int    @default(0) @map("videos_count")
  totalViews       BigInt @default(0) @map("total_views")
  totalLikes       Int    @default(0) @map("total_likes")

  // Social links (JSONB for flexibility)
  socialLinks Json @default("{}") @map("social_links") @db.JsonB

  // Additional metadata
  metadata Json @default("{}") @db.JsonB

  // Audit timestamps
  createdAt DateTime  @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt DateTime  @updatedAt @map("updated_at") @db.Timestamptz(6)
  deletedAt DateTime? @map("deleted_at") @db.Timestamptz(6)

  // Relations
  user          User                  @relation(fields: [userId], references: [id], onDelete: Cascade)
  trailerVideo  Video?                @relation("ChannelTrailer", fields: [trailerVideoId], references: [id], onDelete: SetNull)
  category      Category?             @relation("ChannelCategory", fields: [categoryId], references: [id], onDelete: SetNull)
  videos        Video[]               @relation("ChannelVideos")
  streams       Stream[]
  subscriptions ChannelSubscription[]

  @@map("channels")
}
```

### ChannelSubscription
```prisma
model ChannelSubscription {
  // Primary key
  id String @id @default(uuid()) @db.Uuid

  // Foreign keys
  channelId String @map("channel_id") @db.Uuid
  userId    String @map("user_id") @db.Uuid

  // Notification settings
  notificationsEnabled Boolean @default(true) @map("notifications_enabled")

  // Subscription tier (for paid subscriptions)
  tier ChannelSubscriptionTier @default(free)

  // Audit timestamps
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz(6)

  // Relations
  channel Channel @relation(fields: [channelId], references: [id], onDelete: Cascade)
  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Unique constraint
  @@unique([channelId, userId])

  @@map("channel_subscriptions")
}
```

### ChannelSubscriptionTier Enum
```prisma
enum ChannelSubscriptionTier {
  free
  basic
  premium
}
```

---

## 🔌 API Endpoints

### Endpoints Públicos (No requieren autenticación)

#### GET /channels
Obtener lista de todos los canales activos.

**Query Parameters:**
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `limit` | number | 20 | Items por página (máx: 100) |
| `search` | string | - | Buscar en nombre o descripción |
| `isVerified` | boolean | - | Filtrar por verificados |
| `isMonetized` | boolean | - | Filtrar por monetizados |
| `minSubscribers` | number | - | Mínimo de suscriptores |
| `includeUser` | boolean | false | Incluir info del usuario |
| `sortBy` | enum | createdAt | Campo para ordenar |
| `sortOrder` | enum | desc | Orden ascendente/descendente |

**Respuesta exitosa (200):**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "userId": "123e4567-e89b-12d3-a456-426614174001",
      "name": "Tech Channel",
      "slug": "tech-channel",
      "description": "Canal de tecnología",
      "bio": "Tech enthusiast",
      "avatarUrl": "https://example.com/avatar.jpg",
      "bannerUrl": "https://example.com/banner.jpg",
      "isVerified": true,
      "isMonetized": false,
      "isActive": true,
      "subscribersCount": 10000,
      "videosCount": 50,
      "totalViews": 1000000,
      "totalLikes": 50000,
      "socialLinks": {
        "youtube": "https://youtube.com/@techchannel",
        "twitter": "https://twitter.com/techchannel"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-15T00:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

---

#### GET /channels/popular
Obtener canales populares.

**Query Parameters:**
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `limit` | number | 10 | Número de canales (máx: 50) |
| `days` | number | 30 | Período de tiempo en días |

**Respuesta exitosa (200):**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Popular Channel",
      "subscribersCount": 50000,
      "videosCount": 100,
      "totalViews": 5000000
    }
  ]
}
```

---

#### GET /channels/stats
Obtener estadísticas generales de canales.

**Respuesta exitosa (200):**
```json
{
  "totalChannels": 1500,
  "verifiedChannels": 250,
  "monetizedChannels": 100,
  "totalSubscriptions": 500000
}
```

---

#### GET /channels/slug/:slug
Obtener canal por su slug.

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `slug` | string | Slug único del canal |

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Tech Channel",
  "slug": "tech-channel",
  "description": "Canal de tecnología y programación",
  "subscribersCount": 10000,
  "videosCount": 50
}
```

**Error (404):**
```json
{
  "statusCode": 404,
  "message": "Channel not found",
  "error": "Not Found"
}
```

---

#### GET /channels/:id
Obtener canal por su ID.

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID único del canal |

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "userId": "123e4567-e89b-12d3-a456-426614174001",
  "name": "Tech Channel",
  "slug": "tech-channel",
  "description": "Canal de tecnología",
  "bio": "Tech enthusiast sharing knowledge",
  "avatarUrl": "https://example.com/avatar.jpg",
  "bannerUrl": "https://example.com/banner.jpg",
  "isVerified": true,
  "isMonetized": false,
  "isActive": true,
  "subscribersCount": 10000,
  "videosCount": 50,
  "totalViews": 1000000,
  "totalLikes": 50000,
  "socialLinks": {
    "youtube": "https://youtube.com/@techchannel"
  },
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-15T00:00:00.000Z"
}
```

---

### Endpoints Autenticados (Requieren Bearer Token)

#### GET /channels/me/channel
Obtener el canal del usuario autenticado.

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "My Channel",
  "slug": "my-channel",
  "subscribersCount": 5000,
  "videosCount": 25
}
```

**Error (404):**
```json
{
  "statusCode": 404,
  "message": "Channel not found",
  "error": "Not Found"
}
```

---

#### POST /channels
Crear un nuevo canal.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "My Awesome Channel",
  "slug": "my-awesome-channel",
  "description": "Canal sobre desarrollo web",
  "bio": "Developer compartiendo conocimiento",
  "avatarUrl": "https://example.com/avatar.jpg",
  "bannerUrl": "https://example.com/banner.jpg",
  "socialLinks": {
    "youtube": "https://youtube.com/@mychannel",
    "twitter": "https://twitter.com/mychannel",
    "website": "https://mychannel.com"
  },
  "metadata": {
    "theme": "dark",
    "language": "es"
  }
}
```

**Respuesta exitosa (201):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "userId": "123e4567-e89b-12d3-a456-426614174001",
  "name": "My Awesome Channel",
  "slug": "my-awesome-channel",
  "description": "Canal sobre desarrollo web",
  "isVerified": false,
  "isMonetized": false,
  "isActive": true,
  "subscribersCount": 0,
  "videosCount": 0,
  "createdAt": "2024-01-15T00:00:00.000Z"
}
```

**Error (400) - Validación:**
```json
{
  "statusCode": 400,
  "message": ["name must be longer than or equal to 2 characters"],
  "error": "Bad Request"
}
```

**Error (409) - Usuario ya tiene canal:**
```json
{
  "statusCode": 409,
  "message": "User already has a channel",
  "error": "Conflict"
}
```

---

#### PATCH /channels/:id
Actualizar canal propio.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body:**
```json
{
  "name": "My Updated Channel",
  "description": "Nueva descripción del canal",
  "socialLinks": {
    "youtube": "https://youtube.com/@newchannel"
  }
}
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "My Updated Channel",
  "description": "Nueva descripción del canal",
  "updatedAt": "2024-01-16T00:00:00.000Z"
}
```

**Error (403):**
```json
{
  "statusCode": 403,
  "message": "Forbidden",
  "error": "Forbidden"
}
```

---

#### DELETE /channels/:id
Eliminar canal propio.

**Headers:**
```
Authorization: Bearer <token>
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Respuesta exitosa (200):**
```json
{
  "message": "Channel deleted successfully"
}
```

---

### Endpoints de Suscripción

#### POST /channels/:id/subscribe
Suscribirse a un canal.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body (opcional):**
```json
{
  "notificationsEnabled": true
}
```

**Respuesta exitosa (201):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174999",
  "channelId": "123e4567-e89b-12d3-a456-426614174000",
  "userId": "123e4567-e89b-12d3-a456-426614174001",
  "notificationsEnabled": true,
  "tier": "free",
  "createdAt": "2024-01-15T00:00:00.000Z"
}
```

**Error (400):**
```json
{
  "statusCode": 400,
  "message": "Cannot subscribe to own channel",
  "error": "Bad Request"
}
```

**Error (409):**
```json
{
  "statusCode": 409,
  "message": "Already subscribed to this channel",
  "error": "Conflict"
}
```

---

#### DELETE /channels/:id/subscribe
Cancelar suscripción de un canal.

**Headers:**
```
Authorization: Bearer <token>
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Respuesta exitosa (200):**
```json
{
  "message": "Successfully unsubscribed"
}
```

---

#### PATCH /channels/:id/subscribe
Actualizar configuración de suscripción.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body:**
```json
{
  "notificationsEnabled": false
}
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174999",
  "channelId": "123e4567-e89b-12d3-a456-426614174000",
  "notificationsEnabled": false,
  "updatedAt": "2024-01-16T00:00:00.000Z"
}
```

---

#### GET /channels/:id/subscribers
Obtener lista de suscriptores del canal (solo propietario).

**Headers:**
```
Authorization: Bearer <token>
```

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Query Parameters:**
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `limit` | number | 20 | Items por página |
| `tier` | string | - | Filtrar por tier |

**Respuesta exitosa (200):**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174999",
      "userId": "123e4567-e89b-12d3-a456-426614174001",
      "notificationsEnabled": true,
      "tier": "free",
      "createdAt": "2024-01-15T00:00:00.000Z",
      "user": {
        "id": "123e4567-e89b-12d3-a456-426614174001",
        "username": "subscriber_user",
        "avatarUrl": "https://example.com/avatar.jpg"
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 5000,
    "totalPages": 250
  }
}
```

**Error (403):**
```json
{
  "statusCode": 403,
  "message": "Only owner can view subscribers",
  "error": "Forbidden"
}
```

---

#### GET /channels/me/subscriptions
Obtener mis suscripciones.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `limit` | number | 20 | Items por página |
| `notificationsEnabled` | boolean | - | Filtrar por notificaciones |

**Respuesta exitosa (200):**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174999",
      "channelId": "123e4567-e89b-12d3-a456-426614174000",
      "notificationsEnabled": true,
      "tier": "free",
      "createdAt": "2024-01-15T00:00:00.000Z",
      "channel": {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "name": "Tech Channel",
        "slug": "tech-channel",
        "avatarUrl": "https://example.com/avatar.jpg",
        "isVerified": true
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "totalPages": 1
  }
}
```

---

### Endpoints de Administrador

#### GET /channels/admin/all
Obtener todos los canales (incluye inactivos).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Roles requeridos:** `admin`, `moderator`

**Query Parameters:** (Mismos que GET /channels)

**Respuesta exitosa (200):**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Channel",
      "isActive": false,
      "deletedAt": "2024-01-10T00:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1600,
    "totalPages": 80
  }
}
```

---

#### PATCH /channels/:id/verify
Verificar o desverificar un canal.

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Roles requeridos:** `admin`

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body:**
```json
{
  "isVerified": true,
  "reason": "Canal cumple con todos los requisitos"
}
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Tech Channel",
  "isVerified": true,
  "updatedAt": "2024-01-16T00:00:00.000Z"
}
```

---

#### PATCH /channels/:id/monetize
Habilitar o deshabilitar monetización de un canal.

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Roles requeridos:** `admin`

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body:**
```json
{
  "isMonetized": true,
  "reason": "Canal aprobado para monetización"
}
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Tech Channel",
  "isMonetized": true,
  "updatedAt": "2024-01-16T00:00:00.000Z"
}
```

---

#### PATCH /channels/admin/:id
Actualizar cualquier canal (Admin/Superadmin).

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Roles requeridos:** `admin`, `superadmin`

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Request Body (UpdateChannelDto):**
```json
{
  "name": "Updated Channel Name",
  "description": "Updated description",
  "categoryId": "123e4567-e89b-12d3-a456-426614174000",
  "bio": "Updated bio",
  "avatarUrl": "https://example.com/avatar.jpg",
  "bannerUrl": "https://example.com/banner.jpg",
  "socialLinks": {
    "youtube": "https://youtube.com/channel",
    "twitter": "https://twitter.com/channel"
  }
}
```

**Respuesta exitosa (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Updated Channel Name",
  "slug": "updated-channel-name",
  "description": "Updated description",
  "bio": "Updated bio",
  "avatarUrl": "https://example.com/avatar.jpg",
  "bannerUrl": "https://example.com/banner.jpg",
  "categoryId": "123e4567-e89b-12d3-a456-426614174000",
  "category": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Technology",
    "slug": "technology"
  },
  "socialLinks": {
    "youtube": "https://youtube.com/channel",
    "twitter": "https://twitter.com/channel"
  },
  "isVerified": false,
  "isMonetized": false,
  "subscribersCount": 1500,
  "videosCount": 25,
  "viewsCount": 50000,
  "createdAt": "2024-01-15T00:00:00.000Z",
  "updatedAt": "2024-01-16T00:00:00.000Z"
}
```

---

#### DELETE /channels/admin/:id
Eliminar cualquier canal (Admin).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Roles requeridos:** `admin`

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | UUID | ID del canal |

**Respuesta exitosa (200):**
```json
{
  "message": "Channel deleted successfully"
}
```

---

## 📊 Resumen de Rutas

| Método | Ruta | Auth | Rol | Descripción |
|--------|------|------|-----|-------------|
| GET | `/channels` | ❌ | - | Listar canales activos |
| GET | `/channels/popular` | ❌ | - | Obtener canales populares |
| GET | `/channels/stats` | ❌ | - | Obtener estadísticas |
| GET | `/channels/slug/:slug` | ❌ | - | Obtener canal por slug |
| GET | `/channels/:id` | ❌ | - | Obtener canal por ID |
| GET | `/channels/me/channel` | ✅ | user | Obtener mi canal |
| POST | `/channels` | ✅ | user | Crear canal |
| PATCH | `/channels/:id` | ✅ | user | Actualizar canal propio |
| DELETE | `/channels/:id` | ✅ | user | Eliminar canal propio |
| POST | `/channels/:id/subscribe` | ✅ | user | Suscribirse a canal |
| DELETE | `/channels/:id/subscribe` | ✅ | user | Cancelar suscripción |
| PATCH | `/channels/:id/subscribe` | ✅ | user | Actualizar suscripción |
| GET | `/channels/:id/subscribers` | ✅ | owner | Ver suscriptores |
| GET | `/channels/me/subscriptions` | ✅ | user | Ver mis suscripciones |
| GET | `/channels/admin/all` | ✅ | admin/mod | Listar todos los canales |
| PATCH | `/channels/:id/verify` | ✅ | admin | Verificar canal |
| PATCH | `/channels/:id/monetize` | ✅ | admin | Monetizar canal |
| PATCH | `/channels/admin/:id` | ✅ | admin/superadmin | Actualizar cualquier canal |
| DELETE | `/channels/admin/:id` | ✅ | admin | Eliminar cualquier canal |

---

## 🔔 Eventos Emitidos

El módulo de canales emite los siguientes eventos que pueden ser escuchados por otros módulos:

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `channel.created` | Cuando se crea un canal | `{ channelId, userId, name, slug }` |
| `channel.updated` | Cuando se actualiza un canal | `{ channelId, userId, changes }` |
| `channel.deleted` | Cuando se elimina un canal | `{ channelId, userId }` |
| `channel.verified` | Cuando se verifica un canal | `{ channelId, isVerified, reason }` |
| `channel.monetized` | Cuando se monetiza un canal | `{ channelId, isMonetized, reason }` |
| `channel.subscribed` | Cuando un usuario se suscribe | `{ channelId, userId, tier }` |
| `channel.unsubscribed` | Cuando un usuario cancela suscripción | `{ channelId, userId }` |

---

## 🎨 Ejemplos de Uso Frontend

### React/Next.js - Listar Canales
```typescript
const fetchChannels = async (page = 1, search = '') => {
  const params = new URLSearchParams({
    page: String(page),
    limit: '20',
    sortBy: 'subscribersCount',
    sortOrder: 'desc',
    ...(search && { search })
  });

  const response = await fetch(`/api/channels?${params}`);
  return response.json();
};
```

### React/Next.js - Crear Canal
```typescript
const createChannel = async (data: CreateChannelDto) => {
  const response = await fetch('/api/channels', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  return response.json();
};
```

### React/Next.js - Suscribirse a Canal
```typescript
const subscribeToChannel = async (channelId: string) => {
  const response = await fetch(`/api/channels/${channelId}/subscribe`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ notificationsEnabled: true })
  });
  return response.json();
};
```

### React/Next.js - Toggle Notificaciones
```typescript
const toggleNotifications = async (channelId: string, enabled: boolean) => {
  const response = await fetch(`/api/channels/${channelId}/subscribe`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ notificationsEnabled: enabled })
  });
  return response.json();
};
```
