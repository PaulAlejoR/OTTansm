/**
 * Local Storage Cache - Caché persistente usando localStorage
 */

interface StorageEntry<T> {
  value: T;
  expiry: number;
  createdAt: number;
}

const STORAGE_PREFIX = 'ott_cache_';

class LocalStorageCache {
  private prefix: string;
  private defaultTTL: number;

  constructor(prefix: string = STORAGE_PREFIX, defaultTTL: number = 1000 * 60 * 60) {
    this.prefix = prefix;
    this.defaultTTL = defaultTTL; // 1 hora por defecto
  }

  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /**
   * Verificar si localStorage está disponible
   */
  private isAvailable(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      const testKey = '__storage_test__';
      window.localStorage.setItem(testKey, testKey);
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Obtener un valor del caché
   */
  get<T>(key: string): T | null {
    if (!this.isAvailable()) return null;

    try {
      const item = localStorage.getItem(this.getKey(key));
      if (!item) return null;

      const entry: StorageEntry<T> = JSON.parse(item);

      // Verificar si ha expirado
      if (Date.now() > entry.expiry) {
        this.delete(key);
        return null;
      }

      return entry.value;
    } catch (error) {
      console.error('LocalStorageCache get error:', error);
      return null;
    }
  }

  /**
   * Guardar un valor en el caché
   */
  set<T>(key: string, value: T, ttl?: number): boolean {
    if (!this.isAvailable()) return false;

    try {
      const entry: StorageEntry<T> = {
        value,
        expiry: Date.now() + (ttl || this.defaultTTL),
        createdAt: Date.now(),
      };

      localStorage.setItem(this.getKey(key), JSON.stringify(entry));
      return true;
    } catch (error) {
      console.error('LocalStorageCache set error:', error);
      // Si es error de quota, intentar limpiar espacio
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        this.evictExpired();
        try {
          const entry: StorageEntry<T> = {
            value,
            expiry: Date.now() + (ttl || this.defaultTTL),
            createdAt: Date.now(),
          };
          localStorage.setItem(this.getKey(key), JSON.stringify(entry));
          return true;
        } catch {
          return false;
        }
      }
      return false;
    }
  }

  /**
   * Verificar si existe una clave
   */
  has(key: string): boolean {
    return this.get(key) !== null;
  }

  /**
   * Eliminar una entrada
   */
  delete(key: string): boolean {
    if (!this.isAvailable()) return false;
    try {
      localStorage.removeItem(this.getKey(key));
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Limpiar todas las entradas del caché
   */
  clear(): void {
    if (!this.isAvailable()) return;

    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(this.prefix)) {
        keysToRemove.push(key);
      }
    }

    keysToRemove.forEach((key) => localStorage.removeItem(key));
  }

  /**
   * Invalidar entradas que coincidan con un patrón
   */
  invalidatePattern(pattern: RegExp): number {
    if (!this.isAvailable()) return 0;

    let count = 0;
    const keysToRemove: string[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const fullKey = localStorage.key(i);
      if (fullKey && fullKey.startsWith(this.prefix)) {
        const key = fullKey.slice(this.prefix.length);
        if (pattern.test(key)) {
          keysToRemove.push(fullKey);
        }
      }
    }

    keysToRemove.forEach((key) => {
      localStorage.removeItem(key);
      count++;
    });

    return count;
  }

  /**
   * Eliminar entradas expiradas
   */
  evictExpired(): number {
    if (!this.isAvailable()) return 0;

    const now = Date.now();
    let count = 0;
    const keysToRemove: string[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const fullKey = localStorage.key(i);
      if (fullKey && fullKey.startsWith(this.prefix)) {
        try {
          const item = localStorage.getItem(fullKey);
          if (item) {
            const entry = JSON.parse(item);
            if (now > entry.expiry) {
              keysToRemove.push(fullKey);
            }
          }
        } catch {
          // Si no se puede parsear, eliminar
          keysToRemove.push(fullKey);
        }
      }
    }

    keysToRemove.forEach((key) => {
      localStorage.removeItem(key);
      count++;
    });

    return count;
  }

  /**
   * Obtener todas las claves
   */
  keys(): string[] {
    if (!this.isAvailable()) return [];

    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const fullKey = localStorage.key(i);
      if (fullKey && fullKey.startsWith(this.prefix)) {
        keys.push(fullKey.slice(this.prefix.length));
      }
    }
    return keys;
  }
}

export const localStorageCache = new LocalStorageCache();
export { LocalStorageCache };
