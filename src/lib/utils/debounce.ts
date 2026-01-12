/**
 * Debounce Utility
 */

type AnyFunction = (...args: unknown[]) => unknown;

/**
 * Crea una función con debounce
 */
export function debounce<T extends AnyFunction>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

/**
 * Crea una función con debounce que retorna una promesa
 */
export function debounceAsync<T extends AnyFunction>(
  func: T,
  wait: number
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>): Promise<ReturnType<T>> {
    return new Promise((resolve) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        resolve(func.apply(this, args) as ReturnType<T>);
      }, wait);
    });
  };
}

/**
 * Hook-friendly debounce con cleanup
 */
export function createDebounce(wait: number) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return {
    run<T extends AnyFunction>(func: T, ...args: Parameters<T>): void {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        func(...args);
      }, wait);
    },
    cancel(): void {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },
  };
}
