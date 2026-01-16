/**
 * Search Service Module
 * Exports all search-related functionality
 */

// Types
export * from './search.types';

// API
export * from './search.api';

// Service
export { 
  SearchService, 
  getSearchService, 
  createSearchService 
} from './search.service';

// Mappers
export * from './search.mappers';
