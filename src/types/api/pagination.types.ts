// Pagination Types

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  firstPage: number;
  lastPage: number;
}

export interface PaginatedData<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface CursorPaginationParams {
  cursor?: string;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface CursorPaginationMeta {
  nextCursor?: string;
  previousCursor?: string;
  hasNext: boolean;
  hasPrevious: boolean;
  limit: number;
}

export interface CursorPaginatedData<T> {
  data: T[];
  meta: CursorPaginationMeta;
}

export interface OffsetPaginationParams {
  offset: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface OffsetPaginationMeta {
  offset: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface OffsetPaginatedData<T> {
  data: T[];
  meta: OffsetPaginationMeta;
}

export interface InfiniteScrollParams {
  page: number;
  pageSize: number;
}

export interface InfiniteScrollData<T> {
  items: T[];
  nextPage?: number;
  hasMore: boolean;
  total: number;
}

export interface PaginationControls {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
  changePageSize: (size: number) => void;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  isLoading: boolean;
}

export type PaginationType = 'offset' | 'cursor' | 'page';

export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_PAGE = 1;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number];
