# Comment Module

Módulo de comentarios para la plataforma OTT. Proporciona funcionalidades completas de comentarios en videos incluyendo respuestas anidadas, reacciones (like/dislike), reportes, moderación y detección de spam.

---

## Tabla de Contenidos

- [Modelos Prisma](#modelos-prisma)
- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [Eventos del Dominio](#eventos-del-dominio)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Modelos Prisma

### Comment

```prisma
model Comment {
  id            String        @id @default(uuid()) @db.Uuid
  videoId       String        @map("video_id") @db.Uuid
  userId        String        @map("user_id") @db.Uuid
  parentId      String?       @map("parent_id") @db.Uuid
  content       String        @db.Text
  status        CommentStatus @default(published)
  isEdited      Boolean       @default(false) @map("is_edited")
  editedAt      DateTime?     @map("edited_at") @db.Timestamptz(6)
  likesCount    Int           @default(0) @map("likes_count")
  dislikesCount Int           @default(0) @map("dislikes_count")
  repliesCount  Int           @default(0) @map("replies_count")
  isPinned      Boolean       @default(false) @map("is_pinned")
  isHighlighted Boolean       @default(false) @map("is_highlighted")
  createdAt     DateTime      @default(now()) @map("created_at")
  updatedAt     DateTime      @updatedAt @map("updated_at")
  deletedAt     DateTime?     @map("deleted_at")

  // Relations
  video   Video            @relation(...)
  user    User             @relation(...)
  parent  Comment?         @relation("CommentReplies", ...)
  replies Comment[]        @relation("CommentReplies")
  reports CommentReport[]

  @@map("comments")
}
```

### CommentReport

```prisma
model CommentReport {
  id              String       @id @default(uuid()) @db.Uuid
  commentId       String       @map("comment_id") @db.Uuid
  reportedBy      String       @map("reported_by") @db.Uuid
  reason          ReportReason @map("reason")
  description     String?      @db.Text
  status          ReportStatus @default(pending)
  reviewedBy      String?      @map("reviewed_by") @db.Uuid
  reviewedAt      DateTime?    @map("reviewed_at")
  resolutionNotes String?      @map("resolution_notes") @db.Text
  createdAt       DateTime     @default(now()) @map("created_at")
  updatedAt       DateTime     @updatedAt @map("updated_at")

  // Relations
  comment  Comment @relation(...)
  reporter User    @relation("ReportedBy", ...)
  reviewer User?   @relation("ReviewedBy", ...)

  @@map("comment_reports")
}
```

---

## Interfaces

### IComment

```typescript
interface IComment {
  id: string;
  videoId: string;
  userId: string;
  parentId: string | null;
  content: string;
  status: CommentStatus;
  isEdited: boolean;
  editedAt: Date | null;
  likesCount: number;
  dislikesCount: number;
  repliesCount: number;
  isPinned: boolean;
  isHighlighted: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
```

### ICommentWithRelations

```typescript
interface ICommentWithRelations extends IComment {
  user?: ICommentUser;
  replies?: IComment[];
  parent?: IComment | null;
  userReaction?: ReactionType | null;
}
```

### ICommentUser

```typescript
interface ICommentUser {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  isChannelOwner?: boolean;
}
```

### ICommentReport

```typescript
interface ICommentReport {
  id: string;
  commentId: string;
  reportedBy: string;
  reason: ReportReason;
  description: string | null;
  status: ReportStatus;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  resolutionNotes: string | null;
  createdAt: Date;
  updatedAt: Date;
}
```

### ICommentReaction

```typescript
interface ICommentReaction {
  id: string;
  commentId: string;
  userId: string;
  type: ReactionType;
  createdAt: Date;
}
```

### IThreadedComment

```typescript
interface IThreadedComment extends ICommentWithRelations {
  depth: number;
  path: string[];
  children: IThreadedComment[];
}
```

### ICommentStats

```typescript
interface ICommentStats {
  totalComments: number;
  totalReplies: number;
  averageLikes: number;
  averageRepliesPerComment: number;
  topCommenters: Array<{
    userId: string;
    username: string;
    commentCount: number;
  }>;
  commentsByStatus: Record<CommentStatus, number>;
  reportsCount: number;
  pendingReports: number;
}
```

### IVideoCommentStats

```typescript
interface IVideoCommentStats {
  videoId: string;
  totalComments: number;
  totalReplies: number;
  totalReactions: number;
  engagementRate: number;
  sentimentScore?: number;
}
```

### ISpamCheckResult

```typescript
interface ISpamCheckResult {
  isSpam: boolean;
  confidence: number;
  reasons: string[];
  suggestedAction: CommentStatus;
}
```

### ISpamDetectionConfig

```typescript
interface ISpamDetectionConfig {
  enabled: boolean;
  autoHideThreshold: number;
  autoFlagThreshold: number;
  maxLinksAllowed: number;
  minAccountAge: number;           // días
  maxRepeatedChars: number;
  bannedPatterns: string[];
}
```

---

## Enums

### CommentStatus

| Valor | Descripción |
|-------|-------------|
| `PUBLISHED` | Comentario visible públicamente |
| `PENDING` | Pendiente de moderación |
| `FLAGGED` | Marcado para revisión |
| `HIDDEN` | Oculto por moderación |
| `DELETED` | Eliminado (soft delete) |

### ReportReason

| Valor | Descripción |
|-------|-------------|
| `SPAM` | Contenido spam o publicidad |
| `HARASSMENT` | Acoso o bullying |
| `HATE_SPEECH` | Discurso de odio |
| `VIOLENCE` | Contenido violento |
| `ADULT_CONTENT` | Contenido para adultos |
| `MISINFORMATION` | Desinformación |
| `OTHER` | Otra razón |

### ReportStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING` | Pendiente de revisión |
| `REVIEWING` | En proceso de revisión |
| `RESOLVED` | Reporte resuelto |
| `DISMISSED` | Reporte descartado |

### CommentSortBy

| Valor | Descripción |
|-------|-------------|
| `NEWEST` | Más recientes primero |
| `OLDEST` | Más antiguos primero |
| `TOP` | Más likes primero |
| `CONTROVERSIAL` | Mayor ratio likes/dislikes |

### ReactionType

| Valor | Descripción |
|-------|-------------|
| `LIKE` | Me gusta |
| `DISLIKE` | No me gusta |

---

## DTOs

### Create DTOs

#### CreateCommentDto

```typescript
class CreateCommentDto {
  @IsUUID()
  videoId: string;                  // ID del video

  @IsString()
  @MinLength(1)
  @MaxLength(10000)
  @Transform(({ value }) => value?.trim())
  content: string;                  // Contenido del comentario

  @IsOptional()
  @IsUUID()
  parentId?: string;                // ID del comentario padre (para respuestas)
}
```

#### ReplyCommentDto

```typescript
class ReplyCommentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(10000)
  @Transform(({ value }) => value?.trim())
  content: string;                  // Contenido de la respuesta
}
```

#### ReportCommentDto

```typescript
class ReportCommentDto {
  @IsEnum(ReportReason)
  reason: ReportReason;             // Razón del reporte

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;             // Descripción adicional
}
```

#### CommentReactionDto

```typescript
class CommentReactionDto {
  @IsEnum(ReactionType)
  type: ReactionType;               // Tipo de reacción (like/dislike)
}
```

### Query DTOs

#### CommentQueryDto

```typescript
class CommentQueryDto {
  @IsOptional()
  @IsEnum(CommentStatus)
  status?: CommentStatus;           // Filtrar por estado

  @IsOptional()
  @IsArray()
  @IsEnum(CommentStatus, { each: true })
  statuses?: CommentStatus[];       // Filtrar por múltiples estados

  @IsOptional()
  @IsBoolean()
  isPinned?: boolean;               // Filtrar solo fijados

  @IsOptional()
  @IsBoolean()
  includeReplies?: boolean;         // Incluir respuestas

  @IsOptional()
  @Type(() => Number)
  repliesDepth?: number = 2;        // Profundidad de respuestas

  @IsOptional()
  @IsEnum(CommentSortBy)
  sortBy?: CommentSortBy = CommentSortBy.NEWEST; // Ordenamiento

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;                // Página

  @IsOptional()
  @Type(() => Number)
  limit?: number = 20;              // Límite por página
}
```

#### RepliesQueryDto

```typescript
class RepliesQueryDto {
  @IsOptional()
  @IsEnum(CommentSortBy)
  sortBy?: CommentSortBy = CommentSortBy.OLDEST; // Ordenamiento

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;                // Página

  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;              // Límite por página
}
```

#### ReportQueryDto

```typescript
class ReportQueryDto {
  @IsOptional()
  @IsUUID()
  commentId?: string;               // Filtrar por comentario

  @IsOptional()
  @IsEnum(ReportReason)
  reason?: ReportReason;            // Filtrar por razón

  @IsOptional()
  @IsEnum(['pending', 'reviewing', 'resolved', 'dismissed'])
  status?: string;                  // Filtrar por estado

  @IsOptional()
  @Type(() => Date)
  startDate?: Date;                 // Fecha inicio

  @IsOptional()
  @Type(() => Date)
  endDate?: Date;                   // Fecha fin

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;                // Página

  @IsOptional()
  @Type(() => Number)
  limit?: number = 20;              // Límite por página
}
```

### Update DTOs

#### UpdateCommentDto

```typescript
class UpdateCommentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(10000)
  @Transform(({ value }) => value?.trim())
  content: string;                  // Nuevo contenido
}
```

#### AdminUpdateCommentDto

```typescript
class AdminUpdateCommentDto extends PartialType(UpdateCommentDto) {
  @IsOptional()
  @IsEnum(CommentStatus)
  status?: CommentStatus;           // Cambiar estado

  @IsOptional()
  @IsBoolean()
  isPinned?: boolean;               // Fijar/desfijar

  @IsOptional()
  @IsBoolean()
  isHighlighted?: boolean;          // Destacar/no destacar
}
```

#### HighlightCommentDto

```typescript
class HighlightCommentDto {
  @IsBoolean()
  isHighlighted: boolean;           // Estado de destacado
}
```

### Moderation DTOs

#### ModerationActionDto

```typescript
class ModerationActionDto {
  @IsEnum(['approve', 'hide', 'flag', 'delete'])
  action: 'approve' | 'hide' | 'flag' | 'delete'; // Acción a tomar

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;                  // Razón de la acción

  @IsOptional()
  @IsBoolean()
  notifyUser?: boolean = false;     // Notificar al usuario
}
```

#### BulkModerationDto

```typescript
class BulkModerationDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  @IsUUID('4', { each: true })
  commentIds: string[];             // IDs de comentarios

  @IsEnum(CommentStatus)
  action: CommentStatus;            // Estado a aplicar

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;                  // Razón de la acción
}
```

#### ResolveReportDto

```typescript
class ResolveReportDto {
  @IsEnum(['resolved', 'dismissed'])
  status: 'resolved' | 'dismissed'; // Resolución

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  resolutionNotes?: string;         // Notas de resolución

  @IsOptional()
  @IsEnum(CommentStatus)
  actionOnComment?: CommentStatus;  // Acción sobre el comentario
}
```

---

## Endpoints REST

### Comentarios de Video (Públicos)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/videos/:videoId/comments` | Obtener comentarios de un video | Opcional |
| `POST` | `/videos/:videoId/comments` | Crear comentario en video | Requerido |

### Comentarios Individuales

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/comments/:id` | Obtener un comentario | Opcional |
| `PUT` | `/comments/:id` | Editar comentario (propietario) | Requerido |
| `DELETE` | `/comments/:id` | Eliminar comentario (propietario) | Requerido |

### Respuestas

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/comments/:id/replies` | Obtener respuestas | Opcional |
| `POST` | `/comments/:id/replies` | Crear respuesta | Requerido |

### Reacciones

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/comments/:id/reactions` | Agregar reacción (like/dislike) | Requerido |
| `DELETE` | `/comments/:id/reactions` | Quitar reacción | Requerido |

### Reportes (Usuario)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/comments/:id/reports` | Reportar comentario | Requerido |

### Administración / Moderación

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/comments/reports` | Listar reportes | Admin, Moderator |
| `GET` | `/admin/comments/reports/pending/count` | Contar reportes pendientes | Admin, Moderator |
| `PUT` | `/admin/comments/reports/:id` | Resolver reporte | Admin, Moderator |
| `POST` | `/admin/comments/:id/pin` | Fijar comentario | Admin, Moderator |
| `DELETE` | `/admin/comments/:id/pin` | Desfijar comentario | Admin, Moderator |
| `PATCH` | `/admin/comments/:id/highlight` | Destacar comentario | Admin, Moderator |
| `POST` | `/admin/comments/:id/moderate` | Moderar comentario | Admin, Moderator |
| `POST` | `/admin/comments/moderate/bulk` | Moderación masiva | Admin, Moderator |
| `GET` | `/admin/videos/:videoId/comments/stats` | Estadísticas de comentarios | Admin, Moderator |

---

## Eventos del Dominio

### Lifecycle Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.created` | Comentario creado | `{ comment, videoId, isReply }` |
| `comment.updated` | Comentario actualizado | `{ comment, changes, updatedBy }` |
| `comment.deleted` | Comentario eliminado | `{ commentId, videoId, userId, deletedBy, isSoftDelete }` |

### Reply Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.reply_created` | Respuesta creada | `{ reply, parentComment, videoId }` |

### Reaction Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.reaction_added` | Reacción agregada | `{ commentId, userId, reactionType, newLikesCount, newDislikesCount }` |
| `comment.reaction_removed` | Reacción removida | `{ commentId, userId, previousReactionType, newLikesCount, newDislikesCount }` |
| `comment.reaction_changed` | Reacción cambiada | `{ commentId, userId, previousType, newType, newLikesCount, newDislikesCount }` |

### Moderation Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.pinned` | Comentario fijado | `{ commentId, videoId, pinnedBy }` |
| `comment.unpinned` | Comentario desfijado | `{ commentId, videoId, unpinnedBy }` |
| `comment.highlighted` | Comentario destacado | `{ commentId, videoId, highlightedBy }` |
| `comment.moderated` | Comentario moderado | `{ commentId, previousStatus, newStatus, moderatorId, reason }` |
| `comment.bulk_moderated` | Moderación masiva | `{ commentIds, action, moderatorId, count }` |

### Report Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.reported` | Comentario reportado | `{ report, commentId, reporterUserId }` |
| `comment.report_resolved` | Reporte resuelto | `{ reportId, commentId, resolution, reviewerId, actionTaken }` |

### Spam Events

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `comment.spam_detected` | Spam detectado | `{ commentId, userId, confidence, reasons, actionTaken }` |

---

## Ejemplos de Uso

### REST API

#### Obtener Comentarios de un Video

```bash
curl -X GET "http://localhost:3000/videos/{videoId}/comments?sortBy=top&page=1&limit=20&includeReplies=true&repliesDepth=2"
```

**Respuesta:**
```json
{
  "comments": [
    {
      "id": "comment-uuid",
      "videoId": "video-uuid",
      "userId": "user-uuid",
      "content": "¡Excelente video!",
      "status": "published",
      "likesCount": 150,
      "dislikesCount": 3,
      "repliesCount": 12,
      "isPinned": true,
      "isHighlighted": false,
      "isEdited": false,
      "createdAt": "2026-01-15T10:30:00Z",
      "user": {
        "id": "user-uuid",
        "username": "juan_garcia",
        "displayName": "Juan García",
        "avatarUrl": "https://...",
        "isVerified": true,
        "isChannelOwner": false
      },
      "replies": [
        {
          "id": "reply-uuid",
          "content": "Totalmente de acuerdo",
          "likesCount": 25,
          "user": { }
        }
      ],
      "userReaction": "like"
    }
  ],
  "total": 234,
  "page": 1,
  "limit": 20,
  "totalPages": 12,
  "hasNext": true,
  "hasPrev": false
}
```

#### Crear Comentario

```bash
curl -X POST http://localhost:3000/videos/{videoId}/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "Me encantó la escena del minuto 15:30, increíble cinematografía 🎬"
  }'
```

#### Crear Respuesta a Comentario

```bash
curl -X POST http://localhost:3000/comments/{commentId}/replies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "@juan_garcia Sí, esa escena es memorable. El director hizo un trabajo increíble."
  }'
```

#### Editar Comentario

```bash
curl -X PUT http://localhost:3000/comments/{commentId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "Me encantó la escena del minuto 15:30, increíble cinematografía 🎬 [EDITADO: también la música]"
  }'
```

#### Dar Like a Comentario

```bash
curl -X POST http://localhost:3000/comments/{commentId}/reactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "type": "like"
  }'
```

#### Quitar Reacción

```bash
curl -X DELETE http://localhost:3000/comments/{commentId}/reactions \
  -H "Authorization: Bearer {token}"
```

#### Reportar Comentario

```bash
curl -X POST http://localhost:3000/comments/{commentId}/reports \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "reason": "harassment",
    "description": "El usuario está haciendo comentarios ofensivos hacia otros usuarios"
  }'
```

### Administración

#### Obtener Reportes Pendientes

```bash
curl -X GET "http://localhost:3000/admin/comments/reports?status=pending&page=1&limit=20" \
  -H "Authorization: Bearer {admin_token}"
```

#### Resolver Reporte

```bash
curl -X PUT http://localhost:3000/admin/comments/reports/{reportId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "status": "resolved",
    "resolutionNotes": "Comentario eliminado por violar términos de servicio",
    "actionOnComment": "deleted"
  }'
```

#### Fijar Comentario

```bash
curl -X POST http://localhost:3000/admin/comments/{commentId}/pin \
  -H "Authorization: Bearer {admin_token}"
```

#### Desfijar Comentario

```bash
curl -X DELETE http://localhost:3000/admin/comments/{commentId}/pin \
  -H "Authorization: Bearer {admin_token}"
```

#### Destacar Comentario

```bash
curl -X PATCH http://localhost:3000/admin/comments/{commentId}/highlight \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "isHighlighted": true
  }'
```

#### Moderar Comentario Individual

```bash
curl -X POST http://localhost:3000/admin/comments/{commentId}/moderate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "action": "hide",
    "reason": "Contenido inapropiado detectado",
    "notifyUser": true
  }'
```

#### Moderación Masiva

```bash
curl -X POST http://localhost:3000/admin/comments/moderate/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "commentIds": [
      "comment-uuid-1",
      "comment-uuid-2",
      "comment-uuid-3"
    ],
    "action": "hidden",
    "reason": "Spam detectado automáticamente"
  }'
```

#### Obtener Estadísticas de Comentarios

```bash
curl -X GET http://localhost:3000/admin/videos/{videoId}/comments/stats \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "videoId": "video-uuid",
  "totalComments": 1250,
  "totalReplies": 3400,
  "totalReactions": 15600,
  "engagementRate": 0.78
}
```

---

## Diagrama de Flujo

### Flujo de Comentarios

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      SISTEMA DE COMENTARIOS                                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│   Usuario    │                            │ CommentService   │
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  1. Escribir comentario                     │
       ├────────────────────────────────────────────►│
       │     POST /videos/:videoId/comments          │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │  Spam Detection  │
       │                                    │  - Patrones      │
       │                                    │  - Links         │
       │                                    │  - Repeticiones  │
       │                                    └────────┬─────────┘
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌─────────────────┐          ┌─────────────────┐
       │                    │ Spam Detectado  │          │ Contenido OK    │
       │                    │ status=flagged  │          │ status=published│
       │                    │ o status=hidden │          │                 │
       │                    └─────────────────┘          └─────────────────┘
       │                              │                              │
       │                              └──────────────┬───────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Guardar en DB    │
       │                                    │ (Prisma/PG)      │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Emit Event       │
       │                                    │ comment.created  │
       │                                    └────────┬─────────┘
       │                                             │
       │  2. Comentario creado                       │
       │◄────────────────────────────────────────────┤
       │                                             │
```

### Flujo de Respuestas Anidadas

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     SISTEMA DE RESPUESTAS ANIDADAS                           │
└─────────────────────────────────────────────────────────────────────────────┘

     Comentario Raíz (parentId = null)
            │
            ├──► Respuesta Nivel 1 (parentId = raíz)
            │         │
            │         ├──► Respuesta Nivel 2 (parentId = nivel1)
            │         │         │
            │         │         └──► Respuesta Nivel 3 (parentId = nivel2)
            │         │
            │         └──► Respuesta Nivel 2 (parentId = nivel1)
            │
            └──► Respuesta Nivel 1 (parentId = raíz)
                      │
                      └──► Respuesta Nivel 2 (parentId = nivel1)

┌─────────────────────────────────────────────────────────────────────────────┐
│  Estructura IThreadedComment:                                                │
│                                                                              │
│  {                                                                           │
│    id: "comment-1",                                                          │
│    content: "Comentario principal",                                          │
│    depth: 0,                                                                 │
│    path: ["comment-1"],                                                      │
│    children: [                                                               │
│      {                                                                       │
│        id: "comment-2",                                                      │
│        content: "Respuesta",                                                 │
│        depth: 1,                                                             │
│        path: ["comment-1", "comment-2"],                                     │
│        children: [...]                                                       │
│      }                                                                       │
│    ]                                                                         │
│  }                                                                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Flujo de Reacciones

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       SISTEMA DE REACCIONES                                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│   Usuario    │                            │ CommentService   │
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  POST /comments/:id/reactions               │
       │  { type: "like" }                           │
       ├────────────────────────────────────────────►│
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ ¿Tiene reacción  │
       │                                    │ existente?       │
       │                                    └────────┬─────────┘
       │                                             │
       │                     ┌───────────────────────┼───────────────────────┐
       │                     ▼                       ▼                       ▼
       │           ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
       │           │ Sin reacción    │     │ Misma reacción  │     │ Reacción difer. │
       │           │ → Crear nueva   │     │ → Sin cambios   │     │ → Actualizar    │
       │           │ likesCount++    │     │                 │     │ swap counts     │
       │           └─────────────────┘     └─────────────────┘     └─────────────────┘
       │                     │                       │                       │
       │                     ▼                       ▼                       ▼
       │           ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
       │           │ reaction_added  │     │ (no event)      │     │ reaction_changed│
       │           └─────────────────┘     └─────────────────┘     └─────────────────┘
       │                     │                       │                       │
       │                     └───────────────────────┴───────────────────────┘
       │                                             │
       │  Comentario actualizado con contadores      │
       │◄────────────────────────────────────────────┤
       │                                             │
```

### Flujo de Moderación y Reportes

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    FLUJO DE MODERACIÓN Y REPORTES                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐      ┌──────────────┐      ┌──────────────────┐
│   Usuario    │      │  Moderador   │      │ CommentService   │
└──────┬───────┘      └──────┬───────┘      └────────┬─────────┘
       │                     │                       │
       │  1. Reportar comentario                     │
       ├─────────────────────────────────────────────►
       │     reason: harassment                      │
       │                                             │
       │                              ┌──────────────▼──────────────┐
       │                              │ Crear CommentReport         │
       │                              │ status: pending             │
       │                              └──────────────┬──────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Emit Event       │
       │                                    │ comment.reported │
       │                                    └────────┬─────────┘
       │                                             │
       │                     │  2. Ver reportes     │
       │                     ├──────────────────────►│
       │                     │  GET /admin/comments/reports
       │                     │                       │
       │                     │  3. Revisar y resolver│
       │                     ├──────────────────────►│
       │                     │  PUT .../reports/:id  │
       │                     │  { status: resolved,  │
       │                     │    actionOnComment:   │
       │                     │    "deleted" }        │
       │                     │                       │
       │                              ┌──────────────▼──────────────┐
       │                              │ Actualizar CommentReport    │
       │                              │ status: resolved            │
       │                              │ reviewedBy: moderatorId     │
       │                              └──────────────┬──────────────┘
       │                                             │
       │                              ┌──────────────▼──────────────┐
       │                              │ Actualizar Comment          │
       │                              │ status: deleted             │
       │                              └──────────────┬──────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Emit Events      │
       │                                    │ - report_resolved│
       │                                    │ - comment.deleted│
       │                                    └──────────────────┘
       │                                             │
```

### Modelo de Datos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        MODELO DE DATOS COMMENTS                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────┐          ┌────────────────────────┐
│         Video          │          │         User           │
├────────────────────────┤          ├────────────────────────┤
│ id: string (PK)        │          │ id: string (PK)        │
│ title: string          │          │ username: string       │
│ ...                    │          │ avatarUrl: string      │
└───────────┬────────────┘          └────────────┬───────────┘
            │                                    │
            │ 1                                  │ 1
            │                                    │
            │ N                                  │ N
            ▼                                    ▼
┌────────────────────────────────────────────────────────────┐
│                         Comment                             │
├────────────────────────────────────────────────────────────┤
│ id: string (PK)                                            │
│ videoId: string (FK) ──────────────────► Video             │
│ userId: string (FK) ───────────────────► User              │
│ parentId: string? (FK, self-ref) ──┐                       │
│ content: string                     │                       │
│ status: CommentStatus              │                       │
│ isEdited: boolean                  │                       │
│ editedAt: Date?                    │                       │
│ likesCount: int                    │                       │
│ dislikesCount: int                 │                       │
│ repliesCount: int                  │     ┌─────────────────┤
│ isPinned: boolean                  │     │ Self-relation   │
│ isHighlighted: boolean             └────►│ for replies     │
│ createdAt: Date                          │                 │
│ updatedAt: Date                          │                 │
│ deletedAt: Date?                         │                 │
└────────────────────────────────────────────────────────────┘
            │
            │ 1
            │
            │ N
            ▼
┌────────────────────────────────────────────────────────────┐
│                      CommentReport                          │
├────────────────────────────────────────────────────────────┤
│ id: string (PK)                                            │
│ commentId: string (FK) ────────────────► Comment           │
│ reportedBy: string (FK) ───────────────► User (reporter)   │
│ reason: ReportReason                                       │
│ description: string?                                       │
│ status: ReportStatus                                       │
│ reviewedBy: string? (FK) ──────────────► User (reviewer)   │
│ reviewedAt: Date?                                          │
│ resolutionNotes: string?                                   │
│ createdAt: Date                                            │
│ updatedAt: Date                                            │
└────────────────────────────────────────────────────────────┘

```

### Matriz de Estados

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      TRANSICIONES DE ESTADO                                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐     aprobar      ┌─────────────┐
│   PENDING   │ ────────────────►│  PUBLISHED  │
│  (nuevo o   │                  │  (visible)  │
│   spam?)    │                  └──────┬──────┘
└──────┬──────┘                         │
       │                                │ reportar/
       │ marcar                         │ moderar
       ▼                                ▼
┌─────────────┐                  ┌─────────────┐
│   FLAGGED   │ ◄───────────────│   HIDDEN    │
│ (revisar)   │     ocultar     │  (oculto)   │
└──────┬──────┘                  └──────┬──────┘
       │                                │
       │ eliminar                       │ eliminar
       ▼                                ▼
       └────────────────┬───────────────┘
                        ▼
                 ┌─────────────┐
                 │   DELETED   │
                 │ (soft del.) │
                 └─────────────┘

Acciones de moderación:
- approve  → PUBLISHED
- hide     → HIDDEN
- flag     → FLAGGED
- delete   → DELETED
```

---

## Configuración de Detección de Spam

```typescript
const DEFAULT_SPAM_CONFIG: ISpamDetectionConfig = {
  enabled: true,
  autoHideThreshold: 0.9,      // Ocultar si confianza > 90%
  autoFlagThreshold: 0.7,      // Marcar si confianza > 70%
  maxLinksAllowed: 2,          // Máximo 2 enlaces
  minAccountAge: 1,            // Cuenta debe tener 1 día mínimo
  maxRepeatedChars: 5,         // Máximo 5 caracteres repetidos
  bannedPatterns: [
    'buy now',
    'click here',
    'free money',
    // ... más patrones
  ],
};
```

---

## Notas Técnicas

### Índices de Base de Datos

El modelo `Comment` tiene índices optimizados para:
- `videoId` - Consultas por video
- `userId` - Consultas por usuario
- `parentId` - Cargar respuestas
- `status` - Filtrar por estado
- `createdAt DESC` - Ordenamiento por fecha
- `isPinned` - Comentarios fijados

### Limitaciones

- Máximo 10,000 caracteres por comentario
- Profundidad de respuestas configurable (default: 2 niveles)
- Paginación: 20 items por defecto, máximo 100
- Moderación masiva: máximo 100 comentarios por operación

### Soft Delete

Los comentarios eliminados no se borran físicamente:
- `status` cambia a `DELETED`
- `deletedAt` se establece
- `content` puede preservarse o reemplazarse con placeholder
- Permite auditoría y recuperación
