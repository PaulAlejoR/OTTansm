# Social API Documentation

API para funciones sociales: follows, blocks, shares, reactions, activity feed y menciones.

## Base URL

```
/social
```

## Endpoints

### Follows

#### Seguir Usuario
```http
POST /social/follow/:userId
```

**Response:**
```json
{
  "data": {
    "id": "follow_123",
    "followerId": "user_1",
    "followingId": "user_2",
    "status": "pending|accepted|rejected",
    "notificationsEnabled": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Dejar de Seguir
```http
DELETE /social/follow/:userId
```

**Response:** `204 No Content`

#### Obtener Mis Seguidores
```http
GET /social/followers
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página (default: 1) |
| limit | number | Elementos por página (default: 20) |
| search | string | Buscar por nombre/username |
| status | string | Filtrar por estado (pending/accepted/rejected) |

**Response:**
```json
{
  "data": [
    {
      "id": "follow_123",
      "follower": {
        "id": "user_1",
        "username": "johndoe",
        "displayName": "John Doe",
        "avatar": "https://..."
      },
      "status": "accepted",
      "notificationsEnabled": true,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 20
}
```

#### Obtener Mis Seguidos
```http
GET /social/following
```

**Query Parameters:** Igual que followers

#### Obtener Seguidores de Usuario
```http
GET /social/followers/:userId
```

#### Obtener Seguidos de Usuario
```http
GET /social/following/:userId
```

#### Toggle Notificaciones de Follow
```http
PATCH /social/follow/:userId/notifications
```

**Body:**
```json
{
  "enabled": true
}
```

#### Obtener Solicitudes de Follow
```http
GET /social/follow/requests
```

#### Aceptar Solicitud
```http
PATCH /social/follow/requests/:requestId/accept
```

#### Rechazar Solicitud
```http
PATCH /social/follow/requests/:requestId/reject
```

#### Estadísticas de Follow
```http
GET /social/follow/stats
GET /social/follow/stats/:userId
```

**Response:**
```json
{
  "data": {
    "followers": 1500,
    "following": 250,
    "pendingRequests": 10,
    "mutualFollows": 100
  }
}
```

---

### Blocks

#### Bloquear Usuario
```http
POST /social/block/:userId
```

**Body (opcional):**
```json
{
  "reason": "Spam o comportamiento inapropiado"
}
```

**Response:**
```json
{
  "data": {
    "id": "block_123",
    "blockerId": "user_1",
    "blockedId": "user_2",
    "reason": "Spam",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Desbloquear Usuario
```http
DELETE /social/block/:userId
```

**Response:** `204 No Content`

#### Obtener Usuarios Bloqueados
```http
GET /social/blocks
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Elementos por página |

#### Verificar si Está Bloqueado
```http
GET /social/blocks/check/:userId
```

