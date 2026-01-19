# Ads API Documentation

API para el sistema de publicidad: anuncios, campañas, targeting, analytics y monetización.

## Base URL

```
/ads
```

## Endpoints

### CRUD de Anuncios

#### Crear Anuncio
```http
POST /ads
```

**Body:**
```json
{
  "title": "Promoción Verano 2024",
  "description": "Anuncio promocional de temporada",
  "adType": "video",
  "videoUrl": "https://cdn.example.com/ads/summer2024.mp4",
  "imageUrl": "https://cdn.example.com/ads/thumb.jpg",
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
      "countries": ["US", "MX", "ES"]
    },
    "device": {
      "deviceTypes": ["mobile", "desktop"]
    }
  }
}
```

**Response:**
```json
{
  "data": {
    "id": "ad_123",
    "title": "Promoción Verano 2024",
    "adType": "video",
    "status": "draft",
    "impressions": 0,
    "clicks": 0,
    "conversions": 0,
    "spend": 0,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Listar Anuncios
```http
GET /ads
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página (default: 1) |
| limit | number | Elementos por página (default: 20) |
| sortBy | string | Campo de ordenamiento |
| sortOrder | string | asc o desc |
| status | string | Filtrar por estado |
| adType | string | Filtrar por tipo |
| search | string | Buscar por título |

#### Obtener Anuncio
```http
GET /ads/:id
```

#### Actualizar Anuncio
```http
PATCH /ads/:id
```

#### Actualizar Estado
```http
PATCH /ads/:id/status
```

**Body:**
```json
{
  "status": "active|paused|draft|completed|cancelled"
}
```

#### Actualizar Estado en Bulk
```http
PATCH /ads/bulk/status
```

**Body:**
```json
{
  "adIds": ["ad_1", "ad_2", "ad_3"],
  "status": "paused"
}
```

#### Eliminar Anuncio
```http
DELETE /ads/:id
```

---

### Ad Serving

#### Solicitar Anuncio
```http
POST /ads/serve
```

**Body:**
```json
{
  "videoId": "video_123",
  "userId": "user_456",
  "deviceType": "mobile",
  "country": "US",
  "language": "en",
  "slotType": "pre_roll",
  "maxAds": 1,
  "maxDuration": 30
}
```

**Response:**
```json
{
  "data": {
    "ads": [{
      "id": "ad_123",
      "title": "...",
      "videoUrl": "...",
      "durationSeconds": 30
    }],
    "vastUrl": "https://api.example.com/ads/vast/ad_123",
    "trackingUrls": {
      "impression": "https://api.example.com/ads/impression",
      "click": "https://api.example.com/ads/click",
      "complete": "https://api.example.com/ads/complete"
    }
  }
}
```

#### Obtener VAST XML
```http
GET /ads/vast/:id
```

**Response:** XML en formato VAST 4.0

---

### Tracking

#### Registrar Impresión
```http
POST /ads/impression
```

**Body:**
```json
{
  "adId": "ad_123",
  "userId": "user_456",
  "videoId": "video_789",
  "deviceType": "mobile",
  "country": "US"
}
```

#### Registrar Click
```http
POST /ads/click
```

**Body:**
```json
{
  "impressionId": "imp_123"
}
```

#### Registrar Conversión
```http
POST /ads/:id/conversion
```

**Body:**
```json
{
  "impressionId": "imp_123",
  "value": 29.99
}
```

---

### Estadísticas de Anuncios

#### Obtener Estadísticas
```http
GET /ads/:id/stats
```

**Response:**
```json
{
  "data": {
    "impressions": 150000,
    "clicks": 3500,
    "conversions": 280,
    "spend": 4250.00,
    "ctr": 2.33,
    "cvr": 8.0,
    "avgCpc": 1.21,
    "avgCpm": 28.33
  }
}
```

#### Estadísticas de Anuncios Activos
```http
GET /ads/stats/active
```

#### Vista Previa
```http
GET /ads/:id/preview
```

---

### Campañas

#### Crear Campaña
```http
POST /ads/campaigns
```

**Body:**
```json
{
  "name": "Campaña Black Friday",
  "description": "Promociones de Black Friday",
  "budget": 25000,
  "dailyBudget": 1000,
  "startsAt": "2024-11-25T00:00:00Z",
  "endsAt": "2024-11-30T23:59:59Z",
  "targeting": {...},
  "adIds": ["ad_1", "ad_2"]
}
```

