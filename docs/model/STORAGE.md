# Storage Module

Módulo de almacenamiento de archivos para la plataforma OTT. Proporciona una abstracción unificada para múltiples proveedores de almacenamiento (AWS S3, Cloudinary, Local), con soporte para upload/download de archivos, URLs firmadas, operaciones en lote y estadísticas de uso.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [Storage Providers](#storage-providers)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### IStorageFile

```typescript
interface IStorageFile {
  id: string;
  userId?: string | null;
  filename: string;
  originalFilename: string;
  mimeType: string;
  fileSize: bigint;
  storageProvider: StorageProvider;
  storagePath: string;
  storageUrl: string;
  storageBucket?: string | null;
  fileType: FileType;
  category?: string | null;
  relatedType?: string | null;
  relatedId?: string | null;
  metadata: Record<string, any>;
  fileHash?: string | null;
  status: FileStatus;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
```

### IStorageFileWithRelations

```typescript
interface IStorageFileWithRelations extends IStorageFile {
  user?: {
    id: string;
    username: string;
    email: string;
    avatarUrl?: string | null;
  } | null;
}
```

### IMulterFile

```typescript
interface IMulterFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
  stream?: Readable;
  destination?: string;
  filename?: string;
  path?: string;
}
```

### IUploadOptions

```typescript
interface IUploadOptions {
  filename?: string;
  mimeType?: string;
  folder?: string;
  isPublic?: boolean;
  metadata?: Record<string, any>;
  maxSize?: number;
  allowedMimeTypes?: string[];
}
```

### IUploadResult

```typescript
interface IUploadResult {
  filename: string;
  originalFilename: string;
  mimeType: string;
  fileSize: number;
  storagePath: string;
  storageUrl: string;
  storageBucket?: string;
  fileHash?: string;
  metadata?: Record<string, any>;
}
```

### IMultipleUploadResult

```typescript
interface IMultipleUploadResult {
  successful: IUploadResult[];
  failed: {
    filename: string;
    error: string;
  }[];
}
```

### IStorageProvider

```typescript
interface IStorageProvider {
  upload(
    file: Buffer | NodeJS.ReadableStream,
    path: string,
    options?: IUploadOptions,
  ): Promise<IUploadResult>;

  download(path: string): Promise<Buffer>;

  delete(path: string): Promise<boolean>;

  exists(path: string): Promise<boolean>;

  getUrl(path: string, expiresIn?: number): Promise<string>;

  getSignedUrl(path: string, expiresIn?: number): Promise<ISignedUrl>;

  copy(sourcePath: string, destinationPath: string): Promise<IUploadResult>;

  move(sourcePath: string, destinationPath: string): Promise<IUploadResult>;
}
```

### IPaginatedStorageFiles

```typescript
interface IPaginatedStorageFiles<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
```

### IStorageStats

```typescript
interface IStorageStats {
  totalFiles: number;
  totalSize: bigint;
  filesByType: {
    type: FileType;
    count: number;
    size: bigint;
  }[];
  filesByProvider: {
    provider: StorageProvider;
    count: number;
    size: bigint;
  }[];
  filesByStatus: {
    status: FileStatus;
    count: number;
  }[];
}
```

### IUserStorageStats

```typescript
interface IUserStorageStats {
  userId: string;
  totalFiles: number;
  totalSize: bigint;
  usedQuota: bigint;
  quotaLimit: bigint;
  quotaPercentage: number;
}
```

### ISignedUrl

```typescript
interface ISignedUrl {
  url: string;
  expiresAt: Date;
  fields?: Record<string, string>; // Para POST uploads
}
```

### ISignedUrlOptions

```typescript
interface ISignedUrlOptions {
  expiresIn?: number;              // Segundos
  contentType?: string;
  contentDisposition?: string;
  metadata?: Record<string, string>;
}
```

### IFileValidationResult

```typescript
interface IFileValidationResult {
  isValid: boolean;
  errors: string[];
  mimeType?: string;
  fileSize?: number;
  fileHash?: string;
}
```

### IImageProcessingOptions

```typescript
interface IImageProcessingOptions {
  resize?: {
    width?: number;
    height?: number;
    fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  };
  format?: 'jpeg' | 'png' | 'webp' | 'avif';
  quality?: number;
}
```

### IVideoProcessingOptions

```typescript
interface IVideoProcessingOptions {
  transcode?: boolean;
  resolution?: string;
  bitrate?: number;
  format?: string;
}
```

---

## Enums

### StorageProvider

| Valor | Descripción |
|-------|-------------|
| `S3` | Amazon Web Services S3 |
| `CLOUDINARY` | Cloudinary CDN |
| `LOCAL` | Almacenamiento local |

### FileType

| Valor | Descripción |
|-------|-------------|
| `IMAGE` | Imágenes (jpg, png, gif, etc.) |
| `VIDEO` | Videos (mp4, mkv, etc.) |
| `AUDIO` | Audio (mp3, wav, etc.) |
| `DOCUMENT` | Documentos (pdf, doc, etc.) |
| `OTHER` | Otros tipos de archivo |

### FileStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING` | Pendiente de procesamiento |
| `PROCESSING` | En procesamiento |
| `ACTIVE` | Activo y disponible |
| `INACTIVE` | Inactivo |
| `DELETED` | Eliminado (soft delete) |
| `ERROR` | Error en procesamiento |

---

## DTOs

### UploadFileDto

```typescript
class UploadFileDto {
  @IsOptional()
  @IsEnum(FileType)
  fileType?: FileType;             // Tipo de archivo

  @IsOptional()
  @IsString()
  @MaxLength(50)
  category?: string;               // Categoría

  @IsOptional()
  @IsString()
  @MaxLength(500)
  folder?: string;                 // Carpeta destino

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;            // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // ID de entidad relacionada

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;              // Acceso público

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;  // Metadata adicional

  @IsOptional()
  @IsEnum(StorageProvider)
  storageProvider?: StorageProvider; // Proveedor de storage
}
```

### BulkUploadDto

```typescript
class BulkUploadDto {
  @IsOptional()
  @IsEnum(FileType)
  fileType?: FileType;             // Tipo de archivos

  @IsOptional()
  @IsString()
  @MaxLength(50)
  category?: string;               // Categoría

  @IsOptional()
  @IsString()
  @MaxLength(500)
  folder?: string;                 // Carpeta destino

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;            // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // ID de entidad relacionada

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;              // Acceso público

  @IsOptional()
  @IsEnum(StorageProvider)
  storageProvider?: StorageProvider; // Proveedor de storage
}
```

### GenerateSignedUrlDto

```typescript
class GenerateSignedUrlDto {
  @IsString()
  @MaxLength(255)
  filename: string;                // Nombre del archivo

  @IsString()
  @MaxLength(100)
  mimeType: string;                // Tipo MIME

  @IsOptional()
  @IsNumber()
  @Min(0)
  fileSize?: number;               // Tamaño en bytes

  @IsOptional()
  @IsEnum(FileType)
  fileType?: FileType;             // Tipo de archivo

  @IsOptional()
  @IsString()
  @MaxLength(500)
  folder?: string;                 // Carpeta destino

  @IsOptional()
  @IsNumber()
  @Min(60)
  @Max(86400)
  expiresIn?: number;              // Expiración en segundos (default: 3600)

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;            // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // ID de entidad relacionada

  @IsOptional()
  @IsEnum(StorageProvider)
  storageProvider?: StorageProvider; // Proveedor de storage
}
```

### UpdateStorageFileDto

```typescript
class UpdateStorageFileDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  category?: string;               // Categoría

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;            // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // ID de entidad relacionada

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;  // Metadata adicional
}
```

### UpdateFileStatusDto

```typescript
class UpdateFileStatusDto {
  @IsEnum(FileStatus)
  status: FileStatus;              // Nuevo estado
}
```

### MoveFileDto

```typescript
class MoveFileDto {
  @IsString()
  @MaxLength(500)
  destinationPath: string;         // Ruta destino

  @IsOptional()
  @IsString()
  @MaxLength(255)
  newFilename?: string;            // Nuevo nombre (opcional)
}
```

### CopyFileDto

```typescript
class CopyFileDto {
  @IsString()
  @MaxLength(500)
  destinationPath: string;         // Ruta destino

  @IsOptional()
  @IsString()
  @MaxLength(255)
  newFilename?: string;            // Nuevo nombre (opcional)

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;            // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // ID de entidad relacionada
}
```

### StorageQueryDto

```typescript
class StorageQueryDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number = 1;               // Página (default: 1)

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 20;             // Límite (default: 20)

  @IsOptional()
  @IsString()
  sortBy?: string = 'createdAt';   // Ordenar por (default: createdAt)

  @IsOptional()
  @IsEnum(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc'; // Orden (default: desc)

  @IsOptional()
  @IsEnum(FileType)
  fileType?: FileType;             // Filtrar por tipo

  @IsOptional()
  @IsEnum(FileStatus)
  status?: FileStatus;             // Filtrar por estado

  @IsOptional()
  @IsEnum(StorageProvider)
  storageProvider?: StorageProvider; // Filtrar por proveedor

  @IsOptional()
  @IsString()
  category?: string;               // Filtrar por categoría

  @IsOptional()
  @IsString()
  relatedType?: string;            // Filtrar por tipo relacionado

  @IsOptional()
  @IsUUID()
  relatedId?: string;              // Filtrar por ID relacionado

  @IsOptional()
  @IsUUID()
  userId?: string;                 // Filtrar por usuario

  @IsOptional()
  @IsString()
  search?: string;                 // Buscar en filename

  @IsOptional()
  @IsString()
  mimeType?: string;               // Filtrar por MIME type

  @IsOptional()
  @IsNumber()
  @Min(0)
  minSize?: number;                // Tamaño mínimo en bytes

  @IsOptional()
  @IsNumber()
  @Min(0)
  maxSize?: number;                // Tamaño máximo en bytes

  @IsOptional()
  @IsDateString()
  createdAfter?: string;           // Creados después de

  @IsOptional()
  @IsDateString()
  createdBefore?: string;          // Creados antes de

  @IsOptional()
  @IsBoolean()
  includeDeleted?: boolean = false; // Incluir eliminados

  @IsOptional()
  @IsBoolean()
  includeUser?: boolean = false;   // Incluir relación usuario
}
```

### StorageStatsQueryDto

```typescript
class StorageStatsQueryDto {
  @IsOptional()
  @IsUUID()
  userId?: string;                 // Filtrar por usuario

  @IsOptional()
  @IsEnum(StorageProvider)
  storageProvider?: StorageProvider; // Filtrar por proveedor

  @IsOptional()
  @IsDateString()
  startDate?: string;              // Fecha inicio

  @IsOptional()
  @IsDateString()
  endDate?: string;                // Fecha fin

  @IsOptional()
  @IsEnum(['day', 'week', 'month'])
  groupBy?: 'day' | 'week' | 'month'; // Agrupar por período
}
```

---

## Endpoints REST

### Upload Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/storage/upload` | Subir un archivo | User |
| `POST` | `/storage/upload/multiple` | Subir múltiples archivos (max 10) | User |
| `POST` | `/storage/upload/signed-url` | Generar URL firmada para upload directo | User |

### CRUD Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/storage` | Listar archivos con filtros y paginación | User |
| `GET` | `/storage/my-files` | Obtener mis archivos | User |
| `GET` | `/storage/:id` | Obtener archivo por ID | User |
| `PUT` | `/storage/:id` | Actualizar metadata del archivo | Owner |
| `PUT` | `/storage/:id/status` | Actualizar estado del archivo | Owner |
| `DELETE` | `/storage/:id` | Eliminar archivo (soft delete) | Owner |
| `DELETE` | `/storage/:id/permanent` | Eliminar permanentemente | Admin |

### Download & Access Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/storage/:id/download` | Descargar archivo | User |
| `GET` | `/storage/:id/signed-url` | Obtener URL firmada de acceso | User |

### File Operations Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/storage/:id/copy` | Copiar archivo | Owner |
| `POST` | `/storage/:id/move` | Mover archivo | Owner |

### Statistics Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/storage/stats` | Estadísticas globales | Admin |
| `GET` | `/storage/my-stats` | Mis estadísticas de uso | User |

### Bulk Operations Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `DELETE` | `/storage/bulk` | Eliminar múltiples archivos | User |
| `POST` | `/storage/cleanup` | Limpiar archivos huérfanos | Admin |

---

## Storage Providers

### AWS S3

Servicio de almacenamiento en la nube de Amazon.

**Características:**
- Almacenamiento ilimitado escalable
- Alta disponibilidad y durabilidad
- Soporte para CDN (CloudFront)
- URLs firmadas para acceso temporal
- ACL (Access Control Lists)

**Configuración:**
```typescript
{
  storage: {
    s3: {
      region: 'us-east-1',
      bucket: 'my-ott-bucket',
      accessKeyId: 'AKIAXXXXXXXXXXXXXXXX',
      secretAccessKey: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      cdnUrl: 'https://cdn.example.com' // opcional
    }
  }
}
```

**Operaciones soportadas:**
- `upload()` - Subir archivo con ACL público/privado
- `download()` - Descargar archivo
- `delete()` - Eliminar archivo
- `exists()` - Verificar existencia
- `getUrl()` - Obtener URL pública
- `getSignedUrl()` - Generar URL firmada para descarga
- `getSignedUploadUrl()` - Generar URL firmada para upload directo
- `copy()` - Copiar archivo
- `move()` - Mover archivo

---

### Cloudinary

Servicio de gestión de medios con transformaciones en tiempo real.

**Características:**
- Optimización automática de imágenes
- Transformaciones en tiempo real
- Soporte para video
- CDN global integrado
- URLs firmadas

**Configuración:**
```typescript
{
  storage: {
    cloudinary: {
      cloudName: 'my-cloud',
      apiKey: 'xxxxxxxxxxxx',
      apiSecret: 'xxxxxxxxxxxxxxxxxxxxxxxx'
    }
  }
}
```

**Operaciones soportadas:**
- `upload()` - Subir con resource_type automático
- `download()` - Descargar archivo
- `delete()` - Eliminar recurso
- `exists()` - Verificar existencia
- `getUrl()` - Obtener URL segura
- `getSignedUrl()` - URL firmada autenticada
- `getSignedUploadUrl()` - URL para upload directo
- `copy()` - Copiar recurso
- `move()` - Mover/renombrar recurso

**Resource Types:**
- `image` - Para imágenes
- `video` - Para videos
- `raw` - Para otros archivos
- `auto` - Detección automática

---

### Local Storage

Almacenamiento en el sistema de archivos local.

**Características:**
- Sin dependencias externas
- Ideal para desarrollo
- Bajo costo
- Sin URLs firmadas reales

**Configuración:**
```typescript
{
  storage: {
    local: {
      basePath: './uploads',
      baseUrl: 'http://localhost:3000/uploads'
    }
  }
}
```

**Operaciones soportadas:**
- `upload()` - Guardar archivo en disco
- `download()` - Leer archivo de disco
- `delete()` - Eliminar archivo
- `exists()` - Verificar existencia
- `getUrl()` - Obtener URL local
- `getSignedUrl()` - URL simple (sin firma real)
- `copy()` - Copiar archivo
- `move()` - Mover archivo
- `listFiles()` - Listar archivos en directorio
- `getFileStats()` - Obtener stats del archivo
- `cleanupEmptyDirectories()` - Limpiar directorios vacíos

---

## Ejemplos de Uso

### Subir un Archivo

```bash
curl -X POST http://localhost:3000/storage/upload \
  -H "Authorization: Bearer {token}" \
  -F "file=@/path/to/image.jpg" \
  -F "fileType=IMAGE" \
  -F "category=thumbnails" \
  -F "folder=videos/thumbnails" \
  -F "relatedType=video" \
  -F "relatedId=video-uuid" \
  -F "isPublic=true" \
  -F "storageProvider=S3"
```

**Respuesta:**
```json
{
  "id": "file-uuid",
  "userId": "user-uuid",
  "filename": "abc123_image.jpg",
  "originalFilename": "image.jpg",
  "mimeType": "image/jpeg",
  "fileSize": 245678,
  "storageProvider": "S3",
  "storagePath": "videos/thumbnails/abc123_image.jpg",
  "storageUrl": "https://cdn.example.com/videos/thumbnails/abc123_image.jpg",
  "storageBucket": "my-ott-bucket",
  "fileType": "IMAGE",
  "category": "thumbnails",
  "relatedType": "video",
  "relatedId": "video-uuid",
  "status": "ACTIVE",
  "createdAt": "2026-01-15T10:00:00Z"
}
```

### Subir Múltiples Archivos

```bash
curl -X POST http://localhost:3000/storage/upload/multiple \
  -H "Authorization: Bearer {token}" \
  -F "files=@/path/to/image1.jpg" \
  -F "files=@/path/to/image2.jpg" \
  -F "files=@/path/to/image3.jpg" \
  -F "fileType=IMAGE" \
  -F "folder=gallery" \
  -F "isPublic=true"
```

**Respuesta:**
```json
{
  "successful": [
    {
      "filename": "abc123_image1.jpg",
      "originalFilename": "image1.jpg",
      "mimeType": "image/jpeg",
      "fileSize": 123456,
      "storagePath": "gallery/abc123_image1.jpg",
      "storageUrl": "https://cdn.example.com/gallery/abc123_image1.jpg"
    },
    {
      "filename": "def456_image2.jpg",
      "originalFilename": "image2.jpg",
      "mimeType": "image/jpeg",
      "fileSize": 234567,
      "storagePath": "gallery/def456_image2.jpg",
      "storageUrl": "https://cdn.example.com/gallery/def456_image2.jpg"
    }
  ],
  "failed": [
    {
      "filename": "image3.jpg",
      "error": "File size exceeds maximum allowed (10MB)"
    }
  ]
}
```

### Generar URL Firmada para Upload Directo

```bash
curl -X POST http://localhost:3000/storage/upload/signed-url \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "filename": "large-video.mp4",
    "mimeType": "video/mp4",
    "fileSize": 524288000,
    "fileType": "VIDEO",
    "folder": "videos/uploads",
    "expiresIn": 3600,
    "storageProvider": "S3"
  }'
```

**Respuesta:**
```json
{
  "url": "https://my-bucket.s3.amazonaws.com/videos/uploads/abc123_large-video.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...",
  "expiresAt": "2026-01-15T11:00:00Z",
  "fields": {
    "Content-Type": "video/mp4"
  }
}
```

### Listar Archivos con Filtros

```bash
curl -X GET "http://localhost:3000/storage?fileType=IMAGE&status=ACTIVE&category=thumbnails&page=1&limit=20&sortBy=createdAt&sortOrder=desc" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "file-uuid-1",
      "filename": "thumbnail1.jpg",
      "originalFilename": "my-thumbnail.jpg",
      "mimeType": "image/jpeg",
      "fileSize": 45678,
      "storageProvider": "S3",
      "storageUrl": "https://cdn.example.com/thumbnails/thumbnail1.jpg",
      "fileType": "IMAGE",
      "category": "thumbnails",
      "status": "ACTIVE",
      "createdAt": "2026-01-15T10:00:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

### Descargar Archivo

```bash
curl -X GET http://localhost:3000/storage/{fileId}/download \
  -H "Authorization: Bearer {token}" \
  --output downloaded-file.jpg
```

### Obtener URL Firmada de Acceso

```bash
curl -X GET "http://localhost:3000/storage/{fileId}/signed-url?expiresIn=7200" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "url": "https://my-bucket.s3.amazonaws.com/path/to/file.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&...",
  "expiresAt": "2026-01-15T12:00:00Z"
}
```

### Copiar Archivo

```bash
curl -X POST http://localhost:3000/storage/{fileId}/copy \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "destinationPath": "backups/thumbnails",
    "newFilename": "thumbnail-backup.jpg",
    "relatedType": "backup",
    "relatedId": "backup-uuid"
  }'
