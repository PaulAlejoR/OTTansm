import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Configuración de trazas
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  // Configuración de replay de sesión
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Entorno
  environment: process.env.NODE_ENV,

  // Debug mode en desarrollo
  debug: process.env.NODE_ENV === 'development',

  // Integrations
  integrations: [
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: true,
    }),
    Sentry.browserTracingIntegration(),
  ],

  // Ignora errores comunes del navegador
  ignoreErrors: [
    'ResizeObserver loop limit exceeded',
    'Non-Error promise rejection captured',
    'Network request failed',
  ],

  beforeSend(event) {
    // No enviar eventos en desarrollo local
    if (window.location.hostname === 'localhost') {
      return null;
    }
    return event;
  },
});
