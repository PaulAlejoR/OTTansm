// TypeScript utility types and helpers for the application

// Brand types for type safety
export type Brand<K, T> = K & { __brand: T };

// ID types with branding
export type UserId = Brand<string, 'UserId'>;
export type VideoId = Brand<string, 'VideoId'>;
export type ChannelId = Brand<string, 'ChannelId'>;
export type PlaylistId = Brand<string, 'PlaylistId'>;
export type CategoryId = Brand<string, 'CategoryId'>;
export type StreamId = Brand<string, 'StreamId'>;

// Opaque types
export type Opaque<T, K> = T & { readonly __opaque__: K };

// Nominal types
export type Nominal<T, Name extends string> = T & { readonly __type: Name };

// NewType pattern
export type NewType<T, Name extends string> = T & { readonly [K in Name]: never };

// Result type for error handling
export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

// Option type (like Rust's Option)
export type Option<T> = Some<T> | None;
export type Some<T> = { _tag: 'Some'; value: T };
export type None = { _tag: 'None' };

// Either type
export type Either<L, R> = Left<L> | Right<R>;
export type Left<L> = { _tag: 'Left'; left: L };
export type Right<R> = { _tag: 'Right'; right: R };

// Maybe type
export type Maybe<T> = T | null | undefined;

// Lazy evaluation
export type Lazy<T> = () => T;

// Thunk
export type Thunk<T> = T | (() => T);

// Predicate
export type Predicate<T> = (value: T) => boolean;

// Comparator
export type Comparator<T> = (a: T, b: T) => number;

// Equality
export type Equality<T> = (a: T, b: T) => boolean;

// Lens (functional programming)
export type Lens<S, A> = {
  get: (s: S) => A;
  set: (a: A) => (s: S) => S;
};

// Prism
export type Prism<S, A> = {
  getOption: (s: S) => Option<A>;
  reverseGet: (a: A) => S;
};

// Validator
export type Validator<T> = (value: unknown) => value is T;

// Parser
export type Parser<T> = (input: string) => Result<T, string>;

// Serializer
export type Serializer<T> = {
  serialize: (value: T) => string;
  deserialize: (input: string) => Result<T, string>;
};

// State machine
export type StateMachine<S, E, A> = {
  state: S;
  transition: (event: E) => StateMachine<S, E, A>;
  execute: () => A;
};

// Tagged union helpers
export type TaggedUnion<_Tag extends string, Types extends Record<string, unknown>> = {
  [K in keyof Types]: { _tag: K } & Types[K];
}[keyof Types];

// Extract tag from tagged union
export type ExtractTag<T> = T extends { _tag: infer Tag } ? Tag : never;

// Extract type by tag
export type ExtractByTag<Union, Tag> = Union extends { _tag: Tag } ? Union : never;

// Distributive omit
export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

// Distributive pick
export type DistributivePick<T, K extends PropertyKey> = T extends unknown
  ? Pick<T, K & keyof T>
  : never;

// Merge types (deep)
export type Merge<A, B> = {
  [K in keyof A | keyof B]: K extends keyof B ? B[K] : K extends keyof A ? A[K] : never;
};

// Override properties
export type Override<T, U> = Omit<T, keyof U> & U;

// Exact type
export type Exact<T, Shape> = T extends Shape
  ? Exclude<keyof T, keyof Shape> extends never
    ? T
    : never
  : never;

// Pretty print type (for debugging)
export type Pretty<T> = { [K in keyof T]: T[K] } & {};

// Simplify type
export type Simplify<T> = { [K in keyof T]: T[K] };

// Writable (remove readonly)
export type Writable<T> = { -readonly [P in keyof T]: T[P] };

// Required keys
/* eslint-disable @typescript-eslint/no-empty-object-type */
export type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];
/* eslint-enable @typescript-eslint/no-empty-object-type */

// Optional keys
/* eslint-disable @typescript-eslint/no-empty-object-type */
export type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
}[keyof T];
/* eslint-enable @typescript-eslint/no-empty-object-type */

