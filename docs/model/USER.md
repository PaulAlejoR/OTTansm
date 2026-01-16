# Documentación de Usuarios - Sistema de Gestión y Permisos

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

## 🔐 Sistema de Roles y Permisos

### Roles de Usuario

El sistema implementa un modelo de roles jerárquico con los siguientes niveles:

#### Enumeración de Roles (`UserRole`)

```typescript
enum UserRole {
  user        // Usuario regular
  creator     // Creador de contenido
  moderator   // Moderador
  admin       // Administrador
  superadmin  // Super Administrador
}
```

#### Descripción de Roles

| Role | Nivel | Descripción | Capacidades |
|------|-------|-------------|-------------|
| **user** | 1 | Usuario regular | Consume contenido, comenta, sigue canales |
| **creator** | 2 | Creador de contenido | Todo lo de `user` + crear/gestionar videos y canales |
| **moderator** | 3 | Moderador | Todo lo de `creator` + moderar contenido y comentarios |
| **admin** | 4 | Administrador | Todo lo de `moderator` + gestionar usuarios, roles y permisos |
| **superadmin** | 5 | Super Administrador | Control total del sistema, incluye crear/eliminar admins y roles del sistema |

---

### Estados de Usuario

#### Enumeración de Estados (`UserStatus`)

```typescript
enum UserStatus {
  active      // Cuenta activa y operativa
  inactive    // Cuenta inactiva (no puede iniciar sesión)
  suspended   // Suspendido temporalmente
  banned      // Baneado permanentemente
  deleted     // Cuenta eliminada (soft delete)
}
```

#### Transiciones de Estados

```mermaid
graph LR
    A[active] --> B[inactive]
    A --> C[suspended]
    A --> D[banned]
    A --> E[deleted]
    C --> A
    B --> A
```

---

### Permisos Granulares

El sistema utiliza un modelo de permisos basado en acciones sobre recursos.

#### Enumeración de Acciones (`PermissionAction`)

```typescript
enum PermissionAction {
  create   // Crear nuevos recursos
  read     // Leer/ver recursos
  update   // Actualizar recursos existentes
  delete   // Eliminar recursos
  manage   // Gestionar recursos (CRUD completo)
  all      // Todos los permisos (*)
}
```

#### Estructura de Permisos

```typescript
interface Permission {
  id: string;
  name: string;               // Nombre único: "videos:create"
  displayName: string;        // Nombre legible: "Crear Videos"
  description?: string;       // Descripción del permiso
  category: string;           // Categoría: "videos", "users", "comments"
  resource: string;           // Recurso: "videos", "channels", "playlists"
  action: PermissionAction;   // Acción permitida
  isSystem: boolean;          // Si es un permiso del sistema (no eliminable)
}
```

#### Ejemplos de Permisos

| Nombre | Categoría | Recurso | Acción | Descripción |
|--------|-----------|---------|--------|-------------|
| `videos:create` | videos | videos | create | Crear videos |
| `videos:update:own` | videos | videos | update | Actualizar videos propios |
| `videos:delete:any` | videos | videos | delete | Eliminar cualquier video |
| `users:manage` | users | users | manage | Gestión completa de usuarios |
| `comments:moderate` | comments | comments | manage | Moderar comentarios |

---

## 👤 Modelo de Usuario

### Estructura del Modelo

