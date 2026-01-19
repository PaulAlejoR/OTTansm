/**
 * EPG Module Exports
 * Electronic Program Guide - Guía Electrónica de Programas
 */

// API exports - use api namespace to avoid conflicts
import * as epgApi from './epg.api';
export { epgApi };

// Service exports - use service namespace to avoid conflicts  
import * as epgService from './epg.service';
export { epgService };

// Re-export CACHE_TTL directly for backwards compatibility
export { CACHE_TTL } from './epg.service';

// Re-export types from types file (they don't conflict)
export type * from '@/types/epg.types';

// Default exports
export { default as epgApiDefault } from './epg.api';
export { default as epgServiceDefault } from './epg.service';
