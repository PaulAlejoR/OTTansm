# Documentacion de Social - Frontend Integration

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

#### FollowEntity
```typescript
interface FollowEntity {
  id: string;
  followerId: string;
  followingId: string;
  notificationsEnabled: boolean;
  status: FollowStatus;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  follower?: UserSummary;
  following?: UserSummary;
}
```

#### BlockEntity
```typescript
interface BlockEntity {
  id: string;
  blockerId: string;
  blockedId: string;
  reason?: string;
  expiresAt?: Date;
  createdAt: Date;
  blocker?: UserSummary;
  blocked?: UserSummary;
}
```

#### ShareEntity
```typescript
interface ShareEntity {
  id: string;
  userId: string;
  targetType: TargetType;
  targetId: string;
  platform: SharePlatform;
  message?: string;
  shareUrl: string;
  clickCount: number;
  metadata: ShareMetadata;
  createdAt: Date;
  user?: UserSummary;
  target?: any;
}

interface ShareMetadata {
  recipientUserIds?: string[];
  startTime?: number;
  embedCode?: string;
  shortUrl?: string;
  campaign?: string;
  referrer?: string;
}
```

#### ReactionEntity
```typescript
interface ReactionEntity {
  id: string;
  userId: string;
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
  createdAt: Date;
  updatedAt: Date;
  user?: UserSummary;
}
```

#### ActivityEntity
```typescript
interface ActivityEntity {
  id: string;
  userId: string;
  targetUserId?: string;
  type: ActivityType;
  targetType?: TargetType;
  targetId?: string;
  content?: string;
  metadata: ActivityMetadata;
  isPublic: boolean;
  expiresAt?: Date;
  createdAt: Date;
  user?: UserSummary;
  targetUser?: UserSummary;
  target?: any;
}

interface ActivityMetadata {
  videoTitle?: string;
  channelName?: string;
  playlistName?: string;
  commentPreview?: string;
  badgeName?: string;
  milestoneValue?: number;
  [key: string]: any;
}
```

#### MentionEntity
```typescript
interface MentionEntity {
  id: string;
  mentionedUserId: string;
  mentionedByUserId: string;
  context: string;
  sourceType: TargetType;
  sourceId: string;
  content?: string;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  mentionedUser?: UserSummary;
  mentionedByUser?: UserSummary;
}
```

#### SocialStatsEntity
```typescript
interface SocialStatsEntity {
  userId: string;
  followersCount: number;
  followingCount: number;
  mutualFollowsCount: number;
  totalLikes: number;
  totalShares: number;
  totalComments: number;
  totalVideos: number;
  totalViews: number;
  engagementRate: number;
  lastActivityAt?: Date;
}
```

---

### Enums

```typescript
enum FollowStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected'
}

enum TargetType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  PLAYLIST = 'playlist',
  COMMENT = 'comment',
  USER = 'user',
  POST = 'post'
}

enum SharePlatform {
  INTERNAL = 'internal',
  TWITTER = 'twitter',
  FACEBOOK = 'facebook',
  WHATSAPP = 'whatsapp',
  TELEGRAM = 'telegram',
  EMAIL = 'email',
  COPY_LINK = 'copy_link',
  EMBED = 'embed'
}

enum ReactionType {
  LIKE = 'like',
  DISLIKE = 'dislike',
  LOVE = 'love',
  HAHA = 'haha',
  WOW = 'wow',
  SAD = 'sad',
  ANGRY = 'angry'
}

enum ActivityType {
  VIDEO_UPLOAD = 'video_upload',
  VIDEO_LIKE = 'video_like',
  VIDEO_COMMENT = 'video_comment',
  VIDEO_SHARE = 'video_share',
  USER_FOLLOW = 'user_follow',
  USER_UNFOLLOW = 'user_unfollow',
  USER_MENTION = 'user_mention',
  CHANNEL_SUBSCRIBE = 'channel_subscribe',
  CHANNEL_UNSUBSCRIBE = 'channel_unsubscribe',
  PLAYLIST_CREATE = 'playlist_create',
  PLAYLIST_ADD_VIDEO = 'playlist_add_video',
  BADGE_EARNED = 'badge_earned',
  MILESTONE_REACHED = 'milestone_reached'
}
```

---

### Interfaces Auxiliares