```

**Respuesta:**
```json
{
  "id": "new-file-uuid",
  "filename": "thumbnail-backup.jpg",
  "storagePath": "backups/thumbnails/thumbnail-backup.jpg",
  "storageUrl": "https://cdn.example.com/backups/thumbnails/thumbnail-backup.jpg",
  "createdAt": "2026-01-15T10:30:00Z"
}
```

### Mover Archivo

```bash
curl -X POST http://localhost:3000/storage/{fileId}/move \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "destinationPath": "archive/2026/01",
    "newFilename": "archived-file.jpg"
  }'
```

**Respuesta:**
```json
{
  "id": "file-uuid",
  "filename": "archived-file.jpg",
  "storagePath": "archive/2026/01/archived-file.jpg",
  "storageUrl": "https://cdn.example.com/archive/2026/01/archived-file.jpg",
  "updatedAt": "2026-01-15T10:30:00Z"
}
```

### Obtener Estadísticas Globales (Admin)

```bash
curl -X GET "http://localhost:3000/storage/stats?startDate=2026-01-01&endDate=2026-01-31&groupBy=day" \
  -H "Authorization: Bearer {admin-token}"
```

**Respuesta:**
```json
{
  "totalFiles": 15420,
  "totalSize": 52428800000,
  "filesByType": [
    { "type": "IMAGE", "count": 8500, "size": 4294967296 },
    { "type": "VIDEO", "count": 3200, "size": 42949672960 },
    { "type": "AUDIO", "count": 2100, "size": 2147483648 },
    { "type": "DOCUMENT", "count": 1620, "size": 1073741824 }
  ],
  "filesByProvider": [
    { "provider": "S3", "count": 12000, "size": 47185920000 },
    { "provider": "CLOUDINARY", "count": 3420, "size": 5242880000 }
  ],
  "filesByStatus": [
    { "status": "ACTIVE", "count": 14500 },
    { "status": "PROCESSING", "count": 120 },
    { "status": "PENDING", "count": 300 },
    { "status": "DELETED", "count": 500 }
  ]
}
```

### Obtener Mis Estadísticas

```bash
curl -X GET http://localhost:3000/storage/my-stats \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "userId": "user-uuid",
  "totalFiles": 245,
  "totalSize": 1073741824,
  "usedQuota": 1073741824,
  "quotaLimit": 10737418240,
  "quotaPercentage": 10.0
}
```

### Eliminar Múltiples Archivos

```bash
curl -X DELETE http://localhost:3000/storage/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "ids": [
      "file-uuid-1",
      "file-uuid-2",
      "file-uuid-3"
    ]
  }'
