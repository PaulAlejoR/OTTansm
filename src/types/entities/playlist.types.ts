export interface Playlist {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  userId: string;
  userName: string;
  userAvatar: string;
  videoCount: number;
  totalDuration: number;
  totalViews: number;
  isPublic: boolean;
  isCollaborative: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PlaylistWithVideos extends Playlist {
  videos: PlaylistVideo[];
  collaborators?: PlaylistCollaborator[];
}

export interface PlaylistVideo {
  id: string;
  playlistId: string;
  videoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: number;
  views: number;
  channelName: string;
  position: number;
  addedAt: string;
  addedBy: string;
}

export interface PlaylistCollaborator {
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  permission: PlaylistPermission;
  addedAt: string;
}

export enum PlaylistPermission {
  VIEW = 'view',
  EDIT = 'edit',
  ADMIN = 'admin',
}

export interface CreatePlaylistDTO {
  title: string;
  description: string;
  thumbnailUrl?: string;
  isPublic?: boolean;
  isCollaborative?: boolean;
  tags?: string[];
}

export interface UpdatePlaylistDTO {
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  isPublic?: boolean;
  isCollaborative?: boolean;
  tags?: string[];
}

export interface AddVideoToPlaylistDTO {
  videoId: string;
  position?: number;
}

export interface ReorderPlaylistDTO {
  videoId: string;
  newPosition: number;
}

export interface PlaylistFilter {
  userId?: string;
  isPublic?: boolean;
  search?: string;
  tags?: string[];
  sortBy?: 'title' | 'videoCount' | 'views' | 'createdAt' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface PlaylistStats {
  totalPlaylists: number;
  totalVideos: number;
  totalViews: number;
  averageVideosPerPlaylist: number;
  mostViewedPlaylists: Playlist[];
}
