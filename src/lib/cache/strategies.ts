/**
 * Cache Strategies - Estrategias de caché combinadas
 */

import { browserCache } from './browser-cache';
import { localStorageCache } from './local-storage';
import { sessionStorageCache } from './session-storage';
import { CACHE_TTL } from './cache-keys';

export type CacheStrategy = 'memory' | 'local' | 'session' | 'hybrid';

interface CacheStrategyOptions {
  strategy?: CacheStrategy;
  ttl?: number;
  persistToLocal?: boolean;
}

/**
 * Caché con estrategia híbrida (memoria + persistente)
 */
class HybridCache {
  /**
   * Obtener valor usando estrategia especificada
   */
  get<T>(key: string, options: CacheStrategyOptions = {}): T | null {
    const { strategy = 'hybrid' } = options;

    switch (strategy) {
      case 'memory':
        return browserCache.get<T>(key);

      case 'local':
        return localStorageCache.get<T>(key);

      case 'session':
        return sessionStorageCache.get<T>(key);

      case 'hybrid':
      default: {
        // Primero buscar en memoria (más rápido)
        const memoryValue = browserCache.get<T>(key);
        if (memoryValue !== null) {
          return memoryValue;
        }

        // Si no está en memoria, buscar en localStorage
        const localValue = localStorageCache.get<T>(key);
        if (localValue !== null) {
          // Restaurar a memoria para acceso rápido
          browserCache.set(key, localValue, options.ttl);
          return localValue;
        }

        return null;
      }
    }
  }

  /**
   * Guardar valor usando estrategia especificada
   */
  set<T>(key: string, value: T, options: CacheStrategyOptions = {}): void {
    const { strategy = 'hybrid', ttl, persistToLocal = false } = options;

    switch (strategy) {
      case 'memory':
        browserCache.set(key, value, ttl);
        break;

      case 'local':
        localStorageCache.set(key, value, ttl);
        break;

      case 'session':
        sessionStorageCache.set(key, value, ttl);
        break;

      case 'hybrid':
      default:
        // Siempre guardar en memoria
        browserCache.set(key, value, ttl);

        // Opcionalmente persistir a localStorage
        if (persistToLocal) {
          localStorageCache.set(key, value, ttl);
        }
        break;
    }
  }

  /**
   * Verificar si existe una clave
   */
  has(key: string, strategy: CacheStrategy = 'hybrid'): boolean {
    switch (strategy) {
      case 'memory':
        return browserCache.has(key);
      case 'local':
        return localStorageCache.has(key);
      case 'session':
        return sessionStorageCache.has(key);
      case 'hybrid':
      default:
        return browserCache.has(key) || localStorageCache.has(key);
    }
  }

  /**
   * Eliminar una entrada
   */
  delete(key: string, strategy: CacheStrategy = 'hybrid'): void {
    switch (strategy) {
      case 'memory':
        browserCache.delete(key);
        break;
      case 'local':
        localStorageCache.delete(key);
        break;
      case 'session':
        sessionStorageCache.delete(key);
        break;
      case 'hybrid':
      default:
        browserCache.delete(key);
        localStorageCache.delete(key);
        break;
    }
  }

  /**
   * Limpiar todo el caché
   */
  clear(strategy: CacheStrategy = 'hybrid'): void {
    switch (strategy) {
      case 'memory':
        browserCache.clear();
        break;
      case 'local':
        localStorageCache.clear();
        break;
      case 'session':
        sessionStorageCache.clear();
        break;
      case 'hybrid':
      default:
        browserCache.clear();
        localStorageCache.clear();
        break;
    }
  }

  /**
   * Invalidar por patrón
   */
  invalidatePattern(pattern: RegExp, strategy: CacheStrategy = 'hybrid'): number {
    let count = 0;

    switch (strategy) {
      case 'memory':
        count = browserCache.invalidatePattern(pattern);
        break;
      case 'local':
        count = localStorageCache.invalidatePattern(pattern);
        break;
      case 'session':
        count = sessionStorageCache.invalidatePattern(pattern);
        break;
      case 'hybrid':
      default:
        count = browserCache.invalidatePattern(pattern);
        count += localStorageCache.invalidatePattern(pattern);
        break;
    }

    return count;
  }
}

export const hybridCache = new HybridCache();

/**
 * Decorador para funciones con caché automático
 */
export function withCache<T>(
  fn: () => Promise<T>,
  key: string,
  options: CacheStrategyOptions = {}
): () => Promise<T> {
  return async () => {
    const cached = hybridCache.get<T>(key, options);
    if (cached !== null) {
      return cached;
    }

    const result = await fn();
    hybridCache.set(key, result, options);
    return result;
  };
}

/**
 * Wrapper para React Query con caché persistente
 */
export function createPersistentQueryFn<T>(
  queryFn: () => Promise<T>,
  cacheKey: string,
  ttl: number = CACHE_TTL.MEDIUM
): () => Promise<T> {
  return async () => {
    // Intentar obtener del caché local primero
    const cached = localStorageCache.get<T>(cacheKey);
    if (cached !== null) {
      return cached;
    }

    // Si no está en caché, ejecutar query
    const result = await queryFn();

    // Guardar en caché local
    localStorageCache.set(cacheKey, result, ttl);

    return result;
  };
}
