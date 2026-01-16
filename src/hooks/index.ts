/**
 * Hooks Exports
 * Punto de entrada principal para todos los hooks
 * 
 * NOTE: Some hooks are commented out to avoid duplicate export conflicts.
 * Import directly from specific files if needed.
 */

// Admin hooks
export * from './useAdmin';

// User Admin hooks - Disabled to avoid export conflicts with useAdmin
// Many hooks have the same names. Import directly from './useUserAdmin' if needed.
// export * from './useUserAdmin';

// Auth hooks
export * from './useAuth';

// Config hooks
export * from './useConfig';

// Moderation hooks
export * from './useModeration';

// Logs hooks - Disabled due to useAuditLogs conflict with useAdmin
// export * from './useLogs';

// Schedule hooks
export * from './useSchedule';

// Content hooks - This is the main content hooks module
export * from './useContent';

// Stream hooks - Disabled due to conflicts with useContent (useStream, useStreams, useCreateStream, useEndStream)
// Import directly from './useStream' if needed
// export * from './useStream';

// Feature hooks - Disabled due to conflicts with useContent
// (useCategory, useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory, useChannel, useChannels, useVerifyChannel)
// (useVideo, useVideos, useCreateVideo, useUpdateVideo, useDeleteVideo, usePublishVideo, useUnpublishVideo)
// Import directly from specific files if needed
// export * from './useCategory';
// export * from './useChannel';
// export * from './useVideo';

// UI hooks
export * from './useDebounce';
export * from './useIntersectionObserver';
export * from './useLocalStorage';
export * from './useMediaQuery';
export * from './useTheme';

// WebSocket
export * from './useWebSocket';

// Webhook
export * from './useWebhook';

// Search
export * from './useSearch';
