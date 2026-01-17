# Auth Service - Integración Frontend

Documentación de integración del servicio de autenticación con el backend según
[AUTH.md](../../docs/model/AUTH.md).

## 📁 Estructura

```
src/
├── types/
│   └── auth.types.ts              # Tipos TypeScript completos del backend
├── services/
│   └── auth/
│       ├── auth.api.ts            # Cliente API REST
│       ├── auth.service.ts        # Servicio de alto nivel
│       ├── auth.mappers.ts        # Transformadores de datos
│       └── index.ts               # Exportaciones
├── contexts/
│   └── AuthContext/
│       ├── types.ts               # Tipos del contexto
│       ├── AuthContext.tsx        # Contexto React
│       ├── AuthProvider.tsx       # Provider con lógica
│       ├── useAuthContext.ts      # Hooks del contexto
│       └── index.ts               # Exportaciones
├── components/
│   └── common/
│       └── AuthGuard/
│           ├── AuthGuard.tsx      # Protege rutas autenticadas
│           ├── GuestGuard.tsx     # Protege rutas de invitados
│           ├── RoleGuard.tsx      # Protege rutas por rol
│           └── index.ts           # Exportaciones
├── providers/
│   ├── AppProviders.tsx           # Combina todos los providers
│   ├── QueryProvider.tsx          # React Query (opcional)
│   ├── ThemeProvider.tsx          # Temas (opcional)
│   ├── AuthProvider.tsx           # Re-export AuthProvider
│   └── index.ts                   # Exportaciones
├── hooks/
│   └── useAuth.ts                 # Hook de React (legacy)
└── middleware.ts                  # Middleware de Next.js para SSR
```

## 🚀 Configuración Inicial

### 1. Instalar Dependencias Opcionales

```bash
# React Query (opcional, para caching avanzado)
pnpm add @tanstack/react-query @tanstack/react-query-devtools

# Next Themes (opcional, para manejo de temas)
pnpm add next-themes
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env.local`:

```env
# El servicio de autenticación usa la misma URL del backend principal
NEXT_PUBLIC_API_URL=https://ott-monolitico-nest-production.up.railway.app/api
```

### 3. El AppProvider ya está integrado en el layout

El `AppProviders` ya está configurado en `src/app/layout.tsx`:

```tsx
import { AppProviders } from '@/providers';

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
```

## 🔑 Uso del Contexto de Autenticación

### En Componentes

```tsx
import { useAuthContext } from '@/contexts/AuthContext';

function LoginForm() {
  const { login, isLoading, error, clearError } = useAuthContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await login({
        email: 'user@example.com',
        password: 'Password123!',
      });
      // Usuario autenticado - redirigir automáticamente
    } catch (error) {
      // Error mostrado automáticamente via context error
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="text-red-500">{error}</p>}
      {/* Form fields */}
    </form>
  );
}
```

### Verificar Estado de Autenticación

```tsx
import { useIsAuthenticated, useCurrentUser } from '@/contexts/AuthContext';

function UserProfile() {
  const isAuthenticated = useIsAuthenticated();
  const user = useCurrentUser();

  if (!isAuthenticated) {
    return <p>Por favor inicia sesión</p>;
  }

  return <p>Hola, {user?.name}</p>;
}
```

## 🛡️ Protección de Rutas

### AuthGuard - Rutas que requieren autenticación

```tsx
import { AuthGuard } from '@/components/common/AuthGuard';

export default function ProtectedPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}

// Con roles específicos
export default function AdminPage() {
  return (
    <AuthGuard requiredRoles={['ADMIN']}>
      <AdminPanel />
    </AuthGuard>
  );
}
```

### GuestGuard - Rutas solo para invitados

```tsx
import { GuestGuard } from '@/components/common/AuthGuard';

export default function LoginPage() {
  return (
    <GuestGuard redirectTo="/">
      <LoginForm />
    </GuestGuard>
  );
}
```

### RoleGuard - Control por roles

```tsx
import { RoleGuard } from '@/components/common/AuthGuard';

function AdminSection() {
  return (
    <RoleGuard roles={['ADMIN', 'MODERATOR']}>
      <AdminControls />
    </RoleGuard>
  );
}
```

## 🌐 Middleware SSR

El middleware en `src/middleware.ts` protege rutas a nivel de servidor:

```typescript
// Rutas protegidas (requieren autenticación)
const protectedRoutes = ['/dashboard', '/perfil', '/ajustes', '/favoritos'];

// Rutas solo para invitados
const guestOnlyRoutes = ['/login', '/register', '/forgot-password'];

// Rutas protegidas por rol
const roleProtectedRoutes: Record<string, UserRole[]> = {
  '/admin': ['ADMIN'],
  '/moderator': ['ADMIN', 'MODERATOR'],
};
```

## 🔐 Endpoints del Servicio

### Autenticación Básica