```typescript
interface User {
  // Identificación
  id: string;                    // UUID
  email: string;                 // Email único
  username: string;              // Username único (3-50 caracteres)
  passwordHash: string;          // Hash de contraseña (bcrypt)
  
  // Información Personal
  firstName?: string;            // Nombre (max 100 caracteres)
  lastName?: string;             // Apellido (max 100 caracteres)
  name?: string;                 // Nombre completo (max 200 caracteres)
  displayName?: string;          // Nombre para mostrar (max 100 caracteres)
  bio?: string;                  // Biografía/descripción
  avatarUrl?: string;            // URL del avatar
  coverImageUrl?: string;        // URL de imagen de portada
  
  // Contacto
  phoneNumber?: string;          // Teléfono (max 20 caracteres)
  phoneVerified: boolean;        // Si el teléfono está verificado
  
  // Demografía
  dateOfBirth?: Date;            // Fecha de nacimiento
  gender?: Gender;               // Género (male, female, other, prefer_not_to_say)
  
  // Localización
  country?: string;              // Código país ISO 3166-1 alpha-2
  language?: string;             // Código idioma ISO 639-1
  timezone?: string;             // Zona horaria (max 50 caracteres)
  
  // Estado de la Cuenta
  status: UserStatus;            // Estado actual (active, inactive, suspended, banned, deleted)
  role: UserRole;                // Rol principal (user, creator, moderator, admin, superadmin)
  isActive: boolean;             // Si la cuenta está activa
  
  // Bloqueo (Admin)
  isBlocked: boolean;            // Si está bloqueado por admin
  blockedAt?: Date;              // Fecha de bloqueo
  blockedReason?: string;        // Razón del bloqueo
  
  // Verificación de Email
  emailVerified: boolean;        // Si el email está verificado
  emailVerifiedAt?: Date;        // Fecha de verificación del email
  isEmailVerified: boolean;      // Flag adicional de verificación
  
  // Verificación General (Badge Verificado)
  isVerified: boolean;           // Si el usuario está verificado (badge azul)
  verifiedAt?: Date;             // Fecha de verificación
  
  // Premium/Suscripción
  isPremium: boolean;            // Si tiene suscripción premium
  premiumUntil?: Date;           // Fecha de expiración del premium
  subscriptionTier: SubscriptionTier; // Nivel de suscripción (free, basic, premium, pro)
  subscriptionUntil?: Date;      // Fecha de expiración de la suscripción
  
  // Autenticación de Dos Factores (2FA)
  twoFactorEnabled: boolean;     // Si tiene 2FA activado
  twoFactorSecret?: string;      // Secreto para TOTP
  
  // Seguridad y Actividad
  passwordChangedAt?: Date;      // Última vez que cambió la contraseña
  lastLoginAt?: Date;            // Último inicio de sesión
  lastLoginIp?: string;          // IP del último inicio de sesión
  lastActivity?: Date;           // Última actividad
  failedLoginAttempts: number;   // Intentos fallidos de inicio de sesión
  lockedUntil?: Date;            // Bloqueado hasta esta fecha (por intentos fallidos)
  
  // Proveedores OAuth
  googleId?: string;             // ID de Google OAuth
  facebookId?: string;           // ID de Facebook OAuth
  appleId?: string;              // ID de Apple OAuth
  
  // Datos Flexibles (JSONB)
  preferences: Json;             // Preferencias del usuario
  metadata: Json;                // Metadatos adicionales
  
  // Auditoría
  createdAt: Date;               // Fecha de creación
  updatedAt: Date;               // Fecha de última actualización
  deletedAt?: Date;              // Fecha de eliminación (soft delete)
}
```

### Tipos Adicionales

#### Gender (Género)
```typescript
enum Gender {
  male                  // Masculino
  female                // Femenino
  other                 // Otro
  prefer_not_to_say     // Prefiero no decir
}
```

#### SubscriptionTier (Nivel de Suscripción)
```typescript
enum SubscriptionTier {
  free      // Gratuito
  basic     // Básico
  premium   // Premium
  pro       // Profesional
}
```

---

## 🔗 Relaciones del Usuario

El modelo User tiene múltiples relaciones con otras entidades:

| Relación | Tipo | Descripción |
|----------|------|-------------|
| `rolesGranted` | UserRoleAssignment[] | Roles asignados al usuario |
| `permissionsGranted` | UserPermission[] | Permisos adicionales asignados |
| `sessions` | UserSession[] | Sesiones activas |
| `refreshTokens` | RefreshToken[] | Tokens de actualización |
| `channel` | Channel? | Canal del usuario (si es creator) |
| `videos` | Video[] | Videos subidos por el usuario |
| `comments` | Comment[] | Comentarios realizados |
| `playlists` | Playlist[] | Playlists creadas |
| `followers` | UserFollow[] | Usuarios que siguen a este usuario |
| `following` | UserFollow[] | Usuarios seguidos por este usuario |
| `watchHistory` | WatchHistory[] | Historial de visualización |
| `videoRatings` | VideoRating[] | Valoraciones de videos |
| `subscriptions` | UserSubscription[] | Suscripciones activas |
| `notifications` | Notification[] | Notificaciones |
| `payments` | Payment[] | Pagos realizados |
| `auditLogs` | AuditLog[] | Registros de auditoría |

