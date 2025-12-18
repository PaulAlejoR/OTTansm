// Common types used across the application

export interface ID {
  id: string;
}

export interface Timestamps {
  createdAt: string;
  updatedAt: string;
}

export interface SoftDelete {
  deletedAt?: string;
  isDeleted: boolean;
}

export interface Metadata {
  [key: string]: unknown;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  coordinates?: Coordinates;
}

export interface GenericDateRange {
  startDate: string;
  endDate: string;
}

export interface TimeRange {
  startTime: string;
  endTime: string;
}

export interface Price {
  amount: number;
  currency: string;
  formatted?: string;
}

export interface Image {
  id: string;
  url: string;
  alt?: string;
  width?: number;
  height?: number;
  format?: string;
  size?: number;
}

export interface File {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface Link {
  text: string;
  url: string;
  external?: boolean;
  newTab?: boolean;
}

export interface Breadcrumb {
  label: string;
  href: string;
  active?: boolean;
}

export interface Option<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
  icon?: string;
  description?: string;
}

export interface GenericSelectOption extends Option {
  group?: string;
}

export interface TreeNode<T = unknown> {
  id: string;
  label: string;
  data?: T;
  children?: TreeNode<T>[];
  expanded?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

export interface Tab {
  id: string;
  label: string;
  icon?: string;
  badge?: number;
  disabled?: boolean;
  content?: React.ReactNode;
}

export interface ActionItem {
  id: string;
  label: string;
  icon?: string;
  action: () => void;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
export type SortOrder = 'asc' | 'desc';
export type Alignment = 'left' | 'center' | 'right';
export type GenericPlacement = 'top' | 'right' | 'bottom' | 'left';
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type ButtonType = 'button' | 'submit' | 'reset';

export interface LoadingState {
  isLoading: boolean;
  loadingMessage?: string;
}

export interface ErrorState {
  hasError: boolean;
  error?: Error | string;
  errorCode?: string;
}

export interface AsyncState<T = unknown> extends LoadingState, ErrorState {
  data?: T;
  status: Status;
}

export interface ModalState {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  action?: ActionItem;
}

export interface GenericSearchResult<T = unknown> {
  query: string;
  results: T[];
  total: number;
  took: number;
  suggestions?: string[];
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  altitudeAccuracy?: number;
  heading?: number;
  speed?: number;
}

export interface Device {
  type: 'desktop' | 'tablet' | 'mobile';
  os: string;
  browser: string;
  version: string;
  userAgent: string;
}

export interface Session {
  id: string;
  userId: string;
  device: Device;
  ipAddress: string;
  location?: GeoLocation;
  startedAt: string;
  lastActivityAt: string;
  expiresAt: string;
}

export interface Cache<T = unknown> {
  key: string;
  value: T;
  expiresAt?: string;
  tags?: string[];
}

export interface RateLimit {
  limit: number;
  remaining: number;
  reset: string;
  retryAfter?: number;
}

export interface ApiMeta {
  requestId: string;
  timestamp: string;
  version: string;
  rateLimit?: RateLimit;
}

export interface WebSocketMessage<T = unknown> {
  type: string;
  data: T;
  timestamp: string;
  id?: string;
}
