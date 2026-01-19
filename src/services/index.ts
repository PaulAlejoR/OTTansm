/**
 * Services Exports
 * Punto de entrada principal para todos los servicios
 * 
 * NOTE: Some services are commented out to avoid export conflicts.
 * Import directly from specific service folders when you need specific functionality.
 */

// Admin services
export * from './admin';

// Auth services
export * from './auth';

// User services
export * from './user';

// Category services - has SortOrder conflict
// export * from './category';
export { 
  categoryApi,
  categoryService,
} from './category';

// Channel services
export * from './channel';

// Video services - has VideoQuality conflict
// export * from './video';
export {
  videoApi,
  videoService,
} from './video';

// Comment services
export * from './comment';

// Playlist services - has conflicts with stream
// export * from './playlist';
export {
  playlistApi,
  playlistService,
} from './playlist';

// Search services - May have conflicts with transcoding mappers
// export * from './search';

// Analytics services - has DeviceType conflict with auth
// export * from './analytics';
// Note: analyticsApi and analyticsService don't exist as named exports
// Import directly from './analytics/analytics.api' if needed

// Notification services
export * from './notification';

// Schedule services
export * from './schedule';

// Stream services - has conflicts with playlist
// export * from './stream';
export {
  streamApi,
  StreamService,
} from './stream';

// Upload services - has conflicts with other mappers
// export * from './upload';
export {
  UploadService,
} from './upload';

// Config services
export * from './config';

// Moderation services
export * from './moderation';

// Logs services
export * from './logs';

// Content services - main content module
export * from './content';

// Subscription services - May conflict with transcoding STATUS_LABELS
// export * from './subscription';

// Transcoding services
export * from './transcoding';

// Payment services
export * from './payment';
// Billing services
export * from './billing';
// Email services
export * from './email';
// Chat services
export * from './chat';