---

## 📡 Endpoints de Usuario

### Base Path: `/api/users`

---

### 🔹 CRUD Básico

#### 1. Crear Usuario (Admin)
```http
POST /api/users
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "newuser",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "newuser",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user",
  "status": "active",
  "createdAt": "2026-01-13T00:00:00Z"
}
```

---

#### 2. Listar Usuarios
```http
GET /api/users?page=1&limit=20&status=active&role=user
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (number, default: 1) - Número de página
- `limit` (number, default: 20) - Resultados por página
- `sortBy` (string) - Campo para ordenar
- `sortOrder` (asc|desc) - Orden de clasificación
- `status` (UserStatus) - Filtrar por estado
- `role` (UserRole) - Filtrar por rol
- `isVerified` (boolean) - Filtrar por verificados
- `isPremium` (boolean) - Filtrar por premium
- `search` (string) - Búsqueda por username/email

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "username": "username",
      "displayName": "Display Name",
      "avatarUrl": "https://...",
      "role": "user",
      "status": "active",
      "isVerified": true,
      "isPremium": false,
      "createdAt": "2026-01-13T00:00:00Z"
    }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

#### 3. Obtener Perfil Actual
```http
GET /api/users/me
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "myusername",
  "firstName": "John",
  "lastName": "Doe",
  "displayName": "John Doe",
  "bio": "My bio",
  "avatarUrl": "https://...",
  "coverImageUrl": "https://...",
  "role": "user",
  "status": "active",
  "isVerified": true,
  "isPremium": false,
  "subscriptionTier": "free",
  "createdAt": "2026-01-13T00:00:00Z"
}
```

---

#### 4. Obtener Usuario por ID (Público)
```http
GET /api/users/:id
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "username": "username",
  "displayName": "Display Name",
  "bio": "User bio",
  "avatarUrl": "https://...",
  "isVerified": true,
  "createdAt": "2026-01-13T00:00:00Z"
}
```

---

#### 5. Obtener Usuario por Username (Público)
```http
GET /api/users/username/:username
```

**Response:** `200 OK` (igual que por ID)

---

#### 6. Actualizar Perfil Actual
```http
PUT /api/users/me
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "displayName": "JohnD",
  "bio": "Updated bio",
  "phoneNumber": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "country": "US",
  "language": "en",
  "timezone": "America/New_York"
}
```

**Response:** `200 OK`

---

#### 7. Actualizar Usuario por ID (Admin)
```http
PUT /api/users/:id
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

#### 8. Eliminar Cuenta Propia
```http
DELETE /api/users/me
Authorization: Bearer {token}
```

**Response:** `204 No Content`

---

