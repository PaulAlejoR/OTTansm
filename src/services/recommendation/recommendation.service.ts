/**
 * Recommendation Service
 * Utilidades y formateadores para el sistema de recomendaciones
 */

import {
  RecommendationType,
  TrendingPeriod,
  InteractionType,
  FeedLayout,
  AlgorithmType,
  ABTestStatus,
} from '@/types/recommendation.types';
import type {
  IRecommendationEntity,
  IRecommendationAnalytics,
  ISimilarVideo,
} from './recommendation.api';

// ============================================================================
// CONSTANTES DE ALGORITMOS
// ============================================================================

export const ALGORITHM_OPTIONS = [
  { value: 'collaborative_filtering', label: 'Filtrado Colaborativo', icon: '👥' },
  { value: 'content_based', label: 'Basado en Contenido', icon: '📄' },
  { value: 'hybrid', label: 'Híbrido', icon: '🔄' },
  { value: 'trending', label: 'Tendencias', icon: '📈' },
  { value: 'similar_users', label: 'Usuarios Similares', icon: '👤' },
];

export const CONTEXT_OPTIONS = [
  { value: 'homepage', label: 'Página Principal', icon: '🏠' },
  { value: 'video_page', label: 'Página de Video', icon: '🎬' },
  { value: 'search_results', label: 'Resultados de Búsqueda', icon: '🔍' },
  { value: 'category', label: 'Categoría', icon: '📁' },
  { value: 'channel', label: 'Canal', icon: '📺' },
];

export const TIMEFRAME_OPTIONS = [
  { value: 'day', label: 'Hoy', icon: '📅' },
  { value: 'week', label: 'Esta Semana', icon: '📆' },
  { value: 'month', label: 'Este Mes', icon: '🗓️' },
];

// ============================================================================
// FUNCIONES DE ALGORITMO
// ============================================================================

/**
 * Obtener nombre del algoritmo
 */
export function getAlgorithmName(algorithm: string): string {
  const names: Record<string, string> = {
    collaborative_filtering: 'Filtrado Colaborativo',
    content_based: 'Basado en Contenido',
    hybrid: 'Híbrido',
    trending: 'Tendencias',
    similar_users: 'Usuarios Similares',
    popularity: 'Popularidad',
    recency: 'Recientes',
    diversity: 'Diversidad',
  };
  return names[algorithm] || algorithm;
}

/**
 * Obtener icono del algoritmo
 */
export function getAlgorithmIcon(algorithm: string): string {
  const icons: Record<string, string> = {
    collaborative_filtering: '👥',
    content_based: '📄',
    hybrid: '🔄',
    trending: '📈',
    similar_users: '👤',
    popularity: '⭐',
    recency: '🕐',
    diversity: '🎨',
  };
  return icons[algorithm] || '🤖';
}

/**
 * Obtener color del algoritmo
 */
export function getAlgorithmColor(algorithm: string): string {
  const colors: Record<string, string> = {
    collaborative_filtering: 'blue',
    content_based: 'purple',
    hybrid: 'green',
    trending: 'orange',
    similar_users: 'cyan',
    popularity: 'yellow',
    recency: 'pink',
    diversity: 'indigo',
  };
  return colors[algorithm] || 'gray';
}

/**
 * Obtener descripción del algoritmo
 */
export function getAlgorithmDescription(algorithm: string): string {
  const descriptions: Record<string, string> = {
    collaborative_filtering: 'Basado en usuarios con gustos similares',
    content_based: 'Basado en contenido similar al historial',
    hybrid: 'Combinación de múltiples algoritmos',
    trending: 'Videos populares actualmente',
    similar_users: 'Basado en patrones de usuarios similares',
    popularity: 'Videos más populares',
    recency: 'Videos publicados recientemente',
    diversity: 'Variedad de contenido',
  };
  return descriptions[algorithm] || 'Algoritmo de recomendación';
}

// ============================================================================
// FUNCIONES DE CONTEXTO
// ============================================================================

/**
 * Obtener nombre del contexto
 */
export function getContextName(context: string): string {
  const names: Record<string, string> = {
    homepage: 'Página Principal',
    video_page: 'Página de Video',
    search_results: 'Resultados de Búsqueda',
    category: 'Categoría',
    channel: 'Canal',
  };
  return names[context] || context;
}

