# Documentación de Autenticación - Frontend Integration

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

## � Modelos e Interfaces TypeScript

### DTOs (Data Transfer Objects)

#### RegisterDto

```typescript
interface RegisterDto {
  email: string; // Email válido (obligatorio)
  username: string; // 3-50 caracteres, solo letras, números, guiones y guiones bajos (obligatorio)
  password: string; // Mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
  firstName?: string; // Máximo 100 caracteres (opcional)
  lastName?: string; // Máximo 100 caracteres (opcional)
}
```

#### LoginDto

```typescript
interface LoginDto {
  email: string; // Email válido (obligatorio)
  password: string; // Mínimo 6 caracteres (obligatorio)
}
```

#### RefreshTokenDto

```typescript
interface RefreshTokenDto {
  refreshToken: string; // Token de refresco válido (obligatorio)
}
```

#### ForgotPasswordDto

```typescript
interface ForgotPasswordDto {
  email: string; // Email válido (obligatorio)
}
```

#### ResetPasswordDto

```typescript
interface ResetPasswordDto {
  token: string; // Token de restablecimiento desde email (obligatorio)
  newPassword: string; // Mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
}
```

#### ChangePasswordDto

```typescript
interface ChangePasswordDto {
  currentPassword: string; // Contraseña actual (obligatorio)
  newPassword: string; // Nueva contraseña, mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
}
```

#### RequestEmailVerificationDto

```typescript
interface RequestEmailVerificationDto {
  email: string; // Email a verificar (obligatorio)
}
```

#### VerifyEmailDto

```typescript
interface VerifyEmailDto {
  token: string; // Token de verificación recibido por email (obligatorio)
}
```

---

### Interfaces de Respuesta

#### AuthResponse

```typescript
interface AuthResponse {
  user: {
    id: string;
    email: string;
    username: string;
    role: string;
    firstName?: string | null;
    lastName?: string | null;
    avatarUrl?: string | null;
    isEmailVerified: boolean;
  };
  tokens: TokenPair;
  session?: {
    id: string;
    deviceType?: string;
    deviceName?: string;
    expiresAt: Date;
  };
}
```

#### TokenPair

```typescript
interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number; // Tiempo de expiración en segundos
}
```

#### JwtPayload (Contenido del Access Token)

```typescript
interface JwtPayload {
  id: string;
  sub: string; // user id
  email: string;
  username: string;
  role: string;
  isActive: boolean;
  sessionId?: string;
  iat?: number; // Issued at (timestamp)
  exp?: number; // Expiration time (timestamp)
}
```

#### SessionInfo

```typescript
interface SessionInfo {
  id: string;
  userId: string;
  deviceType?: string;
  deviceName?: string;
  os?: string;
  browser?: string;
  ipAddress?: string;
  lastActivityAt: Date;
  expiresAt: Date;
  isActive: boolean;
  createdAt: Date;
}
```

#### DeviceInfo

```typescript
interface DeviceInfo {
  deviceId?: string;
  deviceType?: 'mobile' | 'desktop' | 'tablet' | 'tv' | 'unknown';
  deviceName?: string;
  os?: string;
  browser?: string;
}
```

#### OAuthProfile

```typescript
interface OAuthProfile {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  photos?: { value: string }[];
  provider: string;
}
```

---

## �️ Modelos de Base de Datos (Prisma)

### Modelo User (Tabla principal)