```typescript
interface UserSummary {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  isPrivate?: boolean;
}

interface ChannelSummary {
  id: string;
  name: string;
  handle: string;
  avatarUrl?: string;
  subscribersCount: number;
  isVerified?: boolean;
}

interface ReactionCounts {
  likes: number;
  dislikes: number;
  love: number;
  haha: number;
  wow: number;
  sad: number;
  angry: number;
  total: number;
}

interface FollowStats {
  followersCount: number;
  followingCount: number;
  mutualCount: number;
  pendingRequestsCount: number;
}

interface ShareStats {
  totalShares: number;
  byPlatform: Record<SharePlatform, number>;
  totalClicks: number;
  conversionRate: number;
}
```

---

## Mapa de Rutas

### Rutas de Follows

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/social/follow/:userId` | Seguir usuario |
| DELETE | `/social/follow/:userId` | Dejar de seguir |
| GET | `/social/followers` | Mis seguidores |
| GET | `/social/following` | A quienes sigo |
| GET | `/social/followers/:userId` | Seguidores de usuario |
| GET | `/social/following/:userId` | Seguidos de usuario |
| PATCH | `/social/follow/:userId/notifications` | Toggle notificaciones |
| GET | `/social/follow/requests` | Solicitudes pendientes |
| PATCH | `/social/follow/requests/:id/accept` | Aceptar solicitud |
| PATCH | `/social/follow/requests/:id/reject` | Rechazar solicitud |

### Rutas de Blocks

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/social/block/:userId` | Bloquear usuario |
| DELETE | `/social/block/:userId` | Desbloquear usuario |
| GET | `/social/blocks` | Lista de bloqueados |
| GET | `/social/blocks/check/:userId` | Verificar si esta bloqueado |

### Rutas de Shares

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/social/share` | Compartir contenido |
| GET | `/social/shares` | Mis compartidos |
| GET | `/social/shares/:targetType/:targetId` | Shares de un recurso |
| POST | `/social/shares/:id/click` | Registrar click |
| GET | `/social/shares/:id/stats` | Estadisticas de share |

### Rutas de Reactions

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/social/reactions` | Agregar reaccion |
| DELETE | `/social/reactions/:targetType/:targetId` | Quitar reaccion |
| GET | `/social/reactions/:targetType/:targetId` | Reacciones de recurso |
| GET | `/social/reactions/me` | Mis reacciones |

### Rutas de Activity Feed

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/social/feed` | Mi feed de actividad |
| GET | `/social/feed/:userId` | Feed de usuario |
| GET | `/social/activity` | Mi actividad |
| GET | `/social/activity/:userId` | Actividad de usuario |

### Rutas de Menciones

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/social/mentions` | Mis menciones |
| PATCH | `/social/mentions/:id/read` | Marcar como leida |
| PATCH | `/social/mentions/read-all` | Marcar todas leidas |
| GET | `/social/mentions/unread/count` | Conteo no leidas |

### Rutas de Estadisticas

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/social/stats` | Mis estadisticas sociales |
| GET | `/social/stats/:userId` | Estadisticas de usuario |

---

## Endpoints Detallados

### 1. Seguir Usuario

**Endpoint:** `POST /social/follow/:userId`

**Headers:**
```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (201 Created):**
```json
{
  "id": "follow-uuid",
  "followerId": "my-uuid",
  "followingId": "user-uuid",
  "status": "accepted",
  "notificationsEnabled": true,
  "createdAt": "2026-01-16T10:00:00.000Z",
  "following": {
    "id": "user-uuid",
    "username": "johndoe",
    "displayName": "John Doe",
    "avatarUrl": "https://..."
  }
}
```

**Response (201 - Cuenta privada):**
```json
{
  "id": "follow-uuid",
  "status": "pending",
  "message": "Follow request sent"
}
```

---

### 2. Obtener Feed

**Endpoint:** `GET /social/feed`