/**
 * Obtener icono del contexto
 */
export function getContextIcon(context: string): string {
  const icons: Record<string, string> = {
    homepage: '🏠',
    video_page: '🎬',
    search_results: '🔍',
    category: '📁',
    channel: '📺',
  };
  return icons[context] || '📍';
}

/**
 * Obtener color del contexto
 */
export function getContextColor(context: string): string {
  const colors: Record<string, string> = {
    homepage: 'blue',
    video_page: 'purple',
    search_results: 'green',
    category: 'orange',
    channel: 'cyan',
  };
  return colors[context] || 'gray';
}

// ============================================================================
// FUNCIONES DE TIMEFRAME
// ============================================================================

/**
 * Obtener nombre del timeframe
 */
export function getTimeframeName(timeframe: string): string {
  const names: Record<string, string> = {
    day: 'Hoy',
    week: 'Esta Semana',
    month: 'Este Mes',
    now: 'Ahora',
    today: 'Hoy',
    this_week: 'Esta Semana',
    this_month: 'Este Mes',
  };
  return names[timeframe] || timeframe;
}

/**
 * Obtener icono del timeframe
 */
export function getTimeframeIcon(timeframe: string): string {
  const icons: Record<string, string> = {
    day: '📅',
    week: '📆',
    month: '🗓️',
    now: '⚡',
    today: '📅',
    this_week: '📆',
    this_month: '🗓️',
  };
  return icons[timeframe] || '🕐';
}

// ============================================================================
// FUNCIONES DE TIPO DE RECOMENDACIÓN
// ============================================================================

/**
 * Obtener nombre del tipo de recomendación
 */
export function getRecommendationTypeName(type: RecommendationType | string): string {
  const names: Record<string, string> = {
    personalized: 'Personalizado',
    trending: 'Tendencias',
    popular: 'Popular',
    similar: 'Similar',
    continue_watching: 'Continuar Viendo',
    because_you_watched: 'Porque Viste',
    new_releases: 'Nuevos Lanzamientos',
    top_rated: 'Mejor Valorados',
    category_based: 'Por Categoría',
    channel_based: 'Por Canal',
  };
  return names[type] || type;
}

/**
 * Obtener icono del tipo de recomendación
 */
export function getRecommendationTypeIcon(type: RecommendationType | string): string {
  const icons: Record<string, string> = {
    personalized: '🎯',
    trending: '📈',
    popular: '⭐',
    similar: '🔗',
    continue_watching: '▶️',
    because_you_watched: '💡',
    new_releases: '🆕',
    top_rated: '🏆',
    category_based: '📁',
    channel_based: '📺',
  };
  return icons[type] || '📋';
}

// ============================================================================
// FUNCIONES DE INTERACCIÓN
// ============================================================================

/**
 * Obtener nombre del tipo de interacción
 */
export function getInteractionTypeName(type: InteractionType | string): string {
  const names: Record<string, string> = {
    view: 'Visualización',
    like: 'Me Gusta',
    dislike: 'No Me Gusta',
    comment: 'Comentario',
    share: 'Compartir',
    save: 'Guardar',
    subscribe: 'Suscripción',
    skip: 'Omitir',
    search: 'Búsqueda',
  };
  return names[type] || type;
}

/**
 * Obtener icono del tipo de interacción
 */
export function getInteractionTypeIcon(type: InteractionType | string): string {
  const icons: Record<string, string> = {
    view: '👁️',
    like: '👍',
    dislike: '👎',
    comment: '💬',
    share: '📤',
    save: '💾',
    subscribe: '🔔',
    skip: '⏭️',
    search: '🔍',
  };
  return icons[type] || '📊';
}

// ============================================================================
// FUNCIONES DE LAYOUT
// ============================================================================

/**
 * Obtener nombre del layout
 */
export function getFeedLayoutName(layout: FeedLayout | string): string {
  const names: Record<string, string> = {
    carousel: 'Carrusel',
    grid: 'Cuadrícula',
    list: 'Lista',
    hero: 'Hero',
    featured: 'Destacado',
  };
  return names[layout] || layout;
}