```prisma
model User {
  // Primary key
  id                    String              @id @default(uuid()) @db.Uuid

  // Authentication credentials
  email                 String              @unique @db.VarChar(255)
  username              String              @unique @db.VarChar(50)
  passwordHash          String              @map("password_hash") @db.VarChar(255)

  // Personal information
  firstName             String?             @map("first_name") @db.VarChar(100)
  lastName              String?             @map("last_name") @db.VarChar(100)
  name                  String?             @db.VarChar(200)
  displayName           String?             @map("display_name") @db.VarChar(100)
  bio                   String?             @db.Text
  avatarUrl             String?             @map("avatar_url") @db.VarChar(500)
  coverImageUrl         String?             @map("cover_image_url") @db.VarChar(500)

  // Contact information
  phoneNumber           String?             @map("phone_number") @db.VarChar(20)
  phoneVerified         Boolean             @default(false) @map("phone_verified")

  // Demographics
  dateOfBirth           DateTime?           @map("date_of_birth") @db.Date
  gender                Gender?

  // Localization
  country               String?             @db.VarChar(2)  // ISO 3166-1 alpha-2
  language              String?             @db.VarChar(2)  // ISO 639-1
  timezone              String?             @db.VarChar(50)

  // Account status
  status                UserStatus          @default(active)
  role                  UserRole            @default(user)
  isActive              Boolean             @default(true) @map("is_active")

  // Blocking (admin actions)
  isBlocked             Boolean             @default(false) @map("is_blocked")
  blockedAt             DateTime?           @map("blocked_at") @db.Timestamptz(6)
  blockedReason         String?             @map("blocked_reason") @db.Text

  // Email verification
  emailVerified         Boolean             @default(false) @map("email_verified")
  emailVerifiedAt       DateTime?           @map("email_verified_at") @db.Timestamptz(6)
  isEmailVerified       Boolean             @default(false) @map("is_email_verified")

  // General verification
  isVerified            Boolean             @default(false) @map("is_verified")
  verifiedAt            DateTime?           @map("verified_at") @db.Timestamptz(6)

  // Premium/Subscription
  isPremium             Boolean             @default(false) @map("is_premium")
  premiumUntil          DateTime?           @map("premium_until") @db.Timestamptz(6)
  subscriptionTier      SubscriptionTier    @default(free) @map("subscription_tier")
  subscriptionUntil     DateTime?           @map("subscription_until") @db.Timestamptz(6)

  // Two-Factor Authentication
  twoFactorEnabled      Boolean             @default(false) @map("two_factor_enabled")
  twoFactorSecret       String?             @map("two_factor_secret") @db.VarChar(255)

  // Security & Activity
  passwordChangedAt     DateTime?           @map("password_changed_at") @db.Timestamptz(6)
  lastLoginAt           DateTime?           @map("last_login_at") @db.Timestamptz(6)
  lastLoginIp           String?             @map("last_login_ip") @db.Inet
  lastActivity          DateTime?           @map("last_activity") @db.Timestamptz(6)
  failedLoginAttempts   Int                 @default(0) @map("failed_login_attempts")
  lockedUntil           DateTime?           @map("locked_until") @db.Timestamptz(6)

  // OAuth provider IDs
  googleId              String?             @map("google_id") @db.VarChar(255)
  facebookId            String?             @map("facebook_id") @db.VarChar(255)
  appleId               String?             @map("apple_id") @db.VarChar(255)

  // Preferences & Metadata
  preferences           Json                @default("{}") @db.JsonB
  metadata              Json                @default("{}") @db.JsonB

  // Audit timestamps
  createdAt             DateTime            @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt             DateTime            @updatedAt @map("updated_at") @db.Timestamptz(6)
  deletedAt             DateTime?           @map("deleted_at") @db.Timestamptz(6)

  // Relations
  sessions              UserSession[]
  refreshTokens         RefreshToken[]
  verificationTokens    VerificationToken[]
  passwordResets        PasswordReset[]
  loginHistory          LoginHistory[]

  @@map("users")
}
```

### Enums del Usuario

```prisma
enum UserStatus {
  active
  inactive
  suspended
  banned
  deleted
}

enum UserRole {
  user        // Usuario regular
  creator     // Creador de contenido
  moderator   // Moderador
  admin       // Administrador
  superadmin  // Super administrador
}

enum Gender {
  male
  female
  other
  prefer_not_to_say
}

enum SubscriptionTier {
  free
  basic
  premium
  pro
}

enum DeviceType {
  mobile
  desktop
  tablet
  tv
  unknown
}

enum TokenType {
  email_verification
  password_reset
  invitation
  magic_link
  twofa         // 2FA
  api_key
}
```

