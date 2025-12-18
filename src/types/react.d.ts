// React specific type extensions and utilities

import type { ComponentType, ReactNode } from 'react';

// Extended component props with common utilities
export interface BaseProps {
  className?: string;
  children?: ReactNode;
  testId?: string;
}

// Higher-order component type
export type HOC<P = Record<string, never>, IP = P> = (
  Component: ComponentType<P>
) => ComponentType<IP>;

// Render props pattern
export type RenderProp<P = Record<string, never>> = (props: P) => ReactNode;

// Component with ref
export type ComponentWithRef<T, P = Record<string, never>> = ComponentType<
  P & { ref?: React.Ref<T> }
>;

// Polymorphic component (as prop)
export type PolymorphicComponentProp<C extends React.ElementType> = {
  as?: C;
};

export type PolymorphicRef<C extends React.ElementType> = React.ComponentPropsWithRef<C>['ref'];

export type PolymorphicComponentPropsWithRef<
  C extends React.ElementType,
  Props = Record<string, never>,
> = Props &
  PolymorphicComponentProp<C> &
  Omit<React.ComponentPropsWithRef<C>, keyof Props | 'as'> & {
    ref?: PolymorphicRef<C>;
  };

// Custom hooks return types
export type UseStateReturn<T> = [T, React.Dispatch<React.SetStateAction<T>>];

export type UseReducerReturn<S, A> = [S, React.Dispatch<A>];

// Event handler types
export type EventHandler<E = React.SyntheticEvent> = (event: E) => void;
export type ChangeHandler<T = HTMLInputElement> = (event: React.ChangeEvent<T>) => void;
export type ClickHandler<T = HTMLElement> = (event: React.MouseEvent<T>) => void;
export type SubmitHandler = (event: React.FormEvent<HTMLFormElement>) => void;
export type KeyboardHandler<T = HTMLElement> = (event: React.KeyboardEvent<T>) => void;
export type FocusHandler<T = HTMLElement> = (event: React.FocusEvent<T>) => void;

// Form types
export type FormValues = Record<string, unknown>;
export type FormErrors = Record<string, string>;
export type FormTouched = Record<string, boolean>;

// Children types
export type SingleChild = Exclude<ReactNode, ReactNode[]>;
export type MultipleChildren = ReactNode[];

// Slot pattern types
export interface SlotProps {
  children?: ReactNode;
  className?: string;
}

// Component state types
export type ComponentState = 'idle' | 'loading' | 'success' | 'error';

// Async component props
export interface AsyncComponentProps<T> {
  data?: T;
  loading?: boolean;
  error?: Error | string;
  retry?: () => void;
}

// Portal props
export interface PortalProps {
  children: ReactNode;
  container?: Element | DocumentFragment | null;
}

// Context types
export type ContextValue<T> = T | undefined;
export type ContextProviderProps<T> = {
  value: T;
  children: ReactNode;
};

// Compound component pattern
export type CompoundComponent<T, P = Record<string, never>> = ComponentType<P> & T;

// Guard types for React elements
export function isReactElement(value: unknown): value is React.ReactElement {
  return typeof value === 'object' && value !== null && 'type' in value && 'props' in value;
}

export function isReactComponent<P = unknown>(value: unknown): value is ComponentType<P> {
  return typeof value === 'function';
}

// Ref types
export type RefObject<T> = React.RefObject<T>;
export type MutableRefObject<T> = React.MutableRefObject<T>;
export type RefCallback<T> = (instance: T | null) => void;
export type Ref<T> = RefCallback<T> | RefObject<T> | null;

// Memo types
export type MemoComponent<P = Record<string, never>> = React.MemoExoticComponent<ComponentType<P>>;

// Forward ref types
export type ForwardRefComponent<T, P = Record<string, never>> = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<P> & React.RefAttributes<T>
>;

// Lazy component types
export type LazyComponent<P = Record<string, never>> = React.LazyExoticComponent<ComponentType<P>>;

// Suspense fallback
export type SuspenseFallback = NonNullable<React.ReactNode> | null;

// Error boundary types
export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode | ((error: Error, resetError: () => void) => ReactNode);
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  onReset?: () => void;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

// CSS in JS types
export type CSSProperties = React.CSSProperties;

export type StyleObject = {
  [key: string]: CSSProperties | StyleObject;
};

// Animation frame callback
export type AnimationFrameCallback = (time: number) => void;

// Intersection observer types
export interface UseIntersectionObserverOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  enabled?: boolean;
}

// Resize observer types
export interface UseResizeObserverOptions {
  ref: React.RefObject<Element>;
  onResize?: (entry: ResizeObserverEntry) => void;
}

// Media query types
export type MediaQueryCallback = (matches: boolean) => void;

// Clipboard types
export type ClipboardData = string | Blob;

// Focus trap types
export interface FocusTrapOptions {
  enabled?: boolean;
  autoFocus?: boolean;
  restoreFocus?: boolean;
  initialFocus?: HTMLElement | (() => HTMLElement);
}