// Merge all types in array
/* eslint-disable @typescript-eslint/no-empty-object-type */
export type MergeAll<T extends readonly unknown[]> = T extends [infer First, ...infer Rest]
  ? First & MergeAll<Rest>
  : {};
/* eslint-enable @typescript-eslint/no-empty-object-type */

// Type guard builder
export function createTypeGuard<T>(
  predicate: (value: unknown) => boolean
): (value: unknown) => value is T {
  return (value: unknown): value is T => predicate(value);
}

// Assert function
export function assert(condition: boolean, message?: string): asserts condition {
  if (!condition) {
    throw new Error(message ?? 'Assertion failed');
  }
}

// Type assertion
export function assertType<T>(value: unknown): asserts value is T {
  // Runtime type checking would go here
}

// Exhaustive check for switch statements
export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${value}`);
}

// Safe cast
export function cast<T>(value: unknown): T {
  return value as T;
}

// Type predicate helper
export function is<T>(value: unknown): value is T {
  return value !== null && value !== undefined;
}

// Array type utilities
export type Head<T extends readonly unknown[]> = T extends [infer H, ...unknown[]] ? H : never;
export type Tail<T extends readonly unknown[]> = T extends [unknown, ...infer R] ? R : never;
export type Last<T extends readonly unknown[]> = T extends [...unknown[], infer L] ? L : never;
export type Init<T extends readonly unknown[]> = T extends [...infer I, unknown] ? I : never;

// Tuple utilities
export type TupleToUnion<T extends readonly unknown[]> = T[number];
export type UnionToIntersection<U> = (U extends unknown ? (k: U) => void : never) extends (
  k: infer I
) => void
  ? I
  : never;

// Function utilities
export type ReturnTypeAsync<T extends (...args: unknown[]) => Promise<unknown>> = T extends (
  ...args: unknown[]
) => Promise<infer R>
  ? R
  : never;

// Await type
export type Await<T> = T extends Promise<infer U> ? U : T;

// Constructor type
export type Constructor<T = unknown> = new (...args: unknown[]) => T;

// Abstract constructor
export type AbstractConstructor<T = unknown> = abstract new (...args: unknown[]) => T;

// Instance type from constructor
export type InstanceTypeOf<T extends Constructor> = T extends Constructor<infer U> ? U : never;

// Mixin type
export type Mixin<T extends Constructor, U extends Constructor> = Constructor<
  InstanceType<T> & InstanceType<U>
>;

// Path in nested object
export type Path<T, Key extends keyof T = keyof T> = Key extends string
  ? T[Key] extends Record<string, unknown>
    ? `${Key}` | `${Key}.${Path<T[Key], Exclude<keyof T[Key], keyof unknown[]>>}`
    : `${Key}`
  : never;

// PathValue - get type at path
export type PathValue<T, P extends Path<T>> = P extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? Rest extends Path<T[Key]>
      ? PathValue<T[Key], Rest>
      : never
    : never
  : P extends keyof T
    ? T[P]
    : never;

// JSON types
export type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

export type JSONObject = { [key: string]: JSONValue };
export type JSONArray = JSONValue[];

// Serializable type
export type Serializable =
  | string
  | number
  | boolean
  | null
  | undefined
  | Serializable[]
  | { [key: string]: Serializable };

// Non-empty array
export type NonEmptyArray<T> = [T, ...T[]];

// At least one
export type AtLeastOne<T, U = { [K in keyof T]: Pick<T, K> }> = Partial<T> & U[keyof U];

// Exactly one
export type ExactlyOne<T, Keys extends keyof T = keyof T> = Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Record<Exclude<Keys, K>, undefined>>;
  }[Keys];

// Not
export type Not<T extends boolean> = T extends true ? false : true;

// And
export type And<A extends boolean, B extends boolean> = A extends true
  ? B extends true
    ? true
    : false
  : false;

// Or
export type Or<A extends boolean, B extends boolean> = A extends true
  ? true
  : B extends true
    ? true
    : false;