### Modelo UserSession (Sesiones activas)

```prisma
model UserSession {
  // Primary key
  id                    String      @id @default(uuid()) @db.Uuid

  // Foreign key
  userId                String      @map("user_id") @db.Uuid

  // Token hashes
  tokenHash             String      @unique @map("token_hash") @db.VarChar(255)
  refreshTokenHash      String?     @map("refresh_token_hash") @db.VarChar(255)

  // Device information
  deviceId              String?     @map("device_id") @db.VarChar(255)
  deviceType            DeviceType? @map("device_type")
  deviceName            String?     @map("device_name") @db.VarChar(255)
  os                    String?     @db.VarChar(50)
  browser               String?     @db.VarChar(50)

  // Network information
  ipAddress             String?     @map("ip_address") @db.Inet
  userAgent             String?     @map("user_agent") @db.Text

  // Session state
  isActive              Boolean     @default(true) @map("is_active")
  lastActivityAt        DateTime    @default(now()) @map("last_activity_at") @db.Timestamptz(6)
  expiresAt             DateTime    @map("expires_at") @db.Timestamptz(6)

  // Audit timestamps
  createdAt             DateTime    @default(now()) @map("created_at") @db.Timestamptz(6)

  // Relations
  user                  User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  refreshTokens         RefreshToken[]

  @@map("user_sessions")
}
```

### Modelo RefreshToken (Tokens de refresco)

```prisma
model RefreshToken {
  // Primary key
  id                    String      @id @default(uuid()) @db.Uuid

  // Foreign keys
  userId                String      @map("user_id") @db.Uuid
  sessionId             String?     @map("session_id") @db.Uuid

  // Token hash
  token                 String      @unique @db.Text

  // Expiration and revocation
  expiresAt             DateTime    @map("expires_at") @db.Timestamptz(6)
  revokedAt             DateTime?   @map("revoked_at") @db.Timestamptz(6)

  // Audit timestamps
  createdAt             DateTime    @default(now()) @map("created_at") @db.Timestamptz(6)

  // Relations
  user                  User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  session               UserSession? @relation(fields: [sessionId], references: [id], onDelete: Cascade)

  @@map("refresh_tokens")
}
```

### Modelo VerificationToken (Tokens de verificación)

```prisma
model VerificationToken {
  // Primary key
  id                    String      @id @default(uuid()) @db.Uuid

  // Foreign key
  userId                String      @map("user_id") @db.Uuid

  // Token information
  token                 String      @unique @db.VarChar(255)
  tokenType             TokenType   @map("token_type")

  // Token lifecycle
  expiresAt             DateTime    @map("expires_at") @db.Timestamptz(6)
  usedAt                DateTime?   @map("used_at") @db.Timestamptz(6)

  // Request metadata
  ipAddress             String?     @map("ip_address") @db.Inet
  userAgent             String?     @map("user_agent") @db.Text

  // Audit timestamps
  createdAt             DateTime    @default(now()) @map("created_at") @db.Timestamptz(6)

  // Relations
  user                  User        @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("verification_tokens")
}
```

### Campos Importantes del Modelo User