#### 9. Eliminar Usuario por ID (Admin)
```http
DELETE /api/users/:id
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `204 No Content`

---

### 🔹 Perfil del Usuario

#### 10. Obtener Perfil Completo Actual
```http
GET /api/users/me/profile
Authorization: Bearer {token}
```

**Response:** `200 OK` (incluye información extendida)

---

#### 11. Actualizar Perfil Actual
```http
PUT /api/users/me/profile
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "displayName": "New Display Name",
  "bio": "Updated bio",
  "avatarUrl": "https://...",
  "coverImageUrl": "https://...",
  "socialLinks": {
    "twitter": "https://twitter.com/user",
    "instagram": "https://instagram.com/user"
  }
}
```

---

#### 12. Obtener Perfil Público (Público)
```http
GET /api/users/:id/profile
```

---

### 🔹 Preferencias del Usuario

#### 13. Obtener Preferencias
```http
GET /api/users/me/preferences
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "theme": "dark",
  "language": "es",
  "notifications": {
    "email": true,
    "push": true,
    "sms": false
  },
  "privacy": {
    "showEmail": false,
    "showActivity": true
  },
  "playback": {
    "autoplay": true,
    "quality": "auto"
  }
}
```

---

#### 14. Actualizar Preferencias
```http
PATCH /api/users/me/preferences
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "theme": "dark",
  "notifications": {
    "email": false
  }
}
```

---

### 🔹 Sistema de Seguimiento (Follow)

#### 15. Seguir a un Usuario
```http
POST /api/users/:id/follow
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "message": "Now following user",
  "followerId": "uuid",
  "followingId": "uuid",
  "createdAt": "2026-01-13T00:00:00Z"
}
```

---

#### 16. Dejar de Seguir a un Usuario
```http
DELETE /api/users/:id/follow
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "message": "Unfollowed user"
}
```

---

#### 17. Obtener Seguidores (Público)
```http
GET /api/users/:id/followers?page=1&limit=20
```

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid",
      "username": "follower1",
      "displayName": "Follower One",
      "avatarUrl": "https://...",
      "isVerified": false,
      "followedAt": "2026-01-13T00:00:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20
  }
}
```

---

#### 18. Obtener Usuarios Seguidos (Público)
```http
GET /api/users/:id/following?page=1&limit=20
```

**Response:** `200 OK` (estructura similar a seguidores)

---

#### 19. Verificar si Sigues a un Usuario
```http
GET /api/users/:id/is-following
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "isFollowing": true
}
```

---

### 🔹 Sistema de Bloqueo (Block)

#### 20. Bloquear a un Usuario
```http
POST /api/users/:id/block
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Spam or harassment"
}
```

**Response:** `200 OK`
```json
{
  "message": "User blocked",
  "blockerId": "uuid",
  "blockedId": "uuid",
  "reason": "Spam or harassment",
  "createdAt": "2026-01-13T00:00:00Z"
}
```

---

#### 21. Desbloquear a un Usuario
```http
DELETE /api/users/:id/block
Authorization: Bearer {token}
```

**Response:** `200 OK`

---

#### 22. Obtener Lista de Usuarios Bloqueados
```http
GET /api/users/me/blocked?page=1&limit=20
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid",
      "username": "blockeduser",
      "displayName": "Blocked User",
      "avatarUrl": "https://...",
      "reason": "Spam",
      "blockedAt": "2026-01-13T00:00:00Z"
    }
  ],
  "meta": {
    "total": 5,
    "page": 1,
    "limit": 20
  }
}
```

---

### 🔹 Estadísticas del Usuario

#### 23. Obtener Estadísticas Propias
```http
GET /api/users/me/stats
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "videos": {
    "total": 50,
    "published": 45,
    "drafts": 5,
    "totalViews": 100000,
    "totalLikes": 5000
  },
  "followers": 1500,
  "following": 200,
  "playlists": 10,
  "comments": 300,
  "watchHistory": 500,
  "subscriptionTier": "premium",
  "memberSince": "2024-01-01T00:00:00Z"
}
```

---

#### 24. Obtener Estadísticas de un Usuario (Público)
```http
GET /api/users/:id/stats
```

**Response:** `200 OK` (información pública limitada)

---

### 🔹 Gestión Administrativa

#### 25. Cambiar Estado del Usuario (Admin)
```http
PATCH /api/users/:id/status
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "suspended"
}
```

**Response:** `200 OK`

---

#### 26. Bloquear Usuario (Admin)
```http
POST /api/users/:id/admin-block
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Violation of terms of service"
}
```

**Response:** `200 OK`

---

#### 27. Desbloquear Usuario (Admin)
```http
POST /api/users/:id/admin-unblock
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`

---

#### 28. Verificar Usuario (Badge Azul)
```http
POST /api/users/:id/verify
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "username": "verifieduser",
  "isVerified": true,
  "verifiedAt": "2026-01-13T00:00:00Z"
}
```

---

## 👥 Endpoints de Administración

### Base Path: `/api/admin`

---

### 🔹 Dashboard y Estadísticas