/**
 * Obtener icono del layout
 */
export function getFeedLayoutIcon(layout: FeedLayout | string): string {
  const icons: Record<string, string> = {
    carousel: '🎠',
    grid: '⊞',
    list: '☰',
    hero: '🦸',
    featured: '⭐',
  };
  return icons[layout] || '📐';
}

// ============================================================================
// FUNCIONES DE A/B TEST
// ============================================================================

/**
 * Obtener nombre del estado de A/B Test
 */
export function getABTestStatusName(status: ABTestStatus | string): string {
  const names: Record<string, string> = {
    draft: 'Borrador',
    running: 'Ejecutando',
    paused: 'Pausado',
    completed: 'Completado',
    cancelled: 'Cancelado',
  };
  return names[status] || status;
}

/**
 * Obtener icono del estado de A/B Test
 */
export function getABTestStatusIcon(status: ABTestStatus | string): string {
  const icons: Record<string, string> = {
    draft: '📝',
    running: '▶️',
    paused: '⏸️',
    completed: '✅',
    cancelled: '❌',
  };
  return icons[status] || '🧪';
}

/**
 * Obtener color del estado de A/B Test
 */
export function getABTestStatusColor(status: ABTestStatus | string): string {
  const colors: Record<string, string> = {
    draft: 'gray',
    running: 'green',
    paused: 'yellow',
    completed: 'blue',
    cancelled: 'red',
  };
  return colors[status] || 'gray';
}

// ============================================================================
// FUNCIONES DE SCORE
// ============================================================================

/**
 * Formatear score como porcentaje
 */
export function formatScoreAsPercentage(score: number): string {
  return `${(score * 100).toFixed(1)}%`;
}

/**
 * Obtener nivel de score
 */
export function getScoreLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.8) return 'high';
  if (score >= 0.5) return 'medium';
  return 'low';
}

/**
 * Obtener color del score
 */
export function getScoreColor(score: number): string {
  if (score >= 0.8) return 'green';
  if (score >= 0.6) return 'blue';
  if (score >= 0.4) return 'yellow';
  return 'red';
}

/**
 * Obtener icono del score
 */
export function getScoreIcon(score: number): string {
  if (score >= 0.9) return '🔥';
  if (score >= 0.8) return '⭐';
  if (score >= 0.6) return '👍';
  if (score >= 0.4) return '👌';
  return '📉';
}

// ============================================================================
// FUNCIONES DE ANALYTICS
// ============================================================================

/**
 * Calcular CTR (Click-Through Rate)
 */
export function calculateCTR(clicked: number, total: number): number {
  if (total === 0) return 0;
  return (clicked / total) * 100;
}

/**
 * Calcular View Rate
 */
export function calculateViewRate(viewed: number, total: number): number {
  if (total === 0) return 0;
  return (viewed / total) * 100;
}

/**
 * Obtener estado de salud de las recomendaciones
 */
export function getRecommendationHealth(analytics: IRecommendationAnalytics): {
  status: 'healthy' | 'warning' | 'critical';
  label: string;
  message: string;
} {
  const ctr = analytics.clickThroughRate;
  const viewRate = analytics.viewRate;

  if (ctr >= 5 && viewRate >= 50) {
    return {
      status: 'healthy',
      label: 'Saludable',
      message: 'El sistema de recomendaciones está funcionando correctamente',
    };
  }

  if (ctr >= 2 || viewRate >= 30) {
    return {
      status: 'warning',
      label: 'Atención',
      message: 'El rendimiento de recomendaciones puede mejorar',
    };
  }

  return {
    status: 'critical',
    label: 'Crítico',
    message: 'El sistema de recomendaciones necesita optimización',
  };
}

/**
 * Obtener mejor algoritmo
 */
export function getBestAlgorithm(
  byAlgorithm: Record<string, { count: number; viewRate: number; clickRate: number }>
): { algorithm: string; metrics: { count: number; viewRate: number; clickRate: number } } | null {
  const entries = Object.entries(byAlgorithm);
  if (entries.length === 0) return null;

  const [algorithm, metrics] = entries.reduce((best, current) => {
    const [, bestMetrics] = best;
    const [, currentMetrics] = current;
    return currentMetrics.clickRate > bestMetrics.clickRate ? current : best;
  });

  return { algorithm, metrics };
}

