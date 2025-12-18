# API Data Types - Backend Implementation Guide

Este documento proporciona la estructura de datos exacta que el backend debe implementar para
mantener compatibilidad con el frontend.

## 📦 Estructura de DTOs

### Base Types

```typescript
// src/dtos/common.dto.ts
export interface PaginationQuery {
  page?: number; // Default: 1
  pageSize?: number; // Default: 20, Max: 100
}

export interface PaginatedData<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}
```

### Auth DTOs

```typescript
// src/dtos/auth/register.dto.ts
export interface RegisterDto {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  acceptTerms: boolean;
}

export interface RegisterResponseDto {
  user: UserDto;
  tokens: AuthTokensDto;
}

// src/dtos/auth/login.dto.ts
export interface LoginDto {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponseDto {
  user: UserDto;
  tokens: AuthTokensDto;
  requiresTwoFactor?: boolean;
}

// src/dtos/auth/tokens.dto.ts
export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds
}
```

### User DTOs

```typescript
// src/dtos/user/user.dto.ts
export interface UserDto {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  ADMIN = 'admin',
  CREATOR = 'creator',
  USER = 'user',
  MODERATOR = 'moderator',
  GUEST = 'guest',
}

// src/dtos/user/update-profile.dto.ts
export interface UpdateProfileDto {
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
  avatar?: Express.Multer.File;
  banner?: Express.Multer.File;
  location?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}
```

### Video DTOs

```typescript
// src/dtos/video/video.dto.ts
export interface VideoDto {
  id: string;
  title: string;
  description?: string;
  url: string;
  thumbnail: string;
  duration: number;
  views: number;
  likes: number;
  dislikes: number;
  channelId: string;
  categoryId: string;
  tags: string[];
  privacy: VideoPrivacy;
  status: VideoStatus;
  quality: VideoQuality;
  uploadedAt: Date;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum VideoPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  SUBSCRIBERS = 'subscribers',
}

export enum VideoStatus {
  UPLOADING = 'uploading',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
  DELETED = 'deleted',
}

// src/dtos/video/upload-video.dto.ts
export interface UploadVideoDto {
  file: Express.Multer.File;
  title: string;
  description?: string;
  categoryId: string;
  tags: string[];
  privacy: VideoPrivacy;
  thumbnail?: Express.Multer.File;
  monetization?: {
    enabled: boolean;
    adsEnabled?: boolean;
  };
}

// src/dtos/video/update-video.dto.ts
export interface UpdateVideoDto {
  title?: string;
  description?: string;
  categoryId?: string;
  tags?: string[];
  privacy?: VideoPrivacy;
  thumbnail?: Express.Multer.File;
}

// src/dtos/video/video-filter.dto.ts
export interface VideoFilterDto extends PaginationQuery {
  channelId?: string;
  categoryId?: string;
  tags?: string[];
  privacy?: VideoPrivacy[];
  minViews?: number;
  maxViews?: number;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'most_viewed' | 'trending';
}
```

### Channel DTOs

```typescript
// src/dtos/channel/channel.dto.ts
export interface ChannelDto {
  id: string;
  name: string;
  handle: string;
  description?: string;
  logo?: string;
  banner?: string;
  userId: string;
  subscribersCount: number;
  videosCount: number;
  totalViews: number;
  categoryId: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// src/dtos/channel/create-channel.dto.ts
export interface CreateChannelDto {
  name: string;
  handle: string;
  description?: string;
  categoryId: string;
  logo?: Express.Multer.File;
  banner?: Express.Multer.File;
  country?: string;
}

// src/dtos/channel/update-channel.dto.ts
export interface UpdateChannelDto {
  name?: string;
  description?: string;
  categoryId?: string;
  logo?: Express.Multer.File;
  banner?: Express.Multer.File;
  links?: Array<{
    title: string;
    url: string;
  }>;
}
```

### Comment DTOs

```typescript
// src/dtos/comment/comment.dto.ts
export interface CommentDto {
  id: string;
  content: string;
  videoId: string;
  userId: string;
  parentCommentId?: string;
  likesCount: number;
  repliesCount: number;
  status: CommentStatus;
  isPinned: boolean;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum CommentStatus {
  PUBLISHED = 'published',
  PENDING = 'pending',
  HELD_FOR_REVIEW = 'held_for_review',
  REJECTED = 'rejected',
  DELETED = 'deleted',
}

// src/dtos/comment/create-comment.dto.ts
export interface CreateCommentDto {
  videoId: string;
  content: string;
  parentCommentId?: string;
}

// src/dtos/comment/update-comment.dto.ts
export interface UpdateCommentDto {
  content: string;
}
```

### Stream DTOs

```typescript
// src/dtos/stream/stream.dto.ts
export interface StreamDto {
  id: string;
  title: string;
  description?: string;
  streamUrl: string;
  thumbnail?: string;
  channelId: string;
  categoryId: string;
  status: StreamStatus;
  viewersCount: number;
  startedAt?: Date;
  endedAt?: Date;
  scheduledFor?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum StreamStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  ENDED = 'ended',
  CANCELLED = 'cancelled',
}

// src/dtos/stream/setup-stream.dto.ts
export interface SetupStreamDto {
  title: string;
  description?: string;
  categoryId: string;
  tags: string[];
  thumbnail?: Express.Multer.File;
  privacy: 'public' | 'unlisted' | 'private' | 'subscribers';
  chatEnabled?: boolean;
  scheduledFor?: Date;
}

// src/dtos/stream/chat-message.dto.ts
export interface ChatMessageDto {
  id: string;
  streamId: string;
  userId: string;
  message: string;
  isSuperChat: boolean;
  amount?: number;
  createdAt: Date;
}
```

