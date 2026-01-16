/**
 * Browser Cache - Sistema de caché en memoria para el navegador
 * Implementación simple y eficiente con TTL y invalidación por patrones
 */

interface CacheEntry<T> {
  value: T;
  expiry: number;
  createdAt: number;
}

interface CacheOptions {
  maxSize?: number;
  defaultTTL?: number;
  onEvict?: (key: string, value: unknown) => void;
}

class BrowserCache {
  private cache: Map<string, CacheEntry<unknown>>;
  private maxSize: number;
  private defaultTTL: number;
  private onEvict?: (key: string, value: unknown) => void;

  constructor(options: CacheOptions = {}) {
    this.cache = new Map();
    this.maxSize = options.maxSize || 1000;
    this.defaultTTL = options.defaultTTL || 1000 * 60 * 5; // 5 minutos por defecto
    this.onEvict = options.onEvict;
  }

  /**
   * Obtener un valor del caché
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined;

    if (!entry) {
      return null;
    }

    // Verificar si ha expirado
    if (Date.now() > entry.expiry) {
      this.delete(key);
      return null;
    }

    return entry.value;
  }

  /**
   * Guardar un valor en el caché
   */
  set<T>(key: string, value: T, ttl?: number): void {
    // Limpiar entradas expiradas si alcanzamos el tamaño máximo
    if (this.cache.size >= this.maxSize) {
      this.evictExpired();

      // Si aún está lleno, eliminar las entradas más antiguas
      if (this.cache.size >= this.maxSize) {
        this.evictOldest(Math.floor(this.maxSize * 0.2)); // Eliminar 20%
      }
    }

    const entry: CacheEntry<T> = {
      value,
      expiry: Date.now() + (ttl || this.defaultTTL),
      createdAt: Date.now(),
    };

    this.cache.set(key, entry);
  }

  /**
   * Verificar si existe una clave
   */
  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;

    if (Date.now() > entry.expiry) {
      this.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Eliminar una entrada
   */
  delete(key: string): boolean {
    const entry = this.cache.get(key);
    if (entry && this.onEvict) {
      this.onEvict(key, entry.value);
    }
    return this.cache.delete(key);
  }

  /**
   * Limpiar todo el caché
   */
  clear(): void {
    if (this.onEvict) {
      this.cache.forEach((entry, key) => {
        this.onEvict!(key, entry.value);
      });
    }
    this.cache.clear();
  }

  /**
   * Invalidar entradas que coincidan con un patrón
   */
  invalidatePattern(pattern: RegExp): number {
    let count = 0;
    const keysToDelete: string[] = [];

    this.cache.forEach((_, key) => {
      if (pattern.test(key)) {
        keysToDelete.push(key);
      }
    });

    keysToDelete.forEach((key) => {
      this.delete(key);
      count++;
    });

    return count;
  }

  /**
   * Invalidar entradas que empiecen con un prefijo
   */
  invalidatePrefix(prefix: string): number {
    return this.invalidatePattern(new RegExp(`^${prefix}`));
  }

  /**
   * Obtener todas las claves
   */
  keys(): string[] {
    return Array.from(this.cache.keys());
  }

  /**
   * Obtener el tamaño del caché
   */
  size(): number {
    return this.cache.size;
  }

  /**
   * Obtener estadísticas del caché
   */
  stats(): {
    size: number;
    maxSize: number;
    hitRate?: number;
    oldestEntry?: number;
    newestEntry?: number;
  } {
    let oldest = Infinity;
    let newest = 0;

    this.cache.forEach((entry) => {
      if (entry.createdAt < oldest) oldest = entry.createdAt;
      if (entry.createdAt > newest) newest = entry.createdAt;
    });

    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      oldestEntry: oldest === Infinity ? undefined : oldest,
      newestEntry: newest === 0 ? undefined : newest,
    };
  }

  /**
   * Eliminar entradas expiradas
   */
  private evictExpired(): number {
    const now = Date.now();
    let count = 0;
    const keysToDelete: string[] = [];

    this.cache.forEach((entry, key) => {
      if (now > entry.expiry) {
        keysToDelete.push(key);
      }
    });

    keysToDelete.forEach((key) => {
      this.delete(key);
      count++;
    });

    return count;
  }

  /**
   * Eliminar las entradas más antiguas
   */
  private evictOldest(count: number): void {
    const entries = Array.from(this.cache.entries())
      .sort((a, b) => a[1].createdAt - b[1].createdAt)
      .slice(0, count);

    entries.forEach(([key]) => {
      this.delete(key);
    });
  }

  /**
   * Obtener o establecer un valor (útil para caching de funciones)
   */
  async getOrSet<T>(
    key: string,
    factory: () => Promise<T>,
    ttl?: number
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached !== null) {
      return cached;
    }

    const value = await factory();
    this.set(key, value, ttl);
    return value;
  }

  /**
   * Obtener o establecer un valor de forma síncrona
   */
  getOrSetSync<T>(key: string, factory: () => T, ttl?: number): T {
    const cached = this.get<T>(key);
    if (cached !== null) {
      return cached;
    }

    const value = factory();
    this.set(key, value, ttl);
    return value;
  }
}

// Instancia singleton
export const browserCache = new BrowserCache({
  maxSize: 500,
  defaultTTL: 1000 * 60 * 5, // 5 minutos
});

export { BrowserCache };
export type { CacheEntry, CacheOptions };
