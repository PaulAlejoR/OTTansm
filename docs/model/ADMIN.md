# Documentación de Administración - Panel de Control y Gestión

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

## 🔐 Autenticación y Autorización

Todas las rutas de administración requieren:
- **Bearer Token**: JWT válido en el header `Authorization`
- **Rol mínimo**: `admin`, `superadmin` o `moderator` según la ruta

### Headers Requeridos

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## 📊 Dashboard y Estadísticas

### GET `/admin/dashboard`
**Obtener estadísticas del dashboard de administración**

**Roles permitidos**: `admin`, `superadmin`

**Respuesta exitosa (200)**:
```json
{
  "users": {
    "total": 15420,
    "active": 12500,
    "newToday": 45,
    "newThisWeek": 312
  },
  "videos": {
    "total": 8500,
    "published": 7200,
    "processing": 150,
    "pendingReview": 85
  },
  "channels": {
    "total": 1250,
    "active": 980,
    "verified": 450
  },
  "revenue": {
    "today": 1250.50,
    "thisWeek": 8500.00,
    "thisMonth": 35000.00
  }
}
```

---

### GET `/admin/stats`
**Obtener estadísticas detalladas del sistema**

**Roles permitidos**: `admin`, `superadmin`

**Query Parameters**:
| Parámetro | Tipo | Descripción | Valores |
|-----------|------|-------------|---------|
| `period` | string | Período de tiempo | `day`, `week`, `month`, `year`, `all` |

**Ejemplo de solicitud**:
```http
GET /admin/stats?period=month
```

**Respuesta exitosa (200)**:
```json
{
  "period": "month",
  "users": {
    "total": 15420,
    "newUsers": 1250,
    "activeUsers": 8500,
    "byStatus": {
      "active": 12500,
      "inactive": 1500,
      "suspended": 320,
      "banned": 100
    }
  },
  "content": {
    "videos": 8500,
    "channels": 1250,
    "comments": 125000,
    "playlists": 3500
  },
  "engagement": {
    "totalViews": 2500000,
    "totalLikes": 450000,
    "totalComments": 125000,
    "avgWatchTime": 845
  }
}
```

---

## 👥 Gestión de Administradores

### POST `/admin/admins`
**Crear un nuevo usuario administrador**

**Roles permitidos**: `superadmin`

**Body**:
```json
{
  "email": "admin@example.com",
  "username": "admin_user",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "role": "admin",
  "roleIds": ["uuid-1", "uuid-2"],
  "permissionIds": ["uuid-3", "uuid-4"]
}
```

**Validaciones**:
| Campo | Reglas |
|-------|--------|
| `email` | Requerido, email válido, único |
| `username` | Requerido, 3-50 caracteres, solo alfanuméricos, guiones y guiones bajos |
| `password` | Requerido, mín. 8 caracteres, debe contener mayúscula, minúscula, número y carácter especial |
| `role` | Requerido, valores: `admin`, `superadmin`, `moderator` |

**Respuesta exitosa (201)**:
```json
{
  "id": "uuid",
  "email": "admin@example.com",
  "username": "admin_user",
  "firstName": "John",
  "lastName": "Doe",
  "role": "admin",
  "status": "active",
  "isActive": true,
  "createdAt": "2026-01-15T10:30:00Z"
}
```

---

### POST `/admin/admins/promote`
**Promover un usuario existente a administrador**

**Roles permitidos**: `superadmin`

**Body**:
```json
{
  "userId": "uuid",
  "role": "admin",
  "reason": "Promovido por excelente trabajo de moderación"
}
```