```

---

## Diagrama de Flujo

### Flujo de Upload

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           FLUJO DE UPLOAD                                    │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Cliente   │     │ StorageService  │     │ StorageProvider │
└──────┬──────┘     └────────┬────────┘     └────────┬────────┘
       │                     │                       │
       │  POST /upload       │                       │
       │  [file, dto]        │                       │
       ├────────────────────►│                       │
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Validar File  │               │
       │             │ - Size        │               │
       │             │ - MIME Type   │               │
       │             │ - Extension   │               │
       │             └───────┬───────┘               │
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Generar Hash  │               │
       │             │ (deduplicación)│               │
       │             └───────┬───────┘               │
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Seleccionar   │               │
       │             │ Provider      │               │
       │             └───────┬───────┘               │
       │                     │                       │
       │                     │  upload(buffer, path) │
       │                     ├──────────────────────►│
       │                     │                       │
       │                     │              ┌────────▼────────┐
       │                     │              │  Subir a S3/    │
       │                     │              │  Cloudinary/    │
       │                     │              │  Local          │
       │                     │              └────────┬────────┘
       │                     │                       │
       │                     │   IUploadResult       │
       │                     │◄──────────────────────┤
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Guardar en DB │               │
       │             │ StorageFile   │               │
       │             └───────┬───────┘               │
       │                     │                       │
       │   IStorageFile      │                       │
       │◄────────────────────┤                       │
       │                     │                       │
```