| Campo              | Tipo             | Descripción                               | Default       |
| ------------------ | ---------------- | ----------------------------------------- | ------------- |
| `id`               | UUID             | Identificador único del usuario           | Auto-generado |
| `email`            | String           | Email único del usuario                   | Requerido     |
| `username`         | String           | Nombre de usuario único (3-50 caracteres) | Requerido     |
| `passwordHash`     | String           | Hash bcrypt de la contraseña              | Requerido     |
| `firstName`        | String?          | Nombre del usuario                        | Opcional      |
| `lastName`         | String?          | Apellido del usuario                      | Opcional      |
| `role`             | UserRole         | Rol del usuario                           | `user`        |
| `status`           | UserStatus       | Estado de la cuenta                       | `active`      |
| `isActive`         | Boolean          | Cuenta activa                             | `true`        |
| `emailVerified`    | Boolean          | Email verificado                          | `false`       |
| `isEmailVerified`  | Boolean          | Email verificado (alias)                  | `false`       |
| `isPremium`        | Boolean          | Usuario premium                           | `false`       |
| `subscriptionTier` | SubscriptionTier | Nivel de suscripción                      | `free`        |
| `twoFactorEnabled` | Boolean          | 2FA habilitado                            | `false`       |
| `lastLoginAt`      | DateTime?        | Último inicio de sesión                   | Null          |
| `googleId`         | String?          | ID de Google OAuth                        | Opcional      |
| `facebookId`       | String?          | ID de Facebook OAuth                      | Opcional      |
| `createdAt`        | DateTime         | Fecha de creación                         | Auto          |
| `updatedAt`        | DateTime         | Fecha de actualización                    | Auto          |

---

## �🗺️ Mapa de Rutas Completo

### Rutas Públicas (No requieren autenticación)

| Método | Ruta                               | Descripción                              |
| ------ | ---------------------------------- | ---------------------------------------- |
| POST   | `/auth/register`                   | Registrar nuevo usuario                  |
| POST   | `/auth/login`                      | Iniciar sesión                           |
| POST   | `/auth/refresh`                    | Renovar access token                     |
| POST   | `/auth/forgot-password`            | Solicitar restablecimiento de contraseña |
| POST   | `/auth/reset-password`             | Restablecer contraseña con token         |
| POST   | `/auth/email/request-verification` | Solicitar verificación de email          |
| POST   | `/auth/email/verify`               | Verificar email con token                |
| GET    | `/auth/google`                     | Iniciar OAuth con Google                 |
| GET    | `/auth/google/callback`            | Callback OAuth Google                    |
| GET    | `/auth/facebook`                   | Iniciar OAuth con Facebook               |
| GET    | `/auth/facebook/callback`          | Callback OAuth Facebook                  |

### Rutas Protegidas (Requieren Bearer Token)

| Método | Ruta                        | Descripción                                  |
| ------ | --------------------------- | -------------------------------------------- |
| POST   | `/auth/logout`              | Cerrar sesión                                |
| POST   | `/auth/change-password`     | Cambiar contraseña                           |
| GET    | `/auth/me`                  | Obtener perfil del usuario actual            |
| GET    | `/auth/sessions`            | Obtener todas las sesiones activas           |
| DELETE | `/auth/sessions/:sessionId` | Revocar sesión específica                    |
| DELETE | `/auth/sessions`            | Revocar todas las sesiones excepto la actual |

---

## �🔐 Endpoints de Autenticación

### 1. Registro de Usuario

**Endpoint:** `POST /auth/register`

**Headers:**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Validaciones:**

- `email`: Email válido (obligatorio)
- `username`: 3-50 caracteres, solo letras, números, guiones y guiones bajos (obligatorio)
- `password`: Mínimo 8 caracteres, debe contener al menos una mayúscula, una minúscula y un número
  (obligatorio)
- `firstName`: String (opcional)
- `lastName`: String (opcional)

**Response (201 Created):**

```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "username": "johndoe",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "isActive": true,
    "emailVerified": false,
    "createdAt": "2026-01-11T12:00:00.000Z"
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

---

### 2. Login (Inicio de Sesión)

**Endpoint:** `POST /auth/login`

**Headers:**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**

```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "username": "johndoe",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "isActive": true,
    "emailVerified": true
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

**Error Response (401 Unauthorized):**

```json
{
  "statusCode": 401,
  "message": "Invalid credentials",
  "error": "Unauthorized"
}
```