#### 1. Dashboard del Administrador
```http
GET /api/admin/dashboard
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`
```json
{
  "users": {
    "total": 10000,
    "active": 8500,
    "new24h": 150,
    "new7d": 800
  },
  "videos": {
    "total": 50000,
    "published": 45000,
    "processing": 500,
    "new24h": 500
  },
  "revenue": {
    "today": 5000,
    "week": 35000,
    "month": 150000
  },
  "subscriptions": {
    "active": 2000,
    "premium": 800,
    "pro": 200
  }
}
```

---

#### 2. Estadísticas del Sistema
```http
GET /api/admin/stats?period=7d&metric=users
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

### 🔹 Gestión de Administradores

#### 3. Crear Administrador
```http
POST /api/admin/admins
Authorization: Bearer {token}
Roles: superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "admin@example.com",
  "username": "newadmin",
  "password": "SecurePass123!",
  "role": "admin",
  "firstName": "Admin",
  "lastName": "User"
}
```

**Response:** `201 Created`

---

#### 4. Promover Usuario a Admin
```http
POST /api/admin/admins/promote
Authorization: Bearer {token}
Roles: superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "userId": "uuid",
  "role": "admin",
  "reason": "Promotion to admin role"
}
```

---

#### 5. Degradar Administrador
```http
DELETE /api/admin/admins/:userId/demote
Authorization: Bearer {token}
Roles: superadmin
```

---

#### 6. Listar Administradores
```http
GET /api/admin/admins?page=1&limit=20
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

### 🔹 Gestión de Usuarios (Admin)

#### 7. Listar Todos los Usuarios
```http
GET /api/admin/users?page=1&limit=50&status=active
Authorization: Bearer {token}
Roles: admin, superadmin, moderator
```

---

#### 8. Obtener Detalles de Usuario
```http
GET /api/admin/users/:userId
Authorization: Bearer {token}
Roles: admin, superadmin, moderator
```

**Response:** `200 OK` (información completa incluyendo campos sensibles)

---

#### 9. Actualizar Estado del Usuario
```http
PATCH /api/admin/users/:userId/status
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "suspended",
  "reason": "Violation of community guidelines"
}
```

---

#### 10. Banear Usuario
```http
POST /api/admin/users/:userId/ban
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Multiple violations",
  "duration": "permanent",
  "notifyUser": true
}
```

---

#### 11. Desbanear Usuario
```http
POST /api/admin/users/:userId/unban
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Ban lifted after appeal"
}
```

---

#### 12. Suspender Usuario Temporalmente
```http
POST /api/admin/users/:userId/suspend
Authorization: Bearer {token}
Roles: admin, superadmin, moderator
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Spam",
  "duration": "7d",
  "notifyUser": true
}
```

---

#### 13. Eliminar Usuario
```http
DELETE /api/admin/users/:userId?hard=false
Authorization: Bearer {token}
Roles: superadmin
```

**Query Parameters:**
- `hard` (boolean) - Si es `true`, eliminación permanente; si es `false`, soft delete

---

#### 14. Obtener Permisos de Usuario
```http
GET /api/admin/users/:userId/permissions
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`
```json
{
  "roles": [
    {
      "id": "uuid",
      "name": "moderator",
      "displayName": "Moderator",
      "assignedAt": "2026-01-13T00:00:00Z",
      "expiresAt": null
    }
  ],
  "permissions": [
    {
      "id": "uuid",
      "name": "videos:delete:any",
      "displayName": "Delete Any Video",
      "category": "videos",
      "resource": "videos",
      "action": "delete",
      "assignedAt": "2026-01-13T00:00:00Z",
      "expiresAt": null
    }
  ]
}
```

---

### 🔹 Gestión de Roles

#### 15. Crear Rol
```http
POST /api/admin/roles
Authorization: Bearer {token}
Roles: superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "content_reviewer",
  "displayName": "Content Reviewer",
  "description": "Reviews and approves content",
  "priority": 50
}
```

**Response:** `201 Created`

---