### Playlist DTOs

```typescript
// src/dtos/playlist/playlist.dto.ts
export interface PlaylistDto {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  userId: string;
  privacy: PlaylistPrivacy;
  videosCount: number;
  totalDuration: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum PlaylistPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
}

// src/dtos/playlist/create-playlist.dto.ts
export interface CreatePlaylistDto {
  title: string;
  description?: string;
  privacy: PlaylistPrivacy;
  thumbnail?: Express.Multer.File;
  videoIds?: string[];
}

// src/dtos/playlist/add-video.dto.ts
export interface AddVideoToPlaylistDto {
  videoId: string;
  position?: number;
  note?: string;
}
```

## 🔄 Database Models

### User Model

```typescript
// models/User.ts
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string; // hashed

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  avatar?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Video, (video) => video.user)
  videos: Video[];

  @OneToMany(() => Channel, (channel) => channel.user)
  channels: Channel[];
}
```

### Video Model

```typescript
// models/Video.ts
@Entity('videos')
export class Video {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column()
  url: string;

  @Column()
  thumbnail: string;

  @Column({ type: 'integer', default: 0 })
  duration: number;

  @Column({ type: 'integer', default: 0 })
  views: number;

  @Column({ type: 'integer', default: 0 })
  likes: number;

  @Column({ type: 'integer', default: 0 })
  dislikes: number;

  @Column('uuid')
  channelId: string;

  @Column()
  categoryId: string;

  @Column('simple-array')
  tags: string[];

  @Column({
    type: 'enum',
    enum: VideoPrivacy,
    default: VideoPrivacy.PUBLIC,
  })
  privacy: VideoPrivacy;

  @Column({
    type: 'enum',
    enum: VideoStatus,
    default: VideoStatus.PROCESSING,
  })
  status: VideoStatus;

  @Column()
  quality: string;

  @Column()
  uploadedAt: Date;

  @Column({ nullable: true })
  publishedAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Channel, (channel) => channel.videos)
  @JoinColumn({ name: 'channelId' })
  channel: Channel;

  @OneToMany(() => Comment, (comment) => comment.video)
  comments: Comment[];
}
```

## 🛡️ Validation with class-validator

```typescript
// src/dtos/auth/register.dto.ts
import { IsEmail, IsString, MinLength, MaxLength, Matches, IsBoolean } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsString()
  @MinLength(3, { message: 'El username debe tener al menos 3 caracteres' })
  @MaxLength(30, { message: 'El username no puede superar los 30 caracteres' })
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'Solo letras, números y guiones bajos' })
  username: string;

  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(/[a-z]/, { message: 'Debe contener al menos una letra minúscula' })
  @Matches(/[A-Z]/, { message: 'Debe contener al menos una letra mayúscula' })
  @Matches(/[0-9]/, { message: 'Debe contener al menos un número' })
  @Matches(/[@$!%*?&]/, { message: 'Debe contener al menos un carácter especial' })
  password: string;

  @IsString()
  confirmPassword: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsBoolean()
  acceptTerms: boolean;
}
```

## 📡 API Response Format

```typescript
// src/utils/response.util.ts
export class ResponseUtil {
  static success<T>(data: T): ApiResponse<T> {
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  static error(
    code: string,
    message: string,
    statusCode: number,
    details?: unknown
  ): ApiResponse<never> {
    return {
      success: false,
      error: {
        code,
        message,
        details,
      },
      timestamp: new Date().toISOString(),
    };
  }

  static paginated<T>(
    data: T[],
    page: number,
    pageSize: number,
    totalItems: number
  ): PaginatedData<T> {
    const totalPages = Math.ceil(totalItems / pageSize);

    return {
      data,
      pagination: {
        page,
        pageSize,
        totalItems,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }
}
```

## 🔒 Authentication Middleware

```typescript
// src/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json(ResponseUtil.error('UNAUTHORIZED', 'Access token missing', 401));
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json(ResponseUtil.error('UNAUTHORIZED', 'Invalid token', 401));
  }
};
```

---

## 📚 Implementación Completa en NestJS

```typescript
// src/videos/videos.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { VideosService } from './videos.service';
import { UploadVideoDto, UpdateVideoDto, VideoFilterDto } from './dto';

@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  @Get()
  async findAll(@Query() filterDto: VideoFilterDto) {
    return this.videosService.findAll(filterDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.videosService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() uploadVideoDto: UploadVideoDto) {
    return this.videosService.create(uploadVideoDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(@Param('id') id: string, @Body() updateVideoDto: UpdateVideoDto) {
    return this.videosService.update(id, updateVideoDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string) {
    return this.videosService.remove(id);
  }
}
```

---

**Esta estructura debe ser replicada en el backend para mantener compatibilidad total con el
frontend.**
