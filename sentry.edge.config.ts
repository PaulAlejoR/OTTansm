import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Configuración de trazas
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  // Entorno
  environment: process.env.NODE_ENV,

  // Debug mode en desarrollo
  debug: process.env.NODE_ENV === 'development',
});
