/**
 * Throttle Utility
 */

type AnyFunction = (...args: unknown[]) => unknown;

/**
 * Crea una función con throttle
 */
export function throttle<T extends AnyFunction>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Throttle con trailing call
 */
export function throttleWithTrailing<T extends AnyFunction>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  let lastArgs: Parameters<T> | null = null;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
        if (lastArgs) {
          func.apply(this, lastArgs);
          lastArgs = null;
        }
      }, limit);
    } else {
      lastArgs = args;
    }
  };
}

/**
 * Hook-friendly throttle con cleanup
 */
export function createThrottle(limit: number) {
  let inThrottle = false;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return {
    run<T extends AnyFunction>(func: T, ...args: Parameters<T>): boolean {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        timeoutId = setTimeout(() => {
          inThrottle = false;
        }, limit);
        return true;
      }
      return false;
    },
    cancel(): void {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      inThrottle = false;
    },
  };
}
