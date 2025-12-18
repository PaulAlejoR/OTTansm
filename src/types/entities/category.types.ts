export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
  bannerUrl?: string;
  color?: string;
  videosCount: number;
  viewsCount: number;
  isActive: boolean;
  isFeatured: boolean;
  parentId?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryWithStats extends Category {
  stats: CategoryStats;
  subcategories?: Category[];
}

export interface CategoryStats {
  totalVideos: number;
  totalViews: number;
  totalStreams: number;
  totalChannels: number;
  averageRating: number;
  trendingScore: number;
  growthRate: number;
}

export interface CreateCategoryDTO {
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
  bannerUrl?: string;
  color?: string;
  parentId?: string;
  order?: number;
  isFeatured?: boolean;
}

export interface UpdateCategoryDTO {
  name?: string;
  slug?: string;
  description?: string;
  iconUrl?: string;
  bannerUrl?: string;
  color?: string;
  parentId?: string;
  order?: number;
  isActive?: boolean;
  isFeatured?: boolean;
}

export interface CategoryFilter {
  isActive?: boolean;
  isFeatured?: boolean;
  parentId?: string | null;
  search?: string;
  sortBy?: 'name' | 'videosCount' | 'viewsCount' | 'order' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}
