# Configuración de la API del Backend

## 📌 Variable de Entorno Principal

**TODA la aplicación** usa una sola variable de entorno para conectarse al backend:

```bash
NEXT_PUBLIC_API_URL
```

## ✅ Servicios que Usan NEXT_PUBLIC_API_URL

Todos los siguientes servicios están configurados para usar `NEXT_PUBLIC_API_URL`:

### Servicios de Autenticación y Usuarios
- ✅ `auth.api.ts` - Autenticación, login, registro, sesiones
- ✅ `user.api.ts` - Gestión de usuarios y perfiles

### Servicios de Contenido
- ✅ `video.api.ts` - Videos y metadata
- ✅ `channel.api.ts` - Canales y suscripciones
- ✅ `category.api.ts` - Categorías de contenido
- ✅ `playlist.api.ts` - Playlists de videos
- ✅ `content.api.ts` - Gestión general de contenido

### Servicios de Medios
- ✅ `media-processing.api.ts` - Procesamiento de medios
- ✅ `transcoding.api.ts` - Transcodificación de videos
- ✅ `storage.api.ts` - Almacenamiento de archivos
- ✅ `upload.api.ts` - Carga de archivos
- ✅ `stream.api.ts` - Streaming de video

### Servicios de Interacción
- ✅ `comment.api.ts` - Comentarios
- ✅ `notification.api.ts` - Notificaciones
- ✅ `subscription.api.ts` - Suscripciones

### Servicios de Administración
- ✅ `admin.api.ts` - Panel de administración
- ✅ `logs.api.ts` - Logs del sistema
- ✅ `audit.api.ts` - Auditoría de acciones
- ✅ `schedule.api.ts` - Programación de tareas

### Servicios de Búsqueda
- ✅ `search.api.ts` - Búsqueda de contenido

## 🔧 Configuración

### Opción 1: Backend en Railway (Producción)

Archivo `.env.local`:
```bash
NEXT_PUBLIC_API_URL=https://ott-monolitico-nest-production.up.railway.app/api
```

### Opción 2: Backend Local (Desarrollo)

Archivo `.env.local`:
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

## 📋 Implementación en el Código

Todos los servicios siguen este patrón:

```typescript
// Ejemplo: src/services/auth/auth.api.ts
const authApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);
```

O usando la constante directa:

```typescript
// Ejemplo: src/services/storage/storage.api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
```

## ⚠️ Importante

1. **NO uses variables separadas** como `NEXT_PUBLIC_AUTH_API_URL` - todo debe usar `NEXT_PUBLIC_API_URL`
2. **El fallback es `http://localhost:4000/api`** cuando la variable no está definida
3. **Reinicia el servidor de desarrollo** después de cambiar variables de entorno
4. **El prefijo `NEXT_PUBLIC_`** es necesario para que Next.js exponga la variable al cliente

## 🧪 Verificar Configuración

Puedes verificar qué URL está usando la aplicación en la consola del navegador:

```javascript
console.log('Backend URL:', process.env.NEXT_PUBLIC_API_URL);
```

O revisar los logs de las peticiones API en la consola (busca `[ApiClient] Request`).

## 🔍 Diagnóstico de Problemas

### Error: "net::ERR_CONNECTION_REFUSED"
- ✅ Verifica que `NEXT_PUBLIC_API_URL` esté configurada correctamente en `.env.local`
- ✅ Si usas Railway, verifica que la URL sea la correcta
- ✅ Si usas localhost, verifica que el backend esté corriendo en el puerto 4000
- ✅ Reinicia el servidor de Next.js después de cambiar `.env.local`

### Error: "404 Not Found" en endpoints
- ✅ Verifica que la ruta del endpoint sea correcta
- ✅ Revisa la documentación del backend para confirmar las rutas disponibles
- ✅ Verifica que el backend esté desplegado y accesible

### Los cambios en .env.local no se aplican
- ✅ Detén el servidor de desarrollo (Ctrl+C)
- ✅ Elimina `.next` folder: `rm -rf .next`
- ✅ Inicia el servidor nuevamente: `npm run dev`

## 📚 Referencias

- [BACKEND_CONNECTION.md](./BACKEND_CONNECTION.md) - Guía de conexión backend/frontend
- [.env.example](../.env.example) - Plantilla de variables de entorno
- [src/lib/api/client.ts](../src/lib/api/client.ts) - Cliente API base