#### Listar Campañas
```http
GET /ads/campaigns
```

#### Obtener Campaña
```http
GET /ads/campaigns/:id
```

#### Actualizar Campaña
```http
PATCH /ads/campaigns/:id
```

#### Eliminar Campaña
```http
DELETE /ads/campaigns/:id
```

#### Cambiar Estado
```http
PATCH /ads/campaigns/:id/status
```

#### Pausar Campaña
```http
PATCH /ads/campaigns/:id/pause
```

#### Reanudar Campaña
```http
PATCH /ads/campaigns/:id/resume
```

#### Gestionar Anuncios de Campaña
```http
GET /ads/campaigns/:id/ads
POST /ads/campaigns/:id/ads
DELETE /ads/campaigns/:id/ads
```

#### Estadísticas de Campaña
```http
GET /ads/campaigns/:id/stats
```

**Response:**
```json
{
  "data": {
    "impressions": 150000,
    "clicks": 3500,
    "conversions": 280,
    "spend": 4250.00,
    "ctr": 2.33,
    "cvr": 8.0
  }
}
```

#### Estado del Presupuesto
```http
GET /ads/campaigns/:id/budget
```

**Response:**
```json
{
  "data": {
    "budget": 25000,
    "spent": 4250,
    "remaining": 20750,
    "percentUsed": 17,
    "dailyBudget": 1000,
    "dailySpent": 650
  }
}
```

---

### Analytics

#### Overview General
```http
GET /ads/analytics/overview
```

**Response:**
```json
{
  "data": {
    "totalImpressions": 5000000,
    "totalClicks": 125000,
    "totalConversions": 10000,
    "totalSpend": 150000,
    "totalRevenue": 200000,
    "avgCtr": 2.5,
    "avgCvr": 8.0,
    "activeAds": 45,
    "activeCampaigns": 12
  }
}
```

#### Métricas en Tiempo Real
```http
GET /ads/analytics/realtime
```

**Response:**
```json
{
  "data": {
    "currentImpressions": 5000,
    "currentClicks": 150,
    "currentSpend": 250,
    "impressionsPerMinute": 83,
    "clicksPerMinute": 2.5,
    "activeUsers": 15000,
    "topAds": [...]
  }
}
```

#### Analytics de Anuncio
```http
GET /ads/analytics/:adId
GET /ads/analytics/:adId/trends
```

#### Analytics por Video/Canal
```http
GET /ads/analytics/video/:videoId
GET /ads/analytics/channel/:channelId
```

---

### Targeting

#### Evaluar Targeting
```http
POST /ads/targeting/evaluate
```