**Response:**
```json
{
  "data": {
    "isBlocked": true,
    "block": {
      "id": "block_123",
      "reason": "Spam",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

---

### Shares

#### Compartir Contenido
```http
POST /social/share
```

**Body:**
```json
{
  "targetType": "video|channel|playlist|post",
  "targetId": "content_123",
  "platform": "facebook|twitter|whatsapp|telegram|linkedin|reddit|pinterest|email|copy_link|embed",
  "message": "Mensaje opcional del usuario"
}
```

**Response:**
```json
{
  "data": {
    "id": "share_123",
    "userId": "user_1",
    "targetType": "video",
    "targetId": "video_123",
    "platform": "twitter",
    "message": "¡Mira este video!",
    "shareUrl": "https://...",
    "clicks": 0,
    "metadata": {
      "title": "Título del video",
      "thumbnail": "https://...",
      "description": "Descripción"
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Obtener Mis Shares
```http
GET /social/shares
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Elementos por página |
| platform | string | Filtrar por plataforma |

#### Obtener Shares de un Recurso
```http
GET /social/shares/:targetType/:targetId
```

#### Registrar Click en Share
```http
POST /social/shares/:shareId/click
```

**Response:**
```json
{
  "data": {
    "clicks": 15
  }
}
```

#### Estadísticas de Share
```http
GET /social/shares/:shareId/stats
```

**Response:**
```json
{
  "data": {
    "totalShares": 50,
    "totalClicks": 250,
    "clickRate": 5.0,
    "byPlatform": {
      "twitter": { "shares": 20, "clicks": 100 },
      "facebook": { "shares": 15, "clicks": 80 },
      "whatsapp": { "shares": 15, "clicks": 70 }
    }
  }
}
```

---

### Reactions

#### Agregar Reacción
```http
POST /social/reactions
```

**Body:**
```json
{
  "targetType": "video|channel|playlist|comment|post",
  "targetId": "content_123",
  "type": "like|dislike|love|haha|wow|sad|angry"
}
```

**Response:**
```json
{
  "data": {
    "id": "reaction_123",
    "userId": "user_1",
    "targetType": "video",
    "targetId": "video_123",
    "type": "love",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Quitar Reacción
```http
DELETE /social/reactions/:targetType/:targetId
```

**Response:** `204 No Content`

#### Obtener Reacciones de un Recurso
```http
GET /social/reactions/:targetType/:targetId
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Elementos por página |

**Response:**
```json
{
  "data": [
    {
      "id": "reaction_123",
      "user": {
        "id": "user_1",
        "username": "johndoe",
        "displayName": "John Doe",
        "avatar": "https://..."
      },
      "type": "love",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 500,
  "page": 1,
  "limit": 20
}
```

#### Conteo de Reacciones
```http
GET /social/reactions/:targetType/:targetId/counts
```

**Response:**
```json
{
  "data": {
    "like": 150,
    "dislike": 10,
    "love": 75,
    "haha": 25,
    "wow": 15,
    "sad": 5,
    "angry": 2
  }
}
```

#### Obtener Mis Reacciones
```http
GET /social/reactions/me
```

---

### Activity Feed

#### Obtener Mi Feed
```http
GET /social/feed
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Elementos por página |
| type | string[] | Filtrar por tipos de actividad |
| includeFollowing | boolean | Incluir actividad de seguidos |

**Response:**
```json
{
  "data": [
    {
      "id": "activity_123",
      "type": "like|comment|share|follow|upload|...",
      "user": {
        "id": "user_1",
        "username": "johndoe",
        "displayName": "John Doe",
        "avatar": "https://..."
      },
      "targetType": "video",
      "targetId": "video_123",
      "metadata": {
        "targetTitle": "Título del video",
        "targetThumbnail": "https://...",
        "extraInfo": {}
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 20
}
```

#### Tipos de Actividad
| Tipo | Descripción |
|------|-------------|
| follow | Nuevo seguidor |
| unfollow | Dejó de seguir |
| like | Me gusta en contenido |
| comment | Comentario nuevo |
| share | Contenido compartido |
| watch | Contenido visto |
| upload | Nuevo contenido subido |
| subscribe | Nueva suscripción |
| reaction | Reacción a contenido |
| mention | Mención en comentario |
| reply | Respuesta a comentario |
| playlist_add | Agregado a playlist |
| favorite | Agregado a favoritos |
| rate | Calificación de contenido |

#### Obtener Feed de Usuario
```http
GET /social/feed/:userId
```

#### Obtener Mi Actividad
```http
GET /social/activity
```

#### Obtener Actividad de Usuario
```http
GET /social/activity/:userId
```

---

### Mentions

#### Obtener Mis Menciones
```http
GET /social/mentions
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Elementos por página |
| isRead | boolean | Filtrar por leídas/no leídas |

**Response:**
```json
{
  "data": [
    {
      "id": "mention_123",
      "mentionedBy": {
        "id": "user_1",
        "username": "johndoe",
        "displayName": "John Doe",
        "avatar": "https://..."
      },
      "targetType": "comment",
      "targetId": "comment_123",
      "context": "...@username esto es genial...",
      "isRead": false,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 20
}
```

#### Marcar Mención como Leída
```http
PATCH /social/mentions/:mentionId/read
```

#### Marcar Todas como Leídas
```http
PATCH /social/mentions/read-all
```

**Response:**
```json
{
  "data": {
    "count": 10
  }
}
```

#### Conteo de No Leídas
```http
GET /social/mentions/unread/count
```

**Response:**
```json
{
  "data": {
    "count": 5
  }
}
```

---

### Stats

#### Obtener Mis Estadísticas
```http
GET /social/stats
```

**Response:**
```json
{
  "data": {
    "followers": 1500,
    "following": 250,
    "likes": 5000,
    "shares": 300,
    "comments": 150,
    "mentions": 75,
    "views": 50000,
    "watchTime": 125000
  }
}
```

#### Obtener Estadísticas de Usuario
```http
GET /social/stats/:userId
```

---

## Enums

### FollowStatus
```typescript
enum FollowStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected'
}
```

### TargetType
```typescript
enum TargetType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  PLAYLIST = 'playlist',
  COMMENT = 'comment',
  USER = 'user',
  POST = 'post'
}
```

### ReactionType
```typescript
enum ReactionType {
  LIKE = 'like',
  DISLIKE = 'dislike',
  LOVE = 'love',
  HAHA = 'haha',
  WOW = 'wow',
  SAD = 'sad',
  ANGRY = 'angry'
}
```

### SharePlatform
```typescript
enum SharePlatform {
  FACEBOOK = 'facebook',
  TWITTER = 'twitter',
  WHATSAPP = 'whatsapp',
  TELEGRAM = 'telegram',
  LINKEDIN = 'linkedin',
  REDDIT = 'reddit',
  PINTEREST = 'pinterest',
  EMAIL = 'email',
  COPY_LINK = 'copy_link',
  EMBED = 'embed'
}
```

### ActivityType
```typescript
enum ActivityType {
  FOLLOW = 'follow',
  UNFOLLOW = 'unfollow',
  LIKE = 'like',
  COMMENT = 'comment',
  SHARE = 'share',
  WATCH = 'watch',
  UPLOAD = 'upload',
  SUBSCRIBE = 'subscribe',
  REACTION = 'reaction',
  MENTION = 'mention',
  REPLY = 'reply',
  PLAYLIST_ADD = 'playlist_add',
  FAVORITE = 'favorite',
  RATE = 'rate'
}
```

---

## Errores Comunes

| Código | Mensaje | Descripción |
|--------|---------|-------------|
| 400 | INVALID_TARGET | Target type o ID inválido |
| 400 | ALREADY_FOLLOWING | Ya sigues a este usuario |
| 400 | ALREADY_BLOCKED | Usuario ya bloqueado |
| 400 | CANNOT_FOLLOW_SELF | No puedes seguirte a ti mismo |
| 400 | CANNOT_BLOCK_SELF | No puedes bloquearte a ti mismo |
| 403 | USER_BLOCKED | Usuario te ha bloqueado |
| 403 | BLOCKED_USER | Has bloqueado a este usuario |
| 404 | USER_NOT_FOUND | Usuario no encontrado |
| 404 | FOLLOW_NOT_FOUND | Relación de follow no encontrada |
| 404 | REACTION_NOT_FOUND | Reacción no encontrada |
| 404 | MENTION_NOT_FOUND | Mención no encontrada |
| 429 | RATE_LIMIT_EXCEEDED | Límite de acciones excedido |

---

## Hooks Disponibles

```typescript
// Follows
useFollowUser()
useUnfollowUser()
useMyFollowers(query?)
useMyFollowing(query?)
useUserFollowers(userId, query?)
useUserFollowing(userId, query?)
useToggleFollowNotifications()
useFollowRequests(query?)
useAcceptFollowRequest()
useRejectFollowRequest()
useFollowStats(userId?)
useToggleFollow()

// Blocks
useBlockUser()
useUnblockUser()
useBlockedUsers(query?)
useCheckIfBlocked(userId)
useToggleBlock()

// Shares
useShareContent()
useMyShares(query?)
useResourceShares(targetType, targetId, query?)
useRecordShareClick()
useShareStats(shareId)

// Reactions
useAddReaction()
useRemoveReaction()
useResourceReactions(targetType, targetId, query?)
useReactionCounts(targetType, targetId)
useMyReactions(query?)
useToggleReaction()

// Feed
useMyFeed(query?)
useMyFeedInfinite(query?)
useUserFeed(userId, query?)
useMyActivity(query?)
useMyActivityInfinite(query?)
useUserActivity(userId, query?)

// Mentions
useMyMentions(query?)
useMarkMentionAsRead()
useMarkAllMentionsAsRead()
useUnreadMentionsCount()

// Stats
useMyStats()
useUserStats(userId)
```

---

## Ejemplo de Uso

### Seguir Usuario
```typescript
import { useFollowUser, useToggleFollow } from '@/hooks/useSocial';

function FollowButton({ userId, isFollowing }: Props) {
  const { toggle, isLoading } = useToggleFollow();
  
  const handleClick = async () => {
    await toggle(userId, isFollowing);
  };
  
  return (
    <button onClick={handleClick} disabled={isLoading}>
      {isFollowing ? 'Siguiendo' : 'Seguir'}
    </button>
  );
}
```

### Agregar Reacción
```typescript
import { useToggleReaction } from '@/hooks/useSocial';
import { ReactionType, TargetType } from '@/types/social.types';

function ReactionButton({ targetType, targetId, hasReacted }: Props) {
  const { toggle, isLoading } = useToggleReaction();
  
  const handleClick = async () => {
    await toggle({
      targetType,
      targetId,
      type: ReactionType.LOVE
    }, hasReacted);
  };
  
  return (
    <button onClick={handleClick} disabled={isLoading}>
      ❤️
    </button>
  );
}
```

### Compartir Contenido
```typescript
import { useShareContent } from '@/hooks/useSocial';
import { openShareWindow } from '@/services/social';
import { SharePlatform, TargetType } from '@/types/social.types';

function ShareButton({ videoId, url, title }: Props) {
  const shareMutation = useShareContent();
  
  const handleShare = async (platform: SharePlatform) => {
    // Registrar share en backend
    await shareMutation.mutateAsync({
      targetType: TargetType.VIDEO,
      targetId: videoId,
      platform
    });
    
    // Abrir ventana de share
    openShareWindow(platform, url, title);
  };
  
  return (
    <div>
      <button onClick={() => handleShare(SharePlatform.TWITTER)}>
        🐦 Twitter
      </button>
      <button onClick={() => handleShare(SharePlatform.FACEBOOK)}>
        📘 Facebook
      </button>
    </div>
  );
}
```

### Feed de Actividad
```typescript
import { useMyFeedInfinite } from '@/hooks/useSocial';
import { generateActivityMessage, formatRelativeTime } from '@/services/social';

function ActivityFeed() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useMyFeedInfinite({ limit: 20 });
  
  const activities = data?.pages.flatMap(p => p.data) || [];
  
  return (
    <div>
      {activities.map(activity => (
        <div key={activity.id}>
          <p>{generateActivityMessage(activity)}</p>
          <span>{formatRelativeTime(activity.createdAt)}</span>
        </div>
      ))}
      
      {hasNextPage && (
        <button 
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          Cargar más
        </button>
      )}
    </div>
  );
}
```

---

## Utilidades del Servicio

```typescript
import {
  // Reactions
  getReactionIcon,
  getReactionName,
  getReactionColor,
  formatReactionCounts,
  getDominantReaction,
  getTotalReactions,
  
  // Platforms
  getPlatformIcon,
  getPlatformName,
  generateShareUrl,
  openShareWindow,
  
  // Activities
  getActivityIcon,
  getActivityName,
  generateActivityMessage,
  groupActivitiesByDate,
  
  // Follows
  getFollowStatusName,
  isFollowActive,
  isFollowPending,
  formatFollowStats,
  
  // Mentions
  extractMentions,
  highlightMentions,
  
  // Stats
  formatSocialStats,
  calculateEngagementRate,
  
  // Date/Number
  formatRelativeTime,
  formatNumber,
  
  // Validation
  isValidUsername,
  isValidShareUrl
} from '@/services/social';
```

---

## Configuración

### Variables de Entorno
```env
# Social API
NEXT_PUBLIC_SOCIAL_API_URL=/social

# Límites
SOCIAL_MAX_FOLLOWS_PER_DAY=100
SOCIAL_MAX_SHARES_PER_HOUR=50
SOCIAL_MAX_REACTIONS_PER_MINUTE=30
```

### Query Keys
```typescript
import { socialKeys } from '@/hooks/useSocial';

// Invalidar cache de follows
queryClient.invalidateQueries({ queryKey: socialKeys.followers() });

// Invalidar todo el cache social
queryClient.invalidateQueries({ queryKey: socialKeys.all });
```
