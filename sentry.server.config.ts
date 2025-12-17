import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Configuración de trazas
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  // Entorno
  environment: process.env.NODE_ENV,

  // Debug mode en desarrollo
  debug: process.env.NODE_ENV === 'development',

  // Integrations
  integrations: [Sentry.prismaIntegration()],

  // Performance Monitoring
  beforeSend(event) {
    // Filtrar eventos sensibles en producción
    if (process.env.NODE_ENV === 'production') {
      // No enviar errores de desarrollo
      if (event.exception?.values?.[0]?.value?.includes('ECONNREFUSED')) {
        return null;
      }
    }
    return event;
  },
});