#### Estimar Audiencia
```http
GET /ads/targeting/audience-size
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| countries | string[] | Códigos de país |
| deviceTypes | string[] | Tipos de dispositivo |
| minAge | number | Edad mínima |
| maxAge | number | Edad máxima |
| categories | string[] | Categorías |

**Response:**
```json
{
  "data": {
    "estimatedSize": 2500000,
    "reachPercentage": 15.5,
    "demographics": {
      "ageGroups": {
        "18-24": 30,
        "25-34": 45,
        "35-44": 25
      },
      "genders": {
        "male": 55,
        "female": 45
      }
    }
  }
}
```

#### Sugerencias de Targeting
```http
GET /ads/targeting/suggestions
```

---

### Revenue

#### Ingresos Generales
```http
GET /ads/targeting/revenue
```

**Response:**
```json
{
  "data": {
    "totalRevenue": 200000,
    "platformShare": 40000,
    "creatorShare": 160000,
    "period": "2024-01",
    "breakdown": [
      {"date": "2024-01-01", "revenue": 6500, "impressions": 150000, "clicks": 3750}
    ]
  }
}
```

#### Ingresos de Creador
```http
GET /ads/targeting/revenue/creator/:channelId
```

#### Ingresos Estimados de Video
```http
GET /ads/targeting/revenue/estimated/:videoId
```

#### Gasto de Advertiser
```http
GET /ads/targeting/revenue/advertiser/:advertiserId
```

#### Información de Payout
```http
GET /ads/targeting/revenue/payout/:channelId
```

---

## Enums

### AdType
```typescript
enum AdType {
  VIDEO = 'video',
  BANNER = 'banner',
  OVERLAY = 'overlay',
  SPONSORED = 'sponsored'
}
```

### AdStatus
```typescript
enum AdStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}
```

### CampaignStatus
```typescript
enum CampaignStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}
```

### AdSlotType
```typescript
enum AdSlotType {
  PRE_ROLL = 'pre_roll',
  MID_ROLL = 'mid_roll',
  POST_ROLL = 'post_roll',
  DISPLAY = 'display'
}
```

### DeviceType
```typescript
enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TABLET = 'tablet',
  TV = 'tv',
  CONSOLE = 'console'
}
```

---

## Targeting Rules

### Demographics
```typescript
{
  minAge?: number;
  maxAge?: number;
  genders?: string[];
  languages?: string[];
  interests?: string[];
}
```

### Geographic
```typescript
{
  countries?: string[];
  regions?: string[];
  cities?: string[];
  excludeCountries?: string[];
  excludeRegions?: string[];
}
```

### Device
```typescript
{
  deviceTypes?: DeviceType[];
  operatingSystems?: string[];
  browsers?: string[];
  minBandwidth?: string;
}
```

### Content
```typescript
{
  categories?: string[];
  channels?: string[];
  videos?: string[];
  excludeCategories?: string[];
  excludeChannels?: string[];
  minVideoLength?: number;
  maxVideoLength?: number;
}
```

### Schedule
```typescript
{
  daysOfWeek?: number[];  // 0=Sunday, 6=Saturday
  startHour?: number;     // 0-23
  endHour?: number;       // 0-23
  timezone?: string;
}
```

---

## Métricas Clave

| Métrica | Fórmula | Descripción |
|---------|---------|-------------|
| CTR | (Clicks / Impressions) × 100 | Click-Through Rate |
| CVR | (Conversions / Clicks) × 100 | Conversion Rate |
| CPM | (Cost / Impressions) × 1000 | Cost Per Mille |
| CPC | Cost / Clicks | Cost Per Click |
| CPA | Cost / Conversions | Cost Per Acquisition |
| ROAS | Revenue / Ad Spend | Return on Ad Spend |
| eCPM | (Revenue / Impressions) × 1000 | Effective CPM |

---

## Hooks Disponibles

```typescript
// Anuncios
useAds(query?)
useAd(adId)
useCreateAd()
useUpdateAd()
useUpdateAdStatus()
useBulkUpdateStatus()
useDeleteAd()
useAdStats(adId, query?)
useActiveAdsStats()
useAdPreview(adId)

// Ad Serving
useServeAd()
useRecordImpression()
useRecordClick()
useRecordConversion()

// Campañas
useCampaigns(query?)
useCampaign(campaignId)
useCreateCampaign()
useUpdateCampaign()
useDeleteCampaign()
useUpdateCampaignStatus()
usePauseCampaign()
useResumeCampaign()
useCampaignAds(campaignId)
useAddAdsToCampaign()
useRemoveAdsFromCampaign()
useCampaignStats(campaignId)
useCampaignBudget(campaignId)

// Analytics
useAdsOverview(query?)
useRealTimeMetrics()
useAdAnalytics(adId, query?)
useAdTrends(adId, query?)
useVideoAdAnalytics(videoId, query?)
useChannelAdAnalytics(channelId, query?)

// Targeting
useEvaluateTargeting()
useAudienceSize(query)
useTargetingSuggestions(adId)

// Revenue
useAdRevenue(query?)
useCreatorRevenue(channelId, query?)
useEstimatedRevenue(videoId)
useAdvertiserSpend(advertiserId, query?)
usePayoutInfo(channelId)
```

---

## Ejemplo de Uso

### Crear y Activar Anuncio
```typescript
import { useCreateAd, useUpdateAdStatus } from '@/hooks/useAds';
import { AdType, AdStatus } from '@/types/ads.types';

