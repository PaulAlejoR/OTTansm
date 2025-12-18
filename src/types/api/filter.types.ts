// Filter Types for API requests

export interface BaseFilter {
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
  page?: number;
  pageSize?: number;
}

export interface DateFilter {
  startDate?: string;
  endDate?: string;
  dateField?: string;
}

export interface RangeFilter<T = number> {
  min?: T;
  max?: T;
}

export interface MultiSelectFilter {
  values: string[];
  operator?: 'in' | 'notIn' | 'all';
}

export interface TextFilter {
  value: string;
  matchMode?: 'contains' | 'startsWith' | 'endsWith' | 'equals' | 'regex';
  caseSensitive?: boolean;
}

export interface NumberFilter extends RangeFilter<number> {
  equals?: number;
  greaterThan?: number;
  lessThan?: number;
}

export interface BooleanFilter {
  value: boolean;
}

export interface FilterGroup {
  operator: 'AND' | 'OR';
  filters: FilterCondition[];
}

export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value: unknown;
}

export enum FilterOperator {
  EQUALS = 'equals',
  NOT_EQUALS = 'notEquals',
  GREATER_THAN = 'greaterThan',
  GREATER_THAN_OR_EQUAL = 'greaterThanOrEqual',
  LESS_THAN = 'lessThan',
  LESS_THAN_OR_EQUAL = 'lessThanOrEqual',
  IN = 'in',
  NOT_IN = 'notIn',
  CONTAINS = 'contains',
  STARTS_WITH = 'startsWith',
  ENDS_WITH = 'endsWith',
  IS_NULL = 'isNull',
  IS_NOT_NULL = 'isNotNull',
  BETWEEN = 'between',
}

export interface AdvancedFilter extends BaseFilter {
  filters?: FilterCondition[];
  groups?: FilterGroup[];
}

export interface FilterMetadata {
  field: string;
  type: 'text' | 'number' | 'boolean' | 'date' | 'select' | 'multiselect';
  label: string;
  options?: FilterOption[];
  defaultValue?: unknown;
  operators?: FilterOperator[];
}

export interface FilterOption {
  label: string;
  value: string | number | boolean;
  count?: number;
}

export interface SavedFilter {
  id: string;
  name: string;
  description?: string;
  filter: AdvancedFilter;
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FilterPreset {
  id: string;
  name: string;
  icon?: string;
  filter: Partial<BaseFilter>;
}

export type FilterValue =
  | string
  | number
  | boolean
  | string[]
  | number[]
  | DateFilter
  | RangeFilter;

export type FilterState = Record<string, FilterValue>;
