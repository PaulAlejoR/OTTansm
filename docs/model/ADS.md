# Módulo de Publicidad (Ads)

Este documento describe el sistema completo de publicidad de la plataforma OTT, incluyendo gestión de anuncios, campañas, targeting, analytics y monetización.

## Índice

- [Modelos de Datos](#modelos-de-datos)
- [Endpoints de Anuncios](#endpoints-de-anuncios)
- [Endpoints de Campañas](#endpoints-de-campañas)
- [Endpoints de Analytics](#endpoints-de-analytics)
- [Endpoints de Targeting y Revenue](#endpoints-de-targeting-y-revenue)
- [DTOs](#dtos)
- [Enums](#enums)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Modelos de Datos

### Ad (Anuncio)

| Campo           | Tipo           | Descripción                                      |
| --------------- | -------------- | ------------------------------------------------ |
| id              | UUID           | Identificador único del anuncio                  |
| title           | String         | Título del anuncio                               |
| description     | String?        | Descripción del anuncio                          |
| adType          | AdType         | Tipo de anuncio (video, banner, overlay, etc.)   |
| videoUrl        | String?        | URL del video del anuncio                        |
| imageUrl        | String?        | URL de la imagen del anuncio                     |
| clickUrl        | String         | URL de destino al hacer clic                     |
| durationSeconds | Int?           | Duración del anuncio en segundos                 |
| targetingRules  | Json?          | Reglas de targeting en formato JSON              |
| budget          | Float?         | Presupuesto total del anuncio                    |
| cpc             | Float?         | Costo por clic                                   |
| cpm             | Float?         | Costo por mil impresiones                        |
| status          | AdStatus       | Estado del anuncio (draft, active, paused, etc.) |
| startsAt        | DateTime?      | Fecha de inicio del anuncio                      |
| endsAt          | DateTime?      | Fecha de finalización del anuncio                |
| impressions     | Int            | Número total de impresiones                      |
| clicks          | Int            | Número total de clics                            |
| conversions     | Int            | Número total de conversiones                     |
| spend           | Float          | Gasto total acumulado                            |
| createdAt       | DateTime       | Fecha de creación                                |
| updatedAt       | DateTime       | Fecha de última actualización                    |

### AdImpression (Impresión de Anuncio)

| Campo       | Tipo      | Descripción                          |
| ----------- | --------- | ------------------------------------ |
| id          | UUID      | Identificador único de la impresión  |
| adId        | UUID      | ID del anuncio relacionado           |
| userId      | UUID?     | ID del usuario (si está autenticado) |
| videoId     | UUID?     | ID del video donde se mostró         |
| clicked     | Boolean   | Indica si se hizo clic               |
| converted   | Boolean   | Indica si hubo conversión            |
| deviceType  | String?   | Tipo de dispositivo                  |
| ipAddress   | String?   | Dirección IP del usuario             |
| userAgent   | String?   | User agent del navegador             |
| country     | String?   | País (ISO 3166-1 alpha-2)            |
| cost        | Float?    | Costo de la impresión                |
| createdAt   | DateTime  | Fecha de la impresión                |
| clickedAt   | DateTime? | Fecha del clic                       |
| convertedAt | DateTime? | Fecha de la conversión               |

---

## Endpoints de Anuncios

**Base URL:** `/ads`

### CRUD de Anuncios

| Método | Endpoint                  | Descripción                        | Roles          |
| ------ | ------------------------- | ---------------------------------- | -------------- |
| POST   | `/ads`                    | Crear nuevo anuncio                | ADMIN          |
| GET    | `/ads`                    | Obtener lista de anuncios          | ADMIN          |
| GET    | `/ads/:id`                | Obtener anuncio por ID             | ADMIN          |
| PATCH  | `/ads/:id`                | Actualizar anuncio                 | ADMIN          |
| PATCH  | `/ads/:id/status`         | Actualizar estado del anuncio      | ADMIN          |
| PATCH  | `/ads/bulk/status`        | Actualizar estado de varios        | ADMIN          |
| DELETE | `/ads/:id`                | Eliminar anuncio                   | ADMIN          |

### Servicio de Anuncios (Ad Serving)

| Método | Endpoint        | Descripción                         | Autenticación |
| ------ | --------------- | ----------------------------------- | ------------- |
| POST   | `/ads/serve`    | Solicitar anuncio para mostrar      | Pública       |
| GET    | `/ads/vast/:id` | Obtener anuncio en formato VAST XML | Pública       |

### Tracking de Anuncios

| Método | Endpoint               | Descripción              | Autenticación |
| ------ | ---------------------- | ------------------------ | ------------- |
| POST   | `/ads/impression`      | Registrar impresión      | Pública       |
| POST   | `/ads/click`           | Registrar clic           | Pública       |
| POST   | `/ads/:id/conversion`  | Registrar conversión     | Pública       |

### Estadísticas

| Método | Endpoint             | Descripción                       | Roles |
| ------ | -------------------- | --------------------------------- | ----- |
| GET    | `/ads/:id/stats`     | Obtener estadísticas del anuncio  | ADMIN |
| GET    | `/ads/stats/active`  | Estadísticas de anuncios activos  | ADMIN |
| GET    | `/ads/:id/preview`   | Vista previa del anuncio          | ADMIN |

---

## Endpoints de Campañas

**Base URL:** `/ads/campaigns`

### CRUD de Campañas

| Método | Endpoint                | Descripción                 | Roles |
| ------ | ----------------------- | --------------------------- | ----- |
| POST   | `/campaigns`            | Crear nueva campaña         | ADMIN |
| GET    | `/campaigns`            | Listar todas las campañas   | ADMIN |
| GET    | `/campaigns/:id`        | Obtener campaña por ID      | ADMIN |
| PATCH  | `/campaigns/:id`        | Actualizar campaña          | ADMIN |
| DELETE | `/campaigns/:id`        | Eliminar campaña            | ADMIN |

### Gestión de Estado

| Método | Endpoint                   | Descripción         | Roles |
| ------ | -------------------------- | ------------------- | ----- |
| PATCH  | `/campaigns/:id/status`    | Cambiar estado      | ADMIN |
| PATCH  | `/campaigns/:id/pause`     | Pausar campaña      | ADMIN |
| PATCH  | `/campaigns/:id/resume`    | Reanudar campaña    | ADMIN |

### Gestión de Anuncios en Campaña

| Método | Endpoint             | Descripción                       | Roles |
| ------ | -------------------- | --------------------------------- | ----- |
| GET    | `/campaigns/:id/ads` | Obtener anuncios de una campaña   | ADMIN |
| POST   | `/campaigns/:id/ads` | Agregar anuncios a una campaña    | ADMIN |
| DELETE | `/campaigns/:id/ads` | Remover anuncios de una campaña   | ADMIN |

### Estadísticas de Campaña

| Método | Endpoint                | Descripción                 | Roles |
| ------ | ----------------------- | --------------------------- | ----- |
| GET    | `/campaigns/:id/stats`  | Estadísticas de la campaña  | ADMIN |
| GET    | `/campaigns/:id/budget` | Estado del presupuesto      | ADMIN |

---

## Endpoints de Analytics

**Base URL:** `/ads/analytics`

### Reportes Generales

| Método | Endpoint                | Descripción                       | Roles |
| ------ | ----------------------- | --------------------------------- | ----- |
| GET    | `/analytics/overview`   | Resumen general de publicidad     | ADMIN |
| GET    | `/analytics/realtime`   | Métricas en tiempo real           | ADMIN |

### Analytics por Anuncio

| Método | Endpoint                  | Descripción                     | Roles |
| ------ | ------------------------- | ------------------------------- | ----- |
| GET    | `/analytics/:adId`        | Analytics de un anuncio         | ADMIN |
| GET    | `/analytics/:adId/trends` | Tendencias del anuncio          | ADMIN |

### Analytics por Video/Canal

| Método | Endpoint                       | Descripción                     | Roles |
| ------ | ------------------------------ | ------------------------------- | ----- |
| GET    | `/analytics/video/:videoId`    | Analytics de ads en un video    | ADMIN |
| GET    | `/analytics/channel/:channelId`| Analytics de ads en un canal    | ADMIN |

---

## Endpoints de Targeting y Revenue

**Base URL:** `/ads/targeting`

### Targeting

| Método | Endpoint                    | Descripción                            | Roles |
| ------ | --------------------------- | -------------------------------------- | ----- |
| POST   | `/targeting/evaluate`       | Evaluar reglas de targeting            | ADMIN |
| GET    | `/targeting/audience-size`  | Estimar tamaño de audiencia            | ADMIN |
| GET    | `/targeting/suggestions`    | Obtener sugerencias de targeting       | ADMIN |

### Revenue (Ingresos)

| Método | Endpoint                                   | Descripción                      | Roles |
| ------ | ------------------------------------------ | -------------------------------- | ----- |
| GET    | `/targeting/revenue`                       | Ingresos generales               | ADMIN |
| GET    | `/targeting/revenue/creator/:channelId`    | Ingresos de un creador           | ADMIN |
| GET    | `/targeting/revenue/estimated/:videoId`    | Ingresos estimados de un video   | ADMIN |
| GET    | `/targeting/revenue/advertiser/:advertiserId` | Gasto de un advertiser        | ADMIN |
| GET    | `/targeting/revenue/payout/:channelId`     | Pagos pendientes a un canal      | ADMIN |

---

## DTOs

### CreateAdDto

```typescript
{
  title: string;              // Título del anuncio (requerido)
  description?: string;       // Descripción opcional
  adType: AdType;            // Tipo de anuncio (video, banner, overlay, sponsored)
  videoUrl?: string;         // URL del video
  imageUrl?: string;         // URL de la imagen
  clickUrl: string;          // URL de destino (requerido)
  durationSeconds?: number;  // Duración en segundos
  targeting?: TargetingRulesDto; // Reglas de targeting
  budget?: number;           // Presupuesto total
  cpc?: number;              // Costo por clic
  cpm?: number;              // Costo por mil impresiones
  startsAt?: string;         // Fecha de inicio (ISO 8601)
  endsAt?: string;           // Fecha de fin (ISO 8601)
}
```

### TargetingRulesDto

```typescript
{
  demographics?: DemographicTargetingDto;
  geographic?: GeographicTargetingDto;
  device?: DeviceTargetingDto;
  content?: ContentTargetingDto;
  schedule?: ScheduleTargetingDto;
}
```

### DemographicTargetingDto

```typescript
{
  minAge?: number;           // Edad mínima
  maxAge?: number;           // Edad máxima
  genders?: string[];        // Géneros objetivo
  languages?: string[];      // Idiomas objetivo
  interests?: string[];      // Intereses del usuario
}
```

### GeographicTargetingDto

```typescript
{
  countries?: string[];      // Códigos de país (ISO 3166-1 alpha-2)
  regions?: string[];        // Regiones/estados
  cities?: string[];         // Ciudades
  excludeCountries?: string[]; // Países excluidos
  excludeRegions?: string[];   // Regiones excluidas
}
```

### DeviceTargetingDto

```typescript
{
  deviceTypes?: string[];    // Tipos: mobile, desktop, tablet, tv, console
  operatingSystems?: string[]; // Sistemas operativos
  browsers?: string[];       // Navegadores
  minBandwidth?: string;     // Ancho de banda mínimo
}
```

### ContentTargetingDto

```typescript
{
  categories?: string[];     // Categorías de contenido
  channels?: string[];       // Canales específicos
  videos?: string[];         // Videos específicos
  excludeCategories?: string[]; // Categorías excluidas
  excludeChannels?: string[];   // Canales excluidos
  minVideoLength?: number;      // Duración mínima del video
  maxVideoLength?: number;      // Duración máxima del video
}
```

### ScheduleTargetingDto

```typescript
{
  daysOfWeek?: number[];     // Días (0=Domingo, 6=Sábado)
  startHour?: number;        // Hora de inicio (0-23)
  endHour?: number;          // Hora de fin (0-23)
  timezone?: string;         // Zona horaria (ej: "America/New_York")
}
```

### CreateCampaignDto

```typescript
{
  name: string;              // Nombre de la campaña (requerido)
  description?: string;      // Descripción opcional
  budget: number;            // Presupuesto total (requerido)
  dailyBudget?: number;      // Presupuesto diario
  startsAt: string;          // Fecha de inicio (ISO 8601, requerido)
  endsAt: string;            // Fecha de fin (ISO 8601, requerido)
  targeting?: TargetingRulesDto; // Reglas de targeting
  adIds?: string[];          // IDs de anuncios a incluir
}
```

### RecordImpressionDto

```typescript
{
  adId: string;              // ID del anuncio (requerido)
  userId?: string;           // ID del usuario (si está autenticado)
  videoId?: string;          // ID del video donde se mostró
  deviceType?: string;       // Tipo de dispositivo
  ipAddress?: string;        // Dirección IP
  userAgent?: string;        // User agent del navegador
  country?: string;          // Código de país (2 caracteres)
}
```

### RecordClickDto

```typescript
{
  impressionId: string;      // ID de la impresión (requerido)
}
```

### RecordConversionDto

```typescript
{
  impressionId: string;      // ID de la impresión (requerido)
  value?: number;            // Valor de la conversión
}
```

### AdDecisionRequestDto

```typescript
{
  videoId: string;           // ID del video (requerido)
  userId?: string;           // ID del usuario
  deviceType?: string;       // Tipo de dispositivo
  country?: string;          // Código de país
  language?: string;         // Código de idioma
  ipAddress?: string;        // Dirección IP
  userAgent?: string;        // User agent
  slotType: string;          // Tipo de slot: pre_roll, mid_roll, post_roll
  maxAds?: number;           // Máximo de anuncios (1-10)
  maxDuration?: number;      // Duración máxima total
  excludeAds?: string[];     // IDs de anuncios a excluir
}
```

### AdsQueryDto

```typescript
{
  page?: number;             // Número de página (default: 1)
  limit?: number;            // Items por página (1-100, default: 20)
  sortBy?: string;           // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Orden (default: desc)
  status?: AdStatus;         // Filtrar por estado
  adType?: AdType;           // Filtrar por tipo
}
```

---

## Enums

### AdType

```typescript
enum AdType {
  video     = 'video',     // Anuncio de video (pre-roll, mid-roll, post-roll)
  banner    = 'banner',    // Banner estático
  overlay   = 'overlay',   // Overlay sobre el video
  sponsored = 'sponsored'  // Contenido patrocinado
}
```

### AdStatus

```typescript
enum AdStatus {
  draft     = 'draft',     // Borrador, no activo
  active    = 'active',    // Activo y sirviendo
  paused    = 'paused',    // Pausado temporalmente
  completed = 'completed', // Completado (presupuesto agotado o fecha fin)
  cancelled = 'cancelled'  // Cancelado manualmente
}
```

---

## Ejemplos de Uso

### Crear un Anuncio de Video

```bash
curl -X POST http://localhost:3000/ads \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Promoción Verano 2024",
    "description": "Anuncio promocional de temporada",
    "adType": "video",
    "videoUrl": "https://cdn.example.com/ads/summer2024.mp4",
    "imageUrl": "https://cdn.example.com/ads/summer2024-thumb.jpg",
    "clickUrl": "https://example.com/summer-sale",
    "durationSeconds": 30,
    "budget": 5000,
    "cpm": 5.00,
    "cpc": 0.50,
    "startsAt": "2024-06-01T00:00:00Z",
    "endsAt": "2024-08-31T23:59:59Z",
    "targeting": {
      "demographics": {
        "minAge": 18,
        "maxAge": 45,
        "languages": ["es", "en"]
      },
      "geographic": {
        "countries": ["US", "MX", "ES", "AR"]
      },
      "device": {
        "deviceTypes": ["mobile", "desktop"]
      },
      "content": {
        "categories": ["entertainment", "sports"]
      },
      "schedule": {
        "daysOfWeek": [0, 1, 2, 3, 4, 5, 6],
        "startHour": 8,
        "endHour": 23
      }
    }
  }'
```

### Solicitar un Anuncio para Mostrar

```bash
curl -X POST http://localhost:3000/ads/serve \
  -H "Content-Type: application/json" \
  -d '{
    "videoId": "123e4567-e89b-12d3-a456-426614174000",
    "userId": "user-uuid-here",
    "deviceType": "mobile",
    "country": "US",
    "language": "en",
    "slotType": "pre_roll",
    "maxAds": 1,
    "maxDuration": 30
  }'
```

### Obtener VAST XML

```bash
curl http://localhost:3000/ads/vast/ad-uuid-here
```

### Registrar una Impresión

```bash
curl -X POST http://localhost:3000/ads/impression \
  -H "Content-Type: application/json" \
  -d '{
    "adId": "ad-uuid-here",
    "userId": "user-uuid-here",
    "videoId": "video-uuid-here",
    "deviceType": "mobile",
    "country": "US"
  }'
```

### Registrar un Clic

```bash
curl -X POST http://localhost:3000/ads/click \
  -H "Content-Type: application/json" \
  -d '{
    "impressionId": "impression-uuid-here"
  }'
```

### Crear una Campaña

```bash
curl -X POST http://localhost:3000/ads/campaigns \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Campaña Black Friday 2024",
    "description": "Promociones de Black Friday",
    "budget": 25000,
    "dailyBudget": 1000,
    "startsAt": "2024-11-25T00:00:00Z",
    "endsAt": "2024-11-30T23:59:59Z",
    "targeting": {
      "geographic": {
        "countries": ["US", "CA", "MX"]
      }
    },
    "adIds": ["ad-uuid-1", "ad-uuid-2"]
  }'
```

### Obtener Estadísticas de Campaña

```bash
curl http://localhost:3000/ads/campaigns/campaign-uuid/stats \
  -H "Authorization: Bearer <token>"
```

**Respuesta:**
```json
{
  "impressions": 150000,
  "clicks": 3500,
  "conversions": 280,
  "spend": 4250.00,
  "ctr": 2.33,
  "cvr": 8.0
}
```

### Obtener Estado del Presupuesto

```bash
curl http://localhost:3000/ads/campaigns/campaign-uuid/budget \
  -H "Authorization: Bearer <token>"
```

**Respuesta:**
```json
{
  "budget": 25000,
  "spent": 4250,
  "remaining": 20750,
  "percentUsed": 17,
  "dailyBudget": 1000,
  "dailySpent": 650
}
```

### Analytics en Tiempo Real

```bash
curl http://localhost:3000/ads/analytics/realtime \
  -H "Authorization: Bearer <token>"
```

### Ingresos de un Creador

```bash
curl http://localhost:3000/ads/targeting/revenue/creator/channel-uuid \
  -H "Authorization: Bearer <token>"
```

### Estimar Tamaño de Audiencia

```bash
curl -X GET "http://localhost:3000/ads/targeting/audience-size?countries=US,MX&deviceTypes=mobile" \
  -H "Authorization: Bearer <token>"
```

---

## Flujo de Publicidad

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FLUJO DE ANUNCIOS                              │
└─────────────────────────────────────────────────────────────────────────┘

1. CONFIGURACIÓN
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │  Crear   │ -> │  Crear   │ -> │ Definir  │
   │ Anuncios │    │ Campaña  │    │ Targeting│
   └──────────┘    └──────────┘    └──────────┘

2. AD SERVING
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │ Request  │ -> │ Evaluar  │ -> │ Retornar │
   │  /serve  │    │ Targeting│    │  Ad/VAST │
   └──────────┘    └──────────┘    └──────────┘

3. TRACKING
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │Impresión │ -> │   Clic   │ -> │Conversión│
   │ Mostrada │    │(opcional)│    │(opcional)│
   └──────────┘    └──────────┘    └──────────┘

4. ANALYTICS & BILLING
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │ Calcular │ -> │ Generar  │ -> │  Pagar   │
   │ Métricas │    │ Reportes │    │ Creadores│
   └──────────┘    └──────────┘    └──────────┘
```

---

## Métricas Clave

| Métrica | Fórmula                           | Descripción                    |
| ------- | --------------------------------- | ------------------------------ |
| CTR     | (Clics / Impresiones) × 100       | Click-Through Rate             |
| CVR     | (Conversiones / Clics) × 100      | Conversion Rate                |
| CPM     | (Costo / Impresiones) × 1000      | Costo por Mil Impresiones      |
| CPC     | Costo / Clics                     | Costo por Clic                 |
| CPA     | Costo / Conversiones              | Costo por Adquisición          |
| ROAS    | Revenue / Ad Spend                | Return on Ad Spend             |
| eCPM    | (Revenue / Impresiones) × 1000    | CPM Efectivo                   |

---

## Notas Importantes

1. **VAST XML**: El endpoint `/ads/vast/:id` retorna XML compatible con el estándar VAST para video advertising
2. **Tracking**: Las impresiones y clics se registran de forma asíncrona para no afectar el rendimiento
3. **Targeting**: Las reglas de targeting se evalúan en tiempo real al solicitar anuncios
4. **Presupuesto**: Los anuncios se pausan automáticamente cuando agotan su presupuesto
5. **Revenue Share**: Los ingresos se dividen entre la plataforma y los creadores de contenido
6. **Frecuencia**: El sistema incluye control de frecuencia para evitar mostrar el mismo anuncio repetidamente