function CreateAdForm() {
  const createAd = useCreateAd();
  const updateStatus = useUpdateAdStatus();

  const handleSubmit = async (formData) => {
    // Crear anuncio
    const result = await createAd.mutateAsync({
      title: formData.title,
      adType: AdType.VIDEO,
      clickUrl: formData.clickUrl,
      videoUrl: formData.videoUrl,
      budget: formData.budget,
      targeting: {
        geographic: { countries: formData.countries },
        demographics: { minAge: 18, maxAge: 55 }
      }
    });

    // Activar anuncio
    await updateStatus.mutateAsync({
      adId: result.data.id,
      data: { status: AdStatus.ACTIVE }
    });
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Mostrar Estadísticas en Tiempo Real
```typescript
import { useRealTimeMetrics } from '@/hooks/useAds';
import { formatNumber, formatCurrency } from '@/services/ads';

function RealtimeDashboard() {
  const { data, isLoading } = useRealTimeMetrics();
  const metrics = data?.data;

  if (isLoading) return <Loading />;

  return (
    <div className="grid grid-cols-4 gap-4">
      <Stat title="Impresiones/hora" value={formatNumber(metrics?.currentImpressions)} />
      <Stat title="Clicks/hora" value={formatNumber(metrics?.currentClicks)} />
      <Stat title="Gasto/hora" value={formatCurrency(metrics?.currentSpend)} />
      <Stat title="Usuarios activos" value={formatNumber(metrics?.activeUsers)} />
    </div>
  );
}
```

### Gestionar Campaña
```typescript
import { useCampaign, usePauseCampaign, useResumeCampaign } from '@/hooks/useAds';
import { CampaignStatus } from '@/types/ads.types';

function CampaignControls({ campaignId }) {
  const { data } = useCampaign(campaignId);
  const pause = usePauseCampaign();
  const resume = useResumeCampaign();

  const campaign = data?.data;
  const isActive = campaign?.status === CampaignStatus.ACTIVE;

  const handleToggle = async () => {
    if (isActive) {
      await pause.mutateAsync(campaignId);
    } else {
      await resume.mutateAsync(campaignId);
    }
  };

  return (
    <button onClick={handleToggle}>
      {isActive ? 'Pausar' : 'Reanudar'}
    </button>
  );
}
```

---

## Utilidades del Servicio

```typescript
import {
  // Ad Type
  getAdTypeIcon,
  getAdTypeName,
  formatAdType,

  // Ad Status
  getAdStatusName,
  getAdStatusColor,
  getAdStatusIcon,
  isAdActive,
  canActivateAd,

  // Campaign Status
  getCampaignStatusName,
  getCampaignStatusColor,
  isCampaignActive,

  // Metrics
  calculateCTR,
  calculateCVR,
  calculateCPM,
  calculateCPC,
  calculateCPA,
  calculateROAS,
  calculateECPM,

  // Format
  formatCTR,
  formatCVR,
  formatCurrency,
  formatNumber,
  formatPercentage,
  formatDuration,

  // Performance
  getAdPerformance,
  getPerformanceColor,
  getPerformanceName,

  // Budget
  getBudgetUsagePercentage,
  getBudgetStatus,
  getBudgetColor,

  // Targeting
  formatTargetingRules,
  hasTargetingRules,

  // Date
  formatRelativeTime,
  formatDateRange,
  getDaysRemaining,
} from '@/services/ads';
```

---

## Errores Comunes

| Código | Mensaje | Descripción |
|--------|---------|-------------|
| 400 | INVALID_AD_TYPE | Tipo de anuncio inválido |
| 400 | INVALID_TARGETING | Reglas de targeting inválidas |
| 400 | BUDGET_EXCEEDED | Presupuesto excedido |
| 400 | INVALID_DATE_RANGE | Rango de fechas inválido |
| 403 | AD_NOT_ACTIVE | El anuncio no está activo |
| 404 | AD_NOT_FOUND | Anuncio no encontrado |
| 404 | CAMPAIGN_NOT_FOUND | Campaña no encontrada |
| 409 | AD_ALREADY_IN_CAMPAIGN | El anuncio ya está en la campaña |
| 429 | RATE_LIMIT_EXCEEDED | Límite de solicitudes excedido |

---

## Configuración

### Variables de Entorno
```env
# Ads API
NEXT_PUBLIC_ADS_API_URL=/ads

# Límites
ADS_MAX_ADS_PER_CAMPAIGN=50
ADS_DEFAULT_DAILY_BUDGET=100
ADS_MIN_CPM=0.50
ADS_MIN_CPC=0.10

# Revenue Share
ADS_PLATFORM_SHARE=0.20
ADS_CREATOR_SHARE=0.80
```

### Query Keys
```typescript
import { adsKeys } from '@/hooks/useAds';

// Invalidar cache de anuncios
queryClient.invalidateQueries({ queryKey: adsKeys.ads() });

// Invalidar cache de campaña específica
queryClient.invalidateQueries({ queryKey: adsKeys.campaign(campaignId) });

// Invalidar todo
queryClient.invalidateQueries({ queryKey: adsKeys.all });
```
