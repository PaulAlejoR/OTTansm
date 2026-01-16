/**
 * useIntersectionObserver Hook
 * Observe element intersection with viewport
 */

import { useEffect, useRef, useState, RefObject } from 'react';

export interface UseIntersectionObserverOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  triggerOnce?: boolean;
}

export interface UseIntersectionObserverReturn {
  ref: RefObject<HTMLDivElement | null>;
  isIntersecting: boolean;
  entry?: IntersectionObserverEntry;
}

/**
 * Hook that observes element intersection
 * @param options - IntersectionObserver options
 * @returns Object with ref to attach and intersection state
 */
export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverReturn {
  const { root = null, rootMargin = '0px', threshold = 0, triggerOnce = false } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const hasTriggered = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || (triggerOnce && hasTriggered.current)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isCurrentlyIntersecting = entry.isIntersecting;
        setIsIntersecting(isCurrentlyIntersecting);
        setEntry(entry);

        if (triggerOnce && isCurrentlyIntersecting) {
          hasTriggered.current = true;
          observer.disconnect();
        }
      },
      { root, rootMargin, threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [root, rootMargin, threshold, triggerOnce]);

  return { ref, isIntersecting, entry };
}

/**
 * Hook for lazy loading with intersection observer
 * @param options - IntersectionObserver options
 * @returns Object with ref and isVisible state
 */
export function useLazyLoad(options?: UseIntersectionObserverOptions) {
  return useIntersectionObserver({ ...options, triggerOnce: true });
}

export default useIntersectionObserver;