### Flujo de Upload Directo (Signed URL)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FLUJO DE UPLOAD DIRECTO                                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Cliente   │     │    Backend      │     │   S3/Cloud      │
└──────┬──────┘     └────────┬────────┘     └────────┬────────┘
       │                     │                       │
       │  1. POST /upload/   │                       │
       │     signed-url      │                       │
       │  {filename, mime}   │                       │
       ├────────────────────►│                       │
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Generar URL   │               │
       │             │ Firmada       │               │
       │             └───────┬───────┘               │
       │                     │                       │
       │  2. { url, fields,  │                       │
       │     expiresAt }     │                       │
       │◄────────────────────┤                       │
       │                     │                       │
       │                                             │
       │  3. PUT {signed-url}                        │
       │     [file binary]                           │
       ├────────────────────────────────────────────►│
       │                                             │
       │                                    ┌────────▼────────┐
       │                                    │ Guardar archivo │
       │                                    │ directamente    │
       │                                    └────────┬────────┘
       │                                             │
       │  4. 200 OK                                  │
       │◄────────────────────────────────────────────┤
       │                     │                       │
       │  5. POST /storage/  │                       │
       │     confirm-upload  │                       │
       │  {path, metadata}   │                       │
       ├────────────────────►│                       │
       │                     │                       │
       │             ┌───────▼───────┐               │
       │             │ Crear registro│               │
       │             │ en DB         │               │
       │             └───────┬───────┘               │
       │                     │                       │
       │  6. IStorageFile    │                       │
       │◄────────────────────┤                       │
       │                     │                       │