```typescript
import authService from '@/services/auth';

// Registro
await authService.register({
  email: 'user@example.com',
  name: 'John Doe',
  password: 'Password123!',
});

// Login
await authService.login({
  email: 'user@example.com',
  password: 'Password123!',
});

// Logout
await authService.logout();

// Refresh Token (automático)
await authService.refreshToken();

// Usuario actual
const user = await authService.getCurrentUser();
```

authService.loginWithGoogle()

// Login con Facebook authService.loginWithFacebook()

````

## 📦 Tipos TypeScript

Todos los tipos están definidos en `@/types/auth.types.ts`:

```typescript
import type {
  LoginDto,
  RegisterDto,
  AuthResponse,
  AuthUserResponse,
  TokenPair,
  SessionInfo,
  // ... más tipos
} from '@/types/auth.types';
````

## 🛠️ Utilidades

### Validación

```typescript
import {
  isValidEmail,
  isValidUsername,
  isValidPassword,
  getPasswordValidationErrors,
  calculatePasswordStrength,
} from '@/services/auth/auth.mappers';

// Validar email
if (isValidEmail('user@example.com')) {
  // Email válido
}

// Validar contraseña
const errors = getPasswordValidationErrors('weak');
// ['Debe tener al menos 8 caracteres', ...]

// Fortaleza de contraseña (0-100)
const strength = calculatePasswordStrength('StrongPass123!');
```

### Tokens

```typescript
import {
  extractTokenPayload,
  isTokenExpired,
  getTokenTimeRemaining,
} from '@/services/auth/auth.mappers';

const token = authService.getAccessToken();

// Extraer payload
const payload = extractTokenPayload(token);

// Verificar expiración
if (isTokenExpired(token)) {
  await authService.refreshToken();
}

// Tiempo restante (segundos)
const timeLeft = getTokenTimeRemaining(token);
```

## 🔄 Flujo de Autenticación

### 1. Login Básico

```typescript
// Usuario ingresa credenciales
const { login } = useAuth();

await login({
  email: 'user@example.com',
  password: 'Password123!',
});

// El servicio automáticamente:
// 1. Guarda tokens en localStorage
// 2. Actualiza el estado de autenticación
// 3. Configura el header Authorization
```

### 2. Auto-refresh de Tokens

```typescript
// El token expira cada 15 minutos
// Refrescar antes de que expire:

const { refreshToken } = useAuth();

useEffect(() => {
  const interval = setInterval(async () => {
    const token = authService.getAccessToken();

    if (token && getTokenTimeRemaining(token) < 60) {
      await refreshToken();
    }
  }, 30000); // Verificar cada 30 segundos

  return () => clearInterval(interval);
}, [refreshToken]);
```

### 3. Proteger Rutas

```typescript
// middleware.ts o component
import { authService } from '@/services/auth';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return isAuthenticated ? children : null;
}
```

## 🎯 Ejemplos Completos

### Formulario de Registro

```typescript
'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { RegisterDto } from '@/types/auth.types';

export function RegisterForm() {
  const { register, isLoading, error } = useAuth();
  const [formData, setFormData] = useState<RegisterDto>({
    email: '',
    username: '',
    password: '',
    firstName: '',
    lastName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await register(formData);
      // Redirigir al dashboard
    } catch (error) {
      console.error('Error al registrar:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Campos del formulario */}
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Registrando...' : 'Registrarse'}
      </button>
    </form>
  );
}
```

### Dashboard de Sesiones

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { SessionInfo } from '@/types/auth.types';

export function SessionsManager() {
  const { getSessions, revokeSession } = useAuth();
  const [sessions, setSessions] = useState<SessionInfo[]>([]);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    const data = await getSessions();
    setSessions(data);
  };

  const handleRevoke = async (sessionId: string) => {
    await revokeSession(sessionId);
    loadSessions();
  };

  return (
    <div>
      <h2>Sesiones Activas</h2>
      {sessions.map(session => (
        <div key={session.id}>
          <p>{session.deviceName} - {session.ipAddress}</p>
          <button onClick={() => handleRevoke(session.id)}>
            Revocar
          </button>
        </div>
      ))}
    </div>
  );
}
```

## ⚠️ Notas Importantes

1. **Tokens en localStorage**: Los tokens se guardan en `localStorage` por defecto. Para producción,
   considera usar `httpOnly cookies`.

2. **HTTPS en Producción**: Siempre usa HTTPS en producción para proteger los tokens.

3. **Refresh Token**: El access token expira cada 15 minutos. Implementa un sistema de auto-refresh.

4. **Error Handling**: Maneja errores 401 (Unauthorized) para redirigir al login.

5. **CORS**: Asegúrate de que el backend tenga CORS configurado correctamente.

## 🔗 Referencias

- [AUTH.md](../../docs/model/AUTH.md) - Documentación completa del backend
- [API Swagger](http://localhost:4000/api/docs) - Documentación interactiva
- Backend Base URL: `http://localhost:4000/api`