**Respuesta exitosa (200)**:
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "promoted_user",
  "role": "admin",
  "previousRole": "moderator",
  "promotedAt": "2026-01-15T10:30:00Z",
  "promotedBy": "superadmin_id"
}
```

---

### DELETE `/admin/admins/:userId/demote`
**Degradar un administrador a usuario regular**

**Roles permitidos**: `superadmin`

**Parámetros URL**:
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `userId` | UUID | ID del administrador a degradar |

**Query Parameters**:
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `reason` | string | Razón de la degradación |

---

### GET `/admin/admins`
**Listar todos los administradores**

**Roles permitidos**: `admin`, `superadmin`

**Query Parameters**:
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `limit` | number | 10 | Items por página (máx. 100) |
| `search` | string | - | Búsqueda por nombre/email |
| `role` | string | - | Filtrar por rol |
| `status` | string | - | Filtrar por estado |
| `sortBy` | string | createdAt | Campo para ordenar |
| `sortOrder` | string | desc | Orden: `asc` o `desc` |

**Respuesta exitosa (200)**:
```json
{
  "data": [
    {
      "id": "uuid",
      "email": "admin@example.com",
      "username": "admin_user",
      "role": "admin",
      "status": "active",
      "lastLoginAt": "2026-01-15T08:00:00Z",
      "createdAt": "2025-06-01T00:00:00Z"
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

---

## 👤 Gestión de Usuarios

### GET `/admin/users`
**Listar todos los usuarios**

**Roles permitidos**: `admin`, `superadmin`, `moderator`

**Query Parameters**: Mismos que `/admin/admins`

---

### GET `/admin/users/:userId`
**Obtener detalles de un usuario**

**Roles permitidos**: `admin`, `superadmin`, `moderator`

**Respuesta exitosa (200)**:
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "john_doe",
  "firstName": "John",
  "lastName": "Doe",
  "displayName": "John Doe",
  "avatarUrl": "https://storage.example.com/avatars/uuid.jpg",
  "role": "creator",
  "status": "active",
  "isActive": true,
  "emailVerified": true,
  "phoneNumber": "+1234567890",
  "phoneVerified": false,
  "createdAt": "2025-01-01T00:00:00Z",
  "lastLoginAt": "2026-01-15T08:00:00Z",
  "stats": {
    "videosCount": 45,
    "channelsCount": 2,
    "subscribersCount": 1250,
    "totalViews": 50000
  }
}
```

---

### PATCH `/admin/users/:userId/status`
**Actualizar estado de un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Body**:
```json
{
  "status": "suspended",
  "isBlocked": false,
  "reason": "Violación de términos de servicio"
}
```

**Estados disponibles**:
| Estado | Descripción |
|--------|-------------|
| `active` | Cuenta activa y operativa |
| `inactive` | Cuenta inactiva (no puede iniciar sesión) |
| `suspended` | Suspendido temporalmente |
| `banned` | Baneado permanentemente |
| `deleted` | Cuenta eliminada (soft delete) |

---

### POST `/admin/users/:userId/ban`
**Banear un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Body**:
```json
{
  "reason": "Violación de las normas de la comunidad",
  "durationDays": 30
}
```

> **Nota**: Si `durationDays` es `null` o no se proporciona, el ban es permanente.

---

### POST `/admin/users/:userId/unban`
**Desbanear un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Body**:
```json
{
  "reason": "Apelación aceptada"
}
```

---

### POST `/admin/users/:userId/suspend`
**Suspender temporalmente un usuario**

**Roles permitidos**: `admin`, `superadmin`, `moderator`

**Body**:
```json
{
  "reason": "Suspensión temporal para revisión",
  "durationHours": 24
}
```

---

### DELETE `/admin/users/:userId`
**Eliminar un usuario**

**Roles permitidos**: `superadmin`

**Query Parameters**:
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `hard` | boolean | Si es `true`, elimina permanentemente |

---

### GET `/admin/users/:userId/permissions`
**Obtener permisos de un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Respuesta exitosa (200)**:
```json
{
  "userId": "uuid",
  "role": "creator",
  "roles": [
    {
      "id": "uuid",
      "name": "content_manager",
      "displayName": "Content Manager"
    }
  ],
  "permissions": [
    {
      "id": "uuid",
      "name": "video.create",
      "displayName": "Crear Videos",
      "category": "content"
    }
  ],
  "effectivePermissions": [
    "video.create",
    "video.update",
    "video.delete",
    "channel.manage"
  ]
}
```

---

## 🎭 Gestión de Roles

### POST `/admin/roles`
**Crear un nuevo rol**

**Roles permitidos**: `superadmin`

**Body**:
```json
{
  "name": "content_manager",
  "displayName": "Content Manager",
  "description": "Puede gestionar todo el contenido de la plataforma",
  "priority": 50,
  "permissionIds": ["uuid-1", "uuid-2", "uuid-3"]
}
```

**Validaciones**:
| Campo | Reglas |
|-------|--------|
| `name` | Requerido, solo minúsculas y guiones bajos, máx. 50 caracteres |
| `displayName` | Requerido, máx. 100 caracteres |

---

### GET `/admin/roles`
**Listar todos los roles**

**Roles permitidos**: `admin`, `superadmin`

**Respuesta exitosa (200)**:
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "content_manager",
      "displayName": "Content Manager",
      "description": "Puede gestionar todo el contenido",
      "priority": 50,
      "usersCount": 15,
      "permissionsCount": 12,
      "createdAt": "2025-06-01T00:00:00Z"
    }
  ]
}
```

---

### GET `/admin/roles/:roleId`
**Obtener detalles de un rol**

**Roles permitidos**: `admin`, `superadmin`

---

### PUT `/admin/roles/:roleId`
**Actualizar un rol**

**Roles permitidos**: `superadmin`

**Body**:
```json
{
  "name": "content_manager",
  "displayName": "Content Manager Updated",
  "description": "Descripción actualizada",
  "priority": 60,
  "permissionIds": ["uuid-1", "uuid-2"]
}
```

---

### DELETE `/admin/roles/:roleId`
**Eliminar un rol**

**Roles permitidos**: `superadmin`

> **Advertencia**: No se pueden eliminar roles que estén asignados a usuarios.

---

### POST `/admin/roles/assign`
**Asignar rol a un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Body**:
```json
{
  "userId": "uuid",
  "roleId": "uuid",
  "expiresAt": "2026-12-31T23:59:59Z"
}
```

---

### DELETE `/admin/roles/:roleId/users/:userId`
**Revocar rol de un usuario**

**Roles permitidos**: `admin`, `superadmin`

---

## 🔐 Gestión de Permisos

### POST `/admin/permissions`
**Crear un nuevo permiso**

**Roles permitidos**: `superadmin`

**Body**:
```json
{
  "name": "video.delete",
  "displayName": "Eliminar Videos",
  "description": "Permite eliminar videos de la plataforma",
  "category": "content",
  "resource": "video",
  "action": "delete"
}
```

**Acciones disponibles**:
| Acción | Descripción |
|--------|-------------|
| `create` | Crear nuevos recursos |
| `read` | Leer/ver recursos |
| `update` | Actualizar recursos existentes |
| `delete` | Eliminar recursos |
| `manage` | Gestionar recursos (CRUD completo) |
| `*` | Todos los permisos |

---

### GET `/admin/permissions`
**Listar todos los permisos**

**Roles permitidos**: `admin`, `superadmin`

---

### GET `/admin/permissions/grouped`
**Obtener permisos agrupados por categoría**

**Roles permitidos**: `admin`, `superadmin`

**Respuesta exitosa (200)**:
```json
{
  "content": [
    {
      "id": "uuid",
      "name": "video.create",
      "displayName": "Crear Videos",
      "action": "create"
    },
    {
      "id": "uuid",
      "name": "video.delete",
      "displayName": "Eliminar Videos",
      "action": "delete"
    }
  ],
  "users": [
    {
      "id": "uuid",
      "name": "user.ban",
      "displayName": "Banear Usuarios",
      "action": "manage"
    }
  ],
  "system": [
    {
      "id": "uuid",
      "name": "settings.manage",
      "displayName": "Gestionar Configuración",
      "action": "manage"
    }
  ]
}
```

---

### POST `/admin/permissions/assign`
**Asignar permiso a un usuario**

**Roles permitidos**: `admin`, `superadmin`

**Body**:
```json
{
  "userId": "uuid",
  "permissionId": "uuid",
  "expiresAt": "2026-12-31T23:59:59Z"
}
```

---

### DELETE `/admin/permissions/:permissionId/users/:userId`
**Revocar permiso de un usuario**

**Roles permitidos**: `admin`, `superadmin`

---

## 📝 Logs de Auditoría

### GET `/admin/audit-logs`
**Obtener logs de auditoría**

**Roles permitidos**: `admin`, `superadmin`

**Query Parameters**:
| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `limit` | number | 20 | Items por página (máx. 100) |
| `userId` | UUID | - | Filtrar por usuario |
| `action` | string | - | Filtrar por acción |
| `resourceType` | string | - | Filtrar por tipo de recurso |
| `severity` | string | - | Filtrar por severidad |
| `startDate` | Date | - | Fecha de inicio |
| `endDate` | Date | - | Fecha de fin |

**Respuesta exitosa (200)**:
```json
{
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "action": "user.ban",
      "resourceType": "user",
      "resourceId": "uuid",
      "severity": "warning",
      "description": "Usuario baneado por violación de normas",
      "metadata": {
        "reason": "Spam repetido",
        "durationDays": 30
      },
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "changesBefore": { "status": "active" },
      "changesAfter": { "status": "banned" },
      "status": "success",
      "createdAt": "2026-01-15T10:30:00Z",
      "user": {
        "id": "uuid",
        "username": "admin_user",
        "email": "admin@example.com"
      }
    }
  ],
  "meta": {
    "total": 1500,
    "page": 1,
    "limit": 20,
    "totalPages": 75
  }
}
```

---

## 📊 Modelo de Datos - AuditLog

### Esquema Prisma

```prisma
model AuditLog {
  // Primary key
  id String @id @default(uuid()) @db.Uuid

  // Foreign key (nullable for system actions)
  userId String? @map("user_id") @db.Uuid

  // Action information
  action       String  @db.VarChar(100)
  resourceType String  @map("resource_type") @db.VarChar(50)
  resourceId   String? @map("resource_id") @db.Uuid

  // Severity level
  severity AuditSeverity @default(info)

  // Details
  description String? @db.Text
  metadata    Json    @default("{}") @db.JsonB

  // Context
  ipAddress String? @map("ip_address") @db.Inet
  userAgent String? @map("user_agent") @db.Text

  // Changes (before/after for auditing)
  changesBefore Json? @map("changes_before") @db.JsonB
  changesAfter  Json? @map("changes_after") @db.JsonB

  // Status
  status       AuditStatus @default(success)
  errorMessage String?     @map("error_message") @db.Text

  // Audit timestamps
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz(6)

  // Relations
  user User? @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@map("audit_logs")
}
```

### Enumeraciones

#### AuditSeverity
```typescript
enum AuditSeverity {
  debug     // Información de depuración
  info      // Información general
  warning   // Advertencias
  error     // Errores
  critical  // Errores críticos
}
```

#### AuditStatus
```typescript
enum AuditStatus {
  success   // Acción completada exitosamente
  failure   // Acción falló
  pending   // Acción en progreso
}
```

---

## 🔄 Eventos del Sistema

El módulo de administración emite los siguientes eventos:

| Evento | Descripción | Datos |
|--------|-------------|-------|
| `admin.created` | Nuevo admin creado | `{ adminId, email, role, createdBy }` |
| `admin.role.changed` | Rol de admin cambiado | `{ userId, oldRole, newRole, changedBy }` |
| `user.banned` | Usuario baneado | `{ userId, reason, duration, bannedBy }` |
| `user.unbanned` | Usuario desbaneado | `{ userId, reason, unbannedBy }` |
| `user.suspended` | Usuario suspendido | `{ userId, reason, duration, suspendedBy }` |
| `role.created` | Nuevo rol creado | `{ roleId, name, createdBy }` |
| `role.assigned` | Rol asignado | `{ userId, roleId, assignedBy }` |
| `permission.assigned` | Permiso asignado | `{ userId, permissionId, assignedBy }` |

---

## ⚠️ Códigos de Error

| Código | HTTP Status | Descripción |
|--------|-------------|-------------|
| `ADMIN_NOT_FOUND` | 404 | Administrador no encontrado |
| `USER_NOT_FOUND` | 404 | Usuario no encontrado |
| `ROLE_NOT_FOUND` | 404 | Rol no encontrado |
| `PERMISSION_NOT_FOUND` | 404 | Permiso no encontrado |
| `EMAIL_ALREADY_EXISTS` | 409 | Email ya registrado |
| `USERNAME_ALREADY_EXISTS` | 409 | Nombre de usuario ya existe |
| `ROLE_ALREADY_ASSIGNED` | 409 | Rol ya asignado al usuario |
| `CANNOT_DEMOTE_SELF` | 403 | No puedes degradarte a ti mismo |
| `CANNOT_BAN_ADMIN` | 403 | No puedes banear a un administrador |
| `INSUFFICIENT_PERMISSIONS` | 403 | Permisos insuficientes |
| `ROLE_IN_USE` | 409 | El rol está asignado a usuarios |

---

## 📋 Resumen de Endpoints

| Método | Endpoint | Roles | Descripción |
|--------|----------|-------|-------------|
| GET | `/admin/dashboard` | admin, superadmin | Dashboard stats |
| GET | `/admin/stats` | admin, superadmin | System statistics |
| POST | `/admin/admins` | superadmin | Create admin |
| POST | `/admin/admins/promote` | superadmin | Promote to admin |
| DELETE | `/admin/admins/:userId/demote` | superadmin | Demote admin |
| GET | `/admin/admins` | admin, superadmin | List admins |
| GET | `/admin/users` | admin, superadmin, moderator | List users |
| GET | `/admin/users/:userId` | admin, superadmin, moderator | Get user |
| PATCH | `/admin/users/:userId/status` | admin, superadmin | Update status |
| POST | `/admin/users/:userId/ban` | admin, superadmin | Ban user |
| POST | `/admin/users/:userId/unban` | admin, superadmin | Unban user |
| POST | `/admin/users/:userId/suspend` | admin, superadmin, moderator | Suspend user |
| DELETE | `/admin/users/:userId` | superadmin | Delete user |
| GET | `/admin/users/:userId/permissions` | admin, superadmin | Get permissions |
| POST | `/admin/roles` | superadmin | Create role |
| GET | `/admin/roles` | admin, superadmin | List roles |
| GET | `/admin/roles/:roleId` | admin, superadmin | Get role |
| PUT | `/admin/roles/:roleId` | superadmin | Update role |
| DELETE | `/admin/roles/:roleId` | superadmin | Delete role |
| POST | `/admin/roles/assign` | admin, superadmin | Assign role |
| DELETE | `/admin/roles/:roleId/users/:userId` | admin, superadmin | Revoke role |
| POST | `/admin/permissions` | superadmin | Create permission |
| GET | `/admin/permissions` | admin, superadmin | List permissions |
| GET | `/admin/permissions/grouped` | admin, superadmin | Grouped permissions |
| POST | `/admin/permissions/assign` | admin, superadmin | Assign permission |
| DELETE | `/admin/permissions/:permissionId/users/:userId` | admin, superadmin | Revoke permission |
| GET | `/admin/audit-logs` | admin, superadmin | Get audit logs |