/**
 * Obtener mejor contexto
 */
export function getBestContext(
  byContext: Record<string, { count: number; viewRate: number; clickRate: number }>
): { context: string; metrics: { count: number; viewRate: number; clickRate: number } } | null {
  const entries = Object.entries(byContext);
  if (entries.length === 0) return null;

  const [context, metrics] = entries.reduce((best, current) => {
    const [, bestMetrics] = best;
    const [, currentMetrics] = current;
    return currentMetrics.clickRate > bestMetrics.clickRate ? current : best;
  });

  return { context, metrics };
}

// ============================================================================
// FUNCIONES DE FORMATO
// ============================================================================

/**
 * Formatear duración de video
 */
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Formatear vistas
 */
export function formatViews(views: number): string {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
}

/**
 * Formatear fecha relativa
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 30) return date.toLocaleDateString('es-ES');
  if (diffDays > 0) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return 'Ahora';
}

// ============================================================================
// FUNCIONES DE RANKING
// ============================================================================

/**
 * Obtener icono de cambio de ranking
 */
export function getRankChangeIcon(change?: 'up' | 'down' | 'new' | 'same'): string {
  const icons: Record<string, string> = {
    up: '🔼',
    down: '🔽',
    new: '🆕',
    same: '➖',
  };
  return icons[change || 'same'] || '➖';
}

/**
 * Obtener color de cambio de ranking
 */
export function getRankChangeColor(change?: 'up' | 'down' | 'new' | 'same'): string {
  const colors: Record<string, string> = {
    up: 'green',
    down: 'red',
    new: 'blue',
    same: 'gray',
  };
  return colors[change || 'same'] || 'gray';
}

/**
 * Calcular cambio de ranking
 */
export function calculateRankChange(
  currentRank: number,
  previousRank?: number
): { direction: 'up' | 'down' | 'new' | 'same'; positions: number } {
  if (previousRank === undefined) {
    return { direction: 'new', positions: 0 };
  }
  if (currentRank < previousRank) {
    return { direction: 'up', positions: previousRank - currentRank };
  }
  if (currentRank > previousRank) {
    return { direction: 'down', positions: currentRank - previousRank };
  }
  return { direction: 'same', positions: 0 };
}

// ============================================================================
// FUNCIONES DE ORDENAMIENTO
// ============================================================================

/**
 * Ordenar recomendaciones por score
 */
export function sortByScore(
  recommendations: IRecommendationEntity[],
  order: 'asc' | 'desc' = 'desc'
): IRecommendationEntity[] {
  return [...recommendations].sort((a, b) => {
    return order === 'desc' ? b.score - a.score : a.score - b.score;
  });
}

/**
 * Ordenar recomendaciones por rank
 */
export function sortByRank(
  recommendations: IRecommendationEntity[],
  order: 'asc' | 'desc' = 'asc'
): IRecommendationEntity[] {
  return [...recommendations].sort((a, b) => {
    const rankA = a.rank || Infinity;
    const rankB = b.rank || Infinity;
    return order === 'asc' ? rankA - rankB : rankB - rankA;
  });
}

/**
 * Filtrar recomendaciones no vistas
 */
export function filterUnviewed(recommendations: IRecommendationEntity[]): IRecommendationEntity[] {
  return recommendations.filter((rec) => !rec.isViewed);
}

/**
 * Filtrar recomendaciones no expiradas
 */
export function filterActive(recommendations: IRecommendationEntity[]): IRecommendationEntity[] {
  const now = new Date();
  return recommendations.filter((rec) => {
    if (!rec.expiresAt) return true;
    return new Date(rec.expiresAt) > now;
  });
}

// ============================================================================
// EXPORT DE OPCIONES
// ============================================================================

export function getAlgorithmOptions() {
  return ALGORITHM_OPTIONS;
}

export function getContextOptions() {
  return CONTEXT_OPTIONS;
}

export function getTimeframeOptions() {
  return TIMEFRAME_OPTIONS;
}