#### 16. Listar Todos los Roles
```http
GET /api/admin/roles
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "admin",
      "displayName": "Administrator",
      "description": "Full system administrator",
      "isSystem": true,
      "priority": 100,
      "createdAt": "2026-01-01T00:00:00Z"
    }
  ]
}
```

---

#### 17. Obtener Rol por ID
```http
GET /api/admin/roles/:roleId
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

#### 18. Actualizar Rol
```http
PUT /api/admin/roles/:roleId
Authorization: Bearer {token}
Roles: superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "displayName": "Updated Display Name",
  "description": "Updated description",
  "priority": 60
}
```

---

#### 19. Eliminar Rol
```http
DELETE /api/admin/roles/:roleId
Authorization: Bearer {token}
Roles: superadmin
```

**Response:** `200 OK`

*Nota: No se pueden eliminar roles del sistema (`isSystem: true`).*

---

#### 20. Asignar Rol a Usuario
```http
POST /api/admin/roles/assign
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "userId": "uuid",
  "roleId": "uuid",
  "expiresAt": "2027-01-13T00:00:00Z"
}
```

**Response:** `200 OK`

---

#### 21. Revocar Rol de Usuario
```http
DELETE /api/admin/roles/:roleId/users/:userId
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

### 🔹 Gestión de Permisos

#### 22. Crear Permiso
```http
POST /api/admin/permissions
Authorization: Bearer {token}
Roles: superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "videos:feature",
  "displayName": "Feature Videos",
  "description": "Ability to feature videos on homepage",
  "category": "videos",
  "resource": "videos",
  "action": "manage"
}
```

**Response:** `201 Created`

---

#### 23. Listar Todos los Permisos
```http
GET /api/admin/permissions
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

#### 24. Listar Permisos por Categoría
```http
GET /api/admin/permissions/grouped
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Response:** `200 OK`
```json
{
  "videos": [
    {
      "id": "uuid",
      "name": "videos:create",
      "displayName": "Create Videos",
      "action": "create"
    }
  ],
  "users": [
    {
      "id": "uuid",
      "name": "users:manage",
      "displayName": "Manage Users",
      "action": "manage"
    }
  ]
}
```

---

#### 25. Asignar Permiso a Usuario
```http
POST /api/admin/permissions/assign
Authorization: Bearer {token}
Roles: admin, superadmin
Content-Type: application/json
```

**Request Body:**
```json
{
  "userId": "uuid",
  "permissionId": "uuid",
  "expiresAt": null
}
```

---

#### 26. Revocar Permiso de Usuario
```http
DELETE /api/admin/permissions/:permissionId/users/:userId
Authorization: Bearer {token}
Roles: admin, superadmin
```

---

### 🔹 Auditoría

#### 27. Obtener Logs de Auditoría
```http
GET /api/admin/audit-logs?page=1&limit=50&action=user:login&userId=uuid
Authorization: Bearer {token}
Roles: admin, superadmin
```

**Query Parameters:**
- `page` (number) - Número de página
- `limit` (number) - Resultados por página
- `action` (string) - Filtrar por acción
- `userId` (string) - Filtrar por usuario
- `startDate` (string) - Fecha inicial (ISO 8601)
- `endDate` (string) - Fecha final (ISO 8601)

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid",
      "action": "user:login",
      "userId": "uuid",
      "username": "johndoe",
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "metadata": {
        "success": true,
        "method": "password"
      },
      "createdAt": "2026-01-13T12:00:00Z"
    }
  ],
  "meta": {
    "total": 1000,
    "page": 1,
    "limit": 50
  }
}
```

---

## 🔒 Autenticación y Autorización

### Guards (Protección de Rutas)

El sistema utiliza guards de NestJS para proteger las rutas:

1. **JwtAuthGuard**: Verifica que el usuario esté autenticado
2. **RolesGuard**: Verifica que el usuario tenga el rol requerido
3. **PermissionsGuard**: Verifica que el usuario tenga el permiso específico

### Decoradores

```typescript
// Marcar endpoint como público (sin autenticación)
@Public()

// Requiere roles específicos
@Roles(UserRole.ADMIN, UserRole.SUPERADMIN)

