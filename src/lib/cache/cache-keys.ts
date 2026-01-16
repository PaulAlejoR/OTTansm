/**
 * Cache Keys - Claves predefinidas para el sistema de caché
 */

export const CACHE_KEYS = {
  // Channels
  CHANNELS: {
    LIST: 'channels:list',
    DETAIL: (id: string) => `channels:id:${id}`,
    SLUG: (slug: string) => `channels:slug:${slug}`,
    STATS: 'channels:stats',
    POPULAR: 'channels:popular',
    MY_CHANNEL: 'channels:my-channel',
    SUBSCRIBERS: (id: string) => `channels:subscribers:${id}`,
    MY_SUBSCRIPTIONS: 'channels:my-subscriptions',
    ADMIN_ALL: 'channels:admin:all',
  },

  // Categories
  CATEGORIES: {
    LIST: 'categories:list',
    DETAIL: (id: string) => `categories:id:${id}`,
    SLUG: (slug: string) => `categories:slug:${slug}`,
    TREE: 'categories:tree',
    STATS: 'categories:stats',
    POPULAR: 'categories:popular',
    ADMIN_ALL: 'categories:admin:all',
  },

  // Videos
  VIDEOS: {
    LIST: 'videos:list',
    DETAIL: (id: string) => `videos:id:${id}`,
    SLUG: (slug: string) => `videos:slug:${slug}`,
    TRENDING: 'videos:trending',
    POPULAR: 'videos:popular',
    RECENT: 'videos:recent',
    BY_CATEGORY: (categoryId: string) => `videos:category:${categoryId}`,
    BY_CHANNEL: (channelId: string) => `videos:channel:${channelId}`,
    STATS: 'videos:stats',
    ADMIN_ALL: 'videos:admin:all',
  },

  // Users
  USERS: {
    PROFILE: 'users:profile',
    DETAIL: (id: string) => `users:id:${id}`,
    SETTINGS: 'users:settings',
    PREFERENCES: 'users:preferences',
    WATCH_HISTORY: 'users:watch-history',
    FAVORITES: 'users:favorites',
    ADMIN_ALL: 'users:admin:all',
  },

  // Playlists
  PLAYLISTS: {
    LIST: 'playlists:list',
    DETAIL: (id: string) => `playlists:id:${id}`,
    MY_PLAYLISTS: 'playlists:my',
    BY_USER: (userId: string) => `playlists:user:${userId}`,
  },

  // Search
  SEARCH: {
    RESULTS: (query: string) => `search:${query}`,
    SUGGESTIONS: 'search:suggestions',
    HISTORY: 'search:history',
  },

  // Config
  CONFIG: {
    APP: 'config:app',
    THEME: 'config:theme',
    LOCALE: 'config:locale',
  },
} as const;

/**
 * TTL predefinidos (en milisegundos)
 */
export const CACHE_TTL = {
  // Muy corto (1 minuto)
  VERY_SHORT: 1000 * 60,

  // Corto (5 minutos)
  SHORT: 1000 * 60 * 5,

  // Medio (15 minutos)
  MEDIUM: 1000 * 60 * 15,

  // Largo (1 hora)
  LONG: 1000 * 60 * 60,

  // Muy largo (24 horas)
  VERY_LONG: 1000 * 60 * 60 * 24,

  // Específicos por entidad
  CHANNEL: 1000 * 60 * 5,
  CHANNEL_LIST: 1000 * 60 * 2,
  CHANNEL_STATS: 1000 * 60 * 10,
  CHANNEL_POPULAR: 1000 * 60 * 15,

  CATEGORY: 1000 * 60 * 5,
  CATEGORY_LIST: 1000 * 60 * 2,
  CATEGORY_TREE: 1000 * 60 * 10,
  CATEGORY_STATS: 1000 * 60 * 10,

  VIDEO: 1000 * 60 * 5,
  VIDEO_LIST: 1000 * 60 * 2,
  VIDEO_TRENDING: 1000 * 60 * 5,
  VIDEO_STATS: 1000 * 60 * 10,

  USER_PROFILE: 1000 * 60 * 10,
  USER_SETTINGS: 1000 * 60 * 30,

  SEARCH_RESULTS: 1000 * 60 * 5,
  SEARCH_SUGGESTIONS: 1000 * 60 * 30,
} as const;
