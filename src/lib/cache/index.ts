/**
 * Cache - Exportaciones principales del sistema de caché
 */

// Browser cache (memoria)
export { browserCache, BrowserCache, type CacheEntry, type CacheOptions } from './browser-cache';

// Local storage cache (persistente)
export { localStorageCache, LocalStorageCache } from './local-storage';

// Session storage cache (sesión)
export { sessionStorageCache, SessionStorageCache } from './session-storage';

// Estrategias de caché
export {
  hybridCache,
  withCache,
  createPersistentQueryFn,
  type CacheStrategy,
} from './strategies';

// Claves y TTLs
export { CACHE_KEYS, CACHE_TTL } from './cache-keys';

// Re-exportar browserCache como 'cache' para compatibilidad
export { browserCache as cache } from './browser-cache';

/**
 * Interfaz unificada de caché para usar en servicios
 */
export interface CacheInterface {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T, ttl?: number): void;
  has(key: string): boolean;
  delete(key: string): boolean;
  clear(): void;
  invalidatePattern(pattern: RegExp): number;
}
