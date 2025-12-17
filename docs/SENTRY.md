# Configuración de Sentry

Esta aplicación está configurada con Sentry para monitoreo de errores y performance.

## Setup

1. **Crear cuenta en Sentry**
   - Ve a [sentry.io](https://sentry.io) y crea una cuenta
   - Crea un nuevo proyecto de tipo "Next.js"

2. **Obtener credenciales**
   - DSN: Lo encuentras en Settings → Projects → [Tu Proyecto] → Client Keys (DSN)
   - Auth Token: Settings → Account → Auth Tokens → Create New Token
   - Org: Tu nombre de organización en Sentry
   - Project: El nombre de tu proyecto en Sentry

3. **Configurar variables de entorno**

   Crea un archivo `.env.local` con:

   ```env
   NEXT_PUBLIC_SENTRY_DSN="https://xxx@xxx.ingest.sentry.io/xxx"
   SENTRY_AUTH_TOKEN="tu-auth-token"
   SENTRY_ORG="tu-organizacion"
   SENTRY_PROJECT="tu-proyecto"
   ```

4. **Para producción (Vercel)**

   Añade las variables de entorno en el dashboard de Vercel:
   - `NEXT_PUBLIC_SENTRY_DSN`
   - `SENTRY_AUTH_TOKEN`
   - `SENTRY_ORG`
   - `SENTRY_PROJECT`

## Características Configuradas

### Cliente (Browser)

- ✅ Error tracking
- ✅ Performance monitoring
- ✅ Session replay (solo en errores en producción)
- ✅ Browser tracing
- ✅ Filtros para errores comunes del navegador

### Servidor (Node.js)

- ✅ Error tracking
- ✅ Performance monitoring
- ✅ Prisma integration
- ✅ Filtros para errores de desarrollo

### Edge Runtime

- ✅ Error tracking
- ✅ Performance monitoring

## Uso

### Capturar errores manualmente

```typescript
import * as Sentry from '@sentry/nextjs';

try {
  // Tu código
} catch (error) {
  Sentry.captureException(error);
}
```

### Añadir contexto

```typescript
Sentry.setUser({
  id: user.id,
  email: user.email,
  username: user.username,
});

Sentry.setTag('feature', 'video-streaming');
Sentry.setContext('video', {
  id: videoId,
  title: videoTitle,
});
```

### Performance tracking

```typescript
const transaction = Sentry.startTransaction({
  name: 'Video Upload',
  op: 'video.upload',
});

// Tu código...

transaction.finish();
```

## Configuración de Sampling

- **Desarrollo**: 100% de eventos
- **Producción**:
  - Errors: 100%
  - Traces: 10%
  - Session Replay: 10% (100% en errores)

## Ignorar errores

Los siguientes errores son ignorados automáticamente:

- ResizeObserver loop limit exceeded
- Non-Error promise rejection captured
- Network request failed
- Errores de localhost (en cliente)
- ECONNREFUSED (en servidor)

## Source Maps

Los source maps se suben automáticamente a Sentry en producción para mejor debugging. En desarrollo,
están deshabilitados para mejor rendimiento.

## Desactivar Sentry

Si no quieres usar Sentry, simplemente no configures `NEXT_PUBLIC_SENTRY_DSN` en tus variables de
entorno. La aplicación funcionará normalmente sin Sentry.

## Referencias

- [Sentry Next.js Docs](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Sentry Dashboard](https://sentry.io)
