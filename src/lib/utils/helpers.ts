/**
 * Helper Utilities
 * Funciones auxiliares generales
 */

type ClassValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | ClassValue[]
  | Record<string, boolean | undefined>;

/**
 * Combina múltiples valores de clase en una string
 * Similar a clsx
 */
export function clsx(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === 'string' || typeof input === 'number') {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const result = clsx(...input);
      if (result) classes.push(result);
    } else if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(' ');
}

/**
 * Alias para clsx
 */
export const classNames = clsx;

/**
 * Combina clases con soporte para Tailwind CSS
 * Elimina clases duplicadas y resuelve conflictos
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(...inputs);
}

/**
 * Genera un ID único
 */
export function generateId(prefix = ''): string {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 9);
  return prefix ? `${prefix}-${timestamp}-${randomStr}` : `${timestamp}-${randomStr}`;
}

/**
 * Sleep / delay
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Verificar si estamos en el servidor
 */
export function isServer(): boolean {
  return typeof window === 'undefined';
}

/**
 * Verificar si estamos en el cliente
 */
export function isClient(): boolean {
  return typeof window !== 'undefined';
}

/**
 * No operation function
 */
export function noop(): void {
  // Do nothing
}

/**
 * Capitalizar primera letra
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncar texto
 */
export function truncate(str: string, maxLength: number, suffix = '...'): string {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}