---

### 3. Refresh Token (Renovar Token)

**Endpoint:** `POST /auth/refresh`

**Headers:**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body:**

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 900
}
```

---

### 4. Logout (Cerrar Sesión)

**Endpoint:** `POST /auth/logout`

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
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (204 No Content)**

---

### 5. Obtener Perfil del Usuario

**Endpoint:** `GET /auth/me`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (200 OK):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "username": "johndoe",
  "role": "user",
  "isActive": true
}
```

---

## 🔑 Recuperación de Contraseña

### 6. Solicitar Restablecimiento de Contraseña

**Endpoint:** `POST /auth/forgot-password`

**Request Body:**

```json
{
  "email": "user@example.com"
}
```

**Response (200 OK):**

```json
{
  "message": "If the email exists, a password reset link has been sent"
}
```

---

### 7. Restablecer Contraseña

**Endpoint:** `POST /auth/reset-password`

**Request Body:**

```json
{
  "token": "reset-token-from-email",
  "password": "NewSecurePassword123!"
}
```

**Response (200 OK):**

```json
{
  "message": "Password successfully reset"
}
```

---

### 8. Cambiar Contraseña (Usuario Autenticado)

**Endpoint:** `POST /auth/change-password`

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
  "currentPassword": "CurrentPassword123!",
  "newPassword": "NewSecurePassword123!"
}
```

**Response (200 OK):**

```json
{
  "message": "Password successfully changed"
}
```

---

## 📧 Verificación de Email

### 9. Solicitar Verificación de Email

**Endpoint:** `POST /auth/email/request-verification`

**Request Body:**

```json
{
  "email": "user@example.com"
}
```

**Response (200 OK):**

```json
{
  "message": "Verification email sent if email exists"
}
```

---

### 10. Verificar Email

**Endpoint:** `POST /auth/email/verify`

**Request Body:**

```json
{
  "token": "verification-token-from-email"
}
```

**Response (200 OK):**

```json
{
  "message": "Email verified successfully"
}
```

---

## 🔐 OAuth (Social Login)

### 11. Google OAuth

**Iniciar Login:**

```
GET /auth/google
```

Redirige al usuario a Google OAuth.

**Callback:**

```
GET /auth/google/callback
```

---

### 12. Facebook OAuth

**Iniciar Login:**

```
GET /auth/facebook
```

Redirige al usuario a Facebook OAuth.

**Callback:**

```
GET /auth/facebook/callback
```

---

## 📱 Gestión de Sesiones

### 13. Obtener Sesiones Activas

**Endpoint:** `GET /auth/sessions`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (200 OK):**

```json
[
  {
    "sessionId": "session-uuid",
    "deviceInfo": "Chrome on Windows",
    "ipAddress": "192.168.1.1",
    "lastActivity": "2026-01-11T12:00:00.000Z",
    "createdAt": "2026-01-11T10:00:00.000Z"
  }
]
```

---

### 14. Revocar Sesión Específica

**Endpoint:** `DELETE /auth/sessions/:sessionId`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (204 No Content)**

---

### 15. Revocar Todas las Sesiones (Logout en Todos los Dispositivos)

**Endpoint:** `DELETE /auth/sessions`

**Headers:**

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

**Response (204 No Content)**

---

## 🛡️ Roles y Permisos

### Roles Disponibles

- `user` - Usuario regular (por defecto al registrarse)
- `creator` - Creador de contenido (puede subir videos)
- `admin` - Administrador (acceso completo)

### Acceso a Rutas Protegidas

Todas las rutas protegidas requieren el header de autorización:

```json
{
  "Authorization": "Bearer {accessToken}"
}
```

---

## 🔄 Flujo de Trabajo Recomendado

### Flujo de Login

```javascript
// 1. Usuario inicia sesión
const loginResponse = await fetch('http://localhost:4000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'SecurePassword123!',
  }),
});

const { user, tokens } = await loginResponse.json();