**Query Parameters:**
```typescript
{
  page?: number;
  limit?: number;
  type?: ActivityType[];     // Filtrar por tipo
  includeFollowing?: boolean; // Incluir actividad de seguidos
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "activity-uuid",
      "type": "video_upload",
      "userId": "user-uuid",
      "user": {
        "id": "user-uuid",
        "username": "creator123",
        "displayName": "Creator",
        "avatarUrl": "https://..."
      },
      "targetType": "video",
      "targetId": "video-uuid",
      "metadata": {
        "videoTitle": "Nuevo Video Tutorial"
      },
      "createdAt": "2026-01-16T08:00:00.000Z"
    },
    {
      "id": "activity-uuid-2",
      "type": "user_follow",
      "userId": "user-uuid-2",
      "user": {
        "id": "user-uuid-2",
        "username": "fan123"
      },
      "targetUserId": "my-uuid",
      "createdAt": "2026-01-16T07:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150
  }
}
```

---

### 3. Compartir Contenido

**Endpoint:** `POST /social/share`

**Request Body:**
```json
{
  "targetType": "video",
  "targetId": "video-uuid",
  "platform": "twitter",
  "message": "Mira este video increible!",
  "metadata": {
    "startTime": 120
  }
}
```

**Response (201 Created):**
```json
{
  "id": "share-uuid",
  "shareUrl": "https://platform.com/v/abc123?t=120",
  "shortUrl": "https://short.link/xyz",
  "embedCode": "<iframe src='...'></iframe>",
  "platform": "twitter",
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 4. Agregar Reaccion

**Endpoint:** `POST /social/reactions`

**Request Body:**
```json
{
  "targetType": "video",
  "targetId": "video-uuid",
  "reactionType": "love"
}
```

**Response (201 Created):**
```json
{
  "id": "reaction-uuid",
  "targetType": "video",
  "targetId": "video-uuid",
  "reactionType": "love",
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 5. Obtener Estadisticas Sociales

**Endpoint:** `GET /social/stats`

**Response (200 OK):**
```json
{
  "userId": "my-uuid",
  "followersCount": 1500,
  "followingCount": 250,
  "mutualFollowsCount": 120,
  "totalLikes": 45000,
  "totalShares": 3200,
  "totalComments": 8500,
  "totalVideos": 75,
  "totalViews": 500000,
  "engagementRate": 8.5,
  "lastActivityAt": "2026-01-16T09:00:00.000Z"
}
```

---

## Ejemplos de Integracion

### Servicio Social en React

```typescript
import axios from 'axios';

const socialApi = axios.create({
  baseURL: 'http://localhost:4000/api/social'
});

socialApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class SocialService {
  // Follows
  async follow(userId: string) {
    return (await socialApi.post(`/follow/${userId}`)).data;
  }

  async unfollow(userId: string) {
    return (await socialApi.delete(`/follow/${userId}`)).data;
  }

  async getFollowers(userId?: string) {
    const url = userId ? `/followers/${userId}` : '/followers';
    return (await socialApi.get(url)).data;
  }

  async getFollowing(userId?: string) {
    const url = userId ? `/following/${userId}` : '/following';
    return (await socialApi.get(url)).data;
  }

  // Feed
  async getFeed(params = {}) {
    return (await socialApi.get('/feed', { params })).data;
  }

  // Shares
  async share(targetType: string, targetId: string, platform: string, message?: string) {
    return (await socialApi.post('/share', {
      targetType,
      targetId,
      platform,
      message
    })).data;
  }

  // Reactions
  async addReaction(targetType: string, targetId: string, reactionType: string) {
    return (await socialApi.post('/reactions', {
      targetType,
      targetId,
      reactionType
    })).data;
  }

  async removeReaction(targetType: string, targetId: string) {
    return (await socialApi.delete(`/reactions/${targetType}/${targetId}`)).data;
  }

  // Blocks
  async block(userId: string, reason?: string) {
    return (await socialApi.post(`/block/${userId}`, { reason })).data;
  }

  async unblock(userId: string) {
    return (await socialApi.delete(`/block/${userId}`)).data;
  }

  // Stats
  async getStats(userId?: string) {
    const url = userId ? `/stats/${userId}` : '/stats';
    return (await socialApi.get(url)).data;
  }

  // Mentions
  async getMentions(params = {}) {
    return (await socialApi.get('/mentions', { params })).data;
  }

  async markMentionRead(id: string) {
    return (await socialApi.patch(`/mentions/${id}/read`)).data;
  }
}

export default new SocialService();
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Usuario bloqueado |
| 404 | Not Found - Usuario no encontrado |
| 409 | Conflict - Ya existe la relacion |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de User: `/docs/models/USER.md`
- Documentacion de Channel: `/docs/models/CHANNEL.md`
