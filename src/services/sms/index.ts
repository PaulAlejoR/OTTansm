/**
 * SMS Module Exports
 * Exporta API, servicio y tipos del módulo de SMS
 */

// API Client
export { smsApi, default as smsApiDefault } from './sms.api';

// Service
export { smsService, default as smsServiceDefault } from './sms.service';

// Re-export individual functions for convenience
export {
  smsApi as api,
} from './sms.api';

export {
  smsService as service,
} from './sms.service';
