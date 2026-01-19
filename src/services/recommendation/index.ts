/**
 * Recommendation Module Exports
 * Punto de entrada para el módulo de recomendaciones
 */

// API Client
export {
  recommendationApi,
  getTrending,
  getSimilarVideos,
  getMyRecommendations,
  generateRecommendations,
  markAsViewed,
  markAsClicked,
  sendFeedback,
  clearMyRecommendations,
  getUserRecommendations,
  generateForUser,
  createRecommendation,
  bulkCreateRecommendations,
  getRecommendationById,
  updateRecommendation,
  deleteRecommendation,
  deleteUserRecommendations,
  getAnalytics,
  cleanupExpired,
  getDiscoveryFeed,
  getCollections,
  getCollectionById,
  getPersonalizationProfile,
  updatePersonalizationPreferences,
  getABTests,
  getABTestById,
} from './recommendation.api';

// API Types
export type {
  IRecommendationVideo,
  IRecommendationEntity,
  ISimilarVideo,
  IRecommendationAnalytics,
  CreateRecommendationDto,
  BulkCreateRecommendationsDto,
  GenerateRecommendationsDto,
  UpdateRecommendationDto,
  RecommendationFeedbackDto,
  UserRecommendationsQueryDto,
  SimilarVideosQueryDto,
  TrendingQueryDto,
} from './recommendation.api';

// Service Utilities
export {
  // Opciones
  ALGORITHM_OPTIONS,
  CONTEXT_OPTIONS,
  TIMEFRAME_OPTIONS,
  getAlgorithmOptions,
  getContextOptions,
  getTimeframeOptions,

  // Algoritmo
  getAlgorithmName,
  getAlgorithmIcon,
  getAlgorithmColor,
  getAlgorithmDescription,

  // Contexto
  getContextName,
  getContextIcon,
  getContextColor,

  // Timeframe
  getTimeframeName,
  getTimeframeIcon,

  // Tipo de recomendación
  getRecommendationTypeName,
  getRecommendationTypeIcon,

  // Interacción
  getInteractionTypeName,
  getInteractionTypeIcon,

  // Layout
  getFeedLayoutName,
  getFeedLayoutIcon,

  // A/B Test
  getABTestStatusName,
  getABTestStatusIcon,
  getABTestStatusColor,

  // Score
  formatScoreAsPercentage,
  getScoreLevel,
  getScoreColor,
  getScoreIcon,

  // Analytics
  calculateCTR,
  calculateViewRate,
  getRecommendationHealth,
  getBestAlgorithm,
  getBestContext,

  // Formato
  formatDuration,
  formatViews,
  formatRelativeTime,

  // Ranking
  getRankChangeIcon,
  getRankChangeColor,
  calculateRankChange,

  // Ordenamiento y filtros
  sortByScore,
  sortByRank,
  filterUnviewed,
  filterActive,
} from './recommendation.service';