```

### Arquitectura de Storage Providers

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA STORAGE PROVIDERS                            │
└─────────────────────────────────────────────────────────────────────────────┘

                         ┌─────────────────────┐
                         │   StorageService    │
                         │  (Abstracción)      │
                         └──────────┬──────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
           ┌────────────────┐ ┌────────────────┐ ┌────────────────┐
           │ S3StorageService│ │CloudinaryService│ │LocalStorageService│
           │                │ │                │ │                │
           │  Implements    │ │  Implements    │ │  Implements    │
           │  IStorageProvider│ │  IStorageProvider│ │  IStorageProvider│
           └────────┬───────┘ └────────┬───────┘ └────────┬───────┘
                    │                  │                  │
                    ▼                  ▼                  ▼
           ┌────────────────┐ ┌────────────────┐ ┌────────────────┐
           │   AWS S3       │ │   Cloudinary   │ │  File System   │
           │                │ │      CDN       │ │    Local       │
           │  • Buckets     │ │                │ │                │
           │  • Objects     │ │  • Resources   │ │  • Directories │
           │  • ACLs        │ │  • Transform   │ │  • Files       │
           │  • CDN (CF)    │ │  • Optimize    │ │                │
           └────────────────┘ └────────────────┘ └────────────────┘
```

---

