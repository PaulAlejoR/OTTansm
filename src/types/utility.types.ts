// Advanced utility types

/**
 * Make specific properties required
 */
export type RequireField<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Make specific properties optional
 */
export type OptionalField<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make all properties nullable
 */
export type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

/**
 * Deep partial - makes all nested properties optional
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Deep readonly - makes all nested properties readonly
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/**
 * Extract keys of a certain type
 */
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

/**
 * Get the type of array elements
 */
export type ArrayElement<T> = T extends (infer U)[] ? U : never;

/**
 * Get the return type of a promise
 */
export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

/**
 * Make properties mutable
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Get function parameter types
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParametersType<T extends (...args: any[]) => any> = T extends (...args: infer P) => any
  ? P
  : never;

/**
 * Get constructor parameter types
 */
export type ConstructorParameters<T extends new (...args: unknown[]) => unknown> = T extends new (
  ...args: infer P
) => unknown
  ? P
  : never;

/**
 * Create a type with a subset of properties
 */
export type PickByValue<T, V> = Pick<T, KeysOfType<T, V>>;

/**
 * Exclude keys with certain value types
 */
export type OmitByValue<T, V> = Omit<T, KeysOfType<T, V>>;

/**
 * Stringify all values
 */
export type Stringify<T> = {
  [K in keyof T]: string;
};

/**
 * Make all properties required and non-nullable
 */
export type NonNullableRequired<T> = {
  [P in keyof T]-?: NonNullable<T[P]>;
};

/**
 * Flatten nested object to single level
 */
export type Flatten<T> = T extends object
  ? { [K in keyof T]: T[K] extends object ? Flatten<T[K]> : T[K] }
  : T;

/**
 * Extract required properties
 */
export type RequiredKeys<T> = {
  [K in keyof T]-?: Record<string, never> extends Pick<T, K> ? never : K;
}[keyof T];

/**
 * Extract optional properties
 */
export type OptionalKeys<T> = {
  [K in keyof T]-?: Record<string, never> extends Pick<T, K> ? K : never;
}[keyof T];

/**
 * Value of an object
 */
export type ValueOf<T> = T[keyof T];

/**
 * Entries of an object
 */
export type Entries<T> = {
  [K in keyof T]: [K, T[K]];
}[keyof T][];

/**
 * Create a union from object values
 */
export type UnionFromValues<T> = T[keyof T];

/**
 * Create type from tuple
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TupleToObject<T extends readonly any[]> = {
  [K in T[number]]: K;
};

/**
 * Async function type
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AsyncFunction<T = void> = (...args: any[]) => Promise<T>;

/**
 * Generic callback
 */
export type Callback<T = void> = (value: T) => void;

/**
 * Event handler
 */
export type EventHandler<E = Event> = (event: E) => void;

/**
 * Predicate function
 */
export type Predicate<T> = (value: T) => boolean;

/**
 * Comparator function
 */
export type Comparator<T> = (a: T, b: T) => number;

/**
 * Mapper function
 */
export type Mapper<T, U> = (value: T) => U;

/**
 * Reducer function
 */
export type Reducer<T, U> = (accumulator: U, currentValue: T) => U;