// 2. Guardar tokens (localStorage, sessionStorage, o cookies seguras)
localStorage.setItem('accessToken', tokens.accessToken);
localStorage.setItem('refreshToken', tokens.refreshToken);
localStorage.setItem('user', JSON.stringify(user));

// 3. Configurar interceptor para requests autenticados
const authenticatedFetch = (url, options = {}) => {
  const token = localStorage.getItem('accessToken');
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
};
```

### Flujo de Refresh Token

```javascript
// Interceptor para manejar tokens expirados
const authenticatedFetch = async (url, options = {}) => {
  let token = localStorage.getItem('accessToken');

  let response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  // Si el token expiró (401), refrescar y reintentar
  if (response.status === 401) {
    const refreshToken = localStorage.getItem('refreshToken');

    const refreshResponse = await fetch('http://localhost:4000/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (refreshResponse.ok) {
      const { accessToken, refreshToken: newRefreshToken } = await refreshResponse.json();
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', newRefreshToken);

      // Reintentar request original con nuevo token
      response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${accessToken}`,
        },
      });
    } else {
      // Refresh token inválido, redirigir a login
      localStorage.clear();
      window.location.href = '/login';
    }
  }

  return response;
};
```

---

## ⚙️ Configuración de Tokens JWT

### Configuración Actual

```
- Access Token Expiry: 15 minutos
- Refresh Token Expiry: 7 días
- Algorithm: HS256
```

### Payload del Access Token

```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "username": "johndoe",
  "role": "user",
  "sessionId": "session-uuid",
  "iat": 1704974400,
  "exp": 1704975300
}
```

---

## 🚨 Códigos de Error Comunes

| Código | Descripción                                            |
| ------ | ------------------------------------------------------ |
| 200    | OK - Petición exitosa                                  |
| 201    | Created - Recurso creado exitosamente                  |
| 204    | No Content - Acción exitosa sin contenido de respuesta |
| 400    | Bad Request - Datos inválidos                          |
| 401    | Unauthorized - Token inválido o no proporcionado       |
| 403    | Forbidden - No tienes permisos para esta acción        |
| 404    | Not Found - Recurso no encontrado                      |
| 409    | Conflict - Email o username ya existe                  |
| 429    | Too Many Requests - Límite de peticiones excedido      |
| 500    | Internal Server Error - Error del servidor             |

---

## 🔒 Seguridad

### Headers de Seguridad Recomendados

```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer {accessToken}",
  "X-Requested-With": "XMLHttpRequest"
}
```

### Mejores Prácticas

- ✅ Almacenar tokens en httpOnly cookies o sessionStorage (no localStorage para producción)
- ✅ Implementar CSRF protection
- ✅ Usar HTTPS en producción
- ✅ Validar tokens en cada request
- ✅ Implementar rate limiting en el frontend
- ✅ Limpiar tokens al hacer logout
- ✅ No exponer tokens en URLs o logs

---

## 📝 Ejemplos de Integración

### React/Next.js con Axios

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para manejar refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post('http://localhost:4000/api/auth/refresh', {
          refreshToken,
        });

        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

### Vue.js con Fetch API

```javascript
// auth.service.js
class AuthService {
  constructor() {
    this.baseURL = 'http://localhost:4000/api';
  }

  async login(email, password) {
    const response = await fetch(`${this.baseURL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    localStorage.setItem('accessToken', data.tokens.accessToken);
    localStorage.setItem('refreshToken', data.tokens.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));

    return data;
  }

  async register(userData) {
    const response = await fetch(`${this.baseURL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message);
    }

    return await response.json();
  }

  logout() {
    localStorage.clear();
    window.location.href = '/login';
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();
```

---

## 📞 Soporte

Para más información, consulta:

- Swagger UI: http://localhost:4000/api/docs
- Repositorio: [GitHub Repository URL]
- Documentación de API: `/docs/API.md`