## Configuración

### Variables de Entorno

```bash
# Storage Provider (S3 | CLOUDINARY | LOCAL)
STORAGE_DEFAULT_PROVIDER=S3

# AWS S3
STORAGE_S3_REGION=us-east-1
STORAGE_S3_BUCKET=my-ott-bucket
STORAGE_S3_ACCESS_KEY_ID=AKIAXXXXXXXXXXXXXXXX
STORAGE_S3_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STORAGE_S3_CDN_URL=https://cdn.example.com

# Cloudinary
STORAGE_CLOUDINARY_CLOUD_NAME=my-cloud
STORAGE_CLOUDINARY_API_KEY=xxxxxxxxxxxx
STORAGE_CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# Local Storage
STORAGE_LOCAL_BASE_PATH=./uploads
STORAGE_LOCAL_BASE_URL=http://localhost:3000/uploads

# Limits
STORAGE_MAX_FILE_SIZE=104857600      # 100MB
STORAGE_ALLOWED_MIME_TYPES=image/*,video/*,audio/*,application/pdf
STORAGE_USER_QUOTA=10737418240       # 10GB
```

### Límites por Tipo de Archivo

| Tipo | Extensiones | Tamaño Máximo |
|------|-------------|---------------|
| IMAGE | jpg, jpeg, png, gif, webp, avif, svg | 10 MB |
| VIDEO | mp4, mkv, avi, mov, webm | 2 GB |
| AUDIO | mp3, wav, ogg, flac, aac | 100 MB |
| DOCUMENT | pdf, doc, docx, xls, xlsx | 50 MB |
| OTHER | * | 10 MB |