// Requiere permisos específicos
@RequirePermissions('videos:delete:any')

// Obtener usuario actual
@CurrentUser() user: User
@CurrentUser('id') userId: string
```

### Ejemplo de Uso

```typescript
@Get('protected')
@Roles(UserRole.ADMIN)
@RequirePermissions('users:read')
async protectedEndpoint(@CurrentUser() user: User) {
  return { message: 'Protected data', user };
}
```

---

## 🔐 Seguridad

### Contraseñas

- **Hash**: bcrypt con salt rounds configurables
- **Requisitos**: 
  - Mínimo 8 caracteres
  - Al menos 1 mayúscula
  - Al menos 1 minúscula
  - Al menos 1 número
  - Caracteres especiales recomendados

### Bloqueo de Cuenta

- Después de 5 intentos fallidos de login, la cuenta se bloquea temporalmente
- Bloqueo de 15 minutos por defecto
- Se reinicia el contador tras login exitoso

### Autenticación de Dos Factores (2FA)

- Soporte para TOTP (Time-based One-Time Password)
- Compatible con Google Authenticator, Authy, etc.
- Códigos de respaldo disponibles

---

## 📊 Índices de Base de Datos

Para optimizar las consultas, se han creado los siguientes índices:

- `idx_users_email` - Email (único)
- `idx_users_username` - Username (único)
- `idx_users_status` - Estado del usuario
- `idx_users_is_active` - Usuario activo
- `idx_users_subscription_tier` - Nivel de suscripción
- `idx_users_country` - País
- `idx_users_created_at` - Fecha de creación
- `idx_users_deleted_at` - Fecha de eliminación (soft delete)
- `idx_users_google_id` - Google OAuth ID
- `idx_users_facebook_id` - Facebook OAuth ID
- `idx_users_apple_id` - Apple OAuth ID

---

## 🧪 Ejemplos de Integración

### Frontend - TypeScript/React

```typescript
// Servicio de Usuario
class UserService {
  private baseURL = 'http://localhost:4000/api';
  
  async getCurrentUser(): Promise<User> {
    const token = localStorage.getItem('token');
    const response = await fetch(`${this.baseURL}/users/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  }
  
  async updateProfile(data: UpdateUserDto): Promise<User> {
    const token = localStorage.getItem('token');
    const response = await fetch(`${this.baseURL}/users/me`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return response.json();
  }
  
  async followUser(userId: string): Promise<void> {
    const token = localStorage.getItem('token');
    await fetch(`${this.baseURL}/users/${userId}/follow`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
}
```

---

## 🚨 Códigos de Error Comunes

| Código | Descripción | Solución |
|--------|-------------|----------|
| 400 | Bad Request | Verificar formato de datos enviados |
| 401 | Unauthorized | Token inválido o expirado - re-autenticar |
| 403 | Forbidden | Usuario no tiene permisos suficientes |
| 404 | Not Found | Usuario no existe o fue eliminado |
| 409 | Conflict | Email o username ya existe |
| 422 | Unprocessable Entity | Validación de datos falló |
| 429 | Too Many Requests | Rate limit excedido |
| 500 | Internal Server Error | Error del servidor |

---

## 📝 Notas Adicionales

### Soft Delete

Todos los usuarios eliminados usan **soft delete** por defecto:
- El campo `deletedAt` se establece con la fecha actual
- El usuario no aparece en consultas normales
- Solo superadmin puede hacer hard delete
- Los datos pueden ser restaurados si es necesario

### Rate Limiting

- Endpoints de autenticación: 5 requests/minuto
- Endpoints de usuario: 100 requests/minuto
- Endpoints de admin: 200 requests/minuto

### Paginación

- Por defecto: 20 items por página
- Máximo: 100 items por página
- Formato de respuesta siempre incluye meta con información de paginación

---

## 📚 Recursos Relacionados

- [Documentación de Autenticación](AUTH.md)
- [Documentación de Videos](VIDEO.md)
- [Documentación de API](API.md)
- [Documentación de Base de Datos](DATABASE.md)

---

**Última actualización:** 2026-01-13
**Versión:** 1.0.0