---

## Notas Técnicas

### Deduplicación

El sistema calcula un hash SHA-256 de cada archivo para evitar duplicados:

```typescript
const hash = crypto.createHash('sha256').update(buffer).digest('hex');
```

### MIME Type Detection

Se valida el MIME type tanto por extensión como por magic bytes:

```typescript
// Validación por extension
const mimeFromExt = mime.lookup(filename);

// Validación por magic bytes
const fileType = await FileType.fromBuffer(buffer);
```

### Integración con Otros Módulos

- **Video Module**: Almacenamiento de videos y thumbnails
- **User Module**: Avatares de usuario
- **Channel Module**: Logos y banners de canales
- **Thumbnail Module**: Generación y almacenamiento de thumbnails
- **Transcoding Module**: Archivos de video transcodificados
- **Media Processing Module**: Archivos procesados

### Quotas de Usuario

Cada usuario tiene una cuota de almacenamiento:

```typescript
const DEFAULT_QUOTA = 10 * 1024 * 1024 * 1024; // 10 GB
const PREMIUM_QUOTA = 100 * 1024 * 1024 * 1024; // 100 GB
```

### Cleanup de Archivos Huérfanos

El endpoint `/storage/cleanup` elimina:
- Archivos sin registro en la base de datos
- Archivos marcados como `DELETED` hace más de 30 días
- Directorios vacíos (solo Local Storage)
