# Documentacion de SMS - Frontend Integration

## Informacion General

### Base URL
```
http://localhost:4000/api
```

### Swagger Documentation
```
http://localhost:4000/api/docs
```

---

## Modelos e Interfaces TypeScript

### Entidades Principales

#### SmsEntity
```typescript
interface SmsEntity {
  id: string;
  userId?: string;                   // UUID del usuario
  toNumber: string;                  // Numero de telefono destino
  fromNumber?: string;               // Numero de telefono origen
  message: string;                   // Contenido del mensaje
  smsType: SmsType;                  // Tipo de SMS
  status: SmsStatus;                 // Estado del SMS
  sentAt?: Date;                     // Timestamp de envio
  deliveredAt?: Date;                // Timestamp de entrega
  failedAt?: Date;                   // Timestamp de fallo
  errorMessage?: string;             // Mensaje de error
  errorCode?: string;                // Codigo de error
  provider?: string;                 // Proveedor de SMS
  externalId?: string;               // ID del proveedor
  cost?: number;                     // Costo del SMS
  currency?: string;                 // Moneda
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
```

#### SmsWithUserEntity
```typescript
interface SmsWithUserEntity extends SmsEntity {
  user?: {
    id: string;
    username: string;
    phone?: string;
  };
}
```

#### PaginatedSmsEntity
```typescript
interface PaginatedSmsEntity {
  data: SmsEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}
```

#### SmsStatisticsEntity
```typescript
interface SmsStatisticsEntity {
  total: number;
  queued: number;
  sending: number;
  sent: number;
  delivered: number;
  failed: number;
  deliveryRate: number;              // Porcentaje
  totalCost: number;
  byType: Array<{ type: string; count: number }>;
  byProvider: Array<{ provider: string; count: number }>;
}
```

#### SmsSendResultEntity
```typescript
interface SmsSendResultEntity {
  id: string;
  success: boolean;
  externalId?: string;
  error?: string;
}
```

#### BulkSmsResultEntity
```typescript
interface BulkSmsResultEntity {
  total: number;
  successful: number;
  failed: number;
  results: SmsSendResultEntity[];
}
```

---

### Enums

```typescript
enum SmsType {
  VERIFICATION = 'verification',
  NOTIFICATION = 'notification',
  MARKETING = 'marketing',
  ALERT = 'alert',
  TWO_FACTOR = 'two_factor',
  PASSWORD_RESET = 'password_reset',
  WELCOME = 'welcome',
  REMINDER = 'reminder',
  TRANSACTIONAL = 'transactional'
}

enum SmsStatus {
  QUEUED = 'queued',
  SENDING = 'sending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  FAILED = 'failed',
  REJECTED = 'rejected',
  EXPIRED = 'expired'
}

enum SmsProvider {
  TWILIO = 'twilio',
  NEXMO = 'nexmo',
  AWS_SNS = 'aws_sns',
  PLIVO = 'plivo',
  MESSAGEBIRD = 'messagebird'
}
```

---

### DTOs

#### SendSmsDto
```typescript
interface SendSmsDto {
  toNumber: string;                  // Numero E.164 format (+1234567890)
  message: string;                   // Mensaje (max 160/320 chars)
  smsType: SmsType;                  // Tipo de SMS
  userId?: string;                   // UUID del usuario asociado
  metadata?: Record<string, any>;
  scheduledAt?: string;              // Envio programado (ISO)
}
```

#### BulkSmsDto
```typescript
interface BulkSmsDto {
  numbers: string[];                 // Array de numeros
  message: string;                   // Mensaje comun
  smsType: SmsType;
  metadata?: Record<string, any>;
}
```

#### SendVerificationDto
```typescript
interface SendVerificationDto {
  phoneNumber: string;               // Numero de telefono
  userId?: string;                   // Usuario asociado
  codeLength?: number;               // Longitud del codigo (4-8)
  expirationMinutes?: number;        // Expiracion (default: 10)
}
```

#### VerifyCodeDto
```typescript
interface VerifyCodeDto {
  phoneNumber: string;
  code: string;                      // Codigo de verificacion
}
```

#### SmsQueryDto
```typescript
interface SmsQueryDto {
  page?: number;
  limit?: number;
  status?: SmsStatus;
  smsType?: SmsType;
  userId?: string;
  toNumber?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'createdAt' | 'sentAt' | 'status';
  sortOrder?: 'asc' | 'desc';
}
```

---

## Mapa de Rutas

### Rutas de Envio

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| POST | `/sms/send` | Enviar SMS individual | admin, system |
| POST | `/sms/send/bulk` | Enviar SMS masivo | admin |
| POST | `/sms/send/verification` | Enviar codigo de verificacion | * |
| POST | `/sms/verify` | Verificar codigo SMS | * |

### Rutas de Consulta

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/sms` | Listar todos los SMS | admin |
| GET | `/sms/:id` | Obtener SMS por ID | admin |
| GET | `/sms/user/:userId` | SMS de un usuario | admin |
| GET | `/sms/number/:phoneNumber` | SMS a un numero | admin |

### Rutas de Estadisticas

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/sms/statistics` | Estadisticas generales | admin |
| GET | `/sms/statistics/by-type` | Estadisticas por tipo | admin |
| GET | `/sms/statistics/by-provider` | Estadisticas por proveedor | admin |
| GET | `/sms/statistics/costs` | Costos de SMS | admin |

### Rutas de Configuracion

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/sms/providers` | Listar proveedores | admin |
| POST | `/sms/providers/test` | Probar proveedor | admin |
| PATCH | `/sms/providers/:name/toggle` | Activar/desactivar | admin |

---

## Endpoints Detallados

### 1. Enviar SMS

**Endpoint:** `POST /sms/send`

**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body:**
```json
{
  "toNumber": "+1234567890",
  "message": "Tu codigo de verificacion es: 123456",
  "smsType": "verification",
  "userId": "user-uuid",
  "metadata": {
    "purpose": "account_verification"
  }
}
```

**Response (201 Created):**
```json
{
  "id": "sms-uuid",
  "toNumber": "+1234567890",
  "status": "queued",
  "smsType": "verification",
  "provider": "twilio",
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 2. Enviar SMS Masivo

**Endpoint:** `POST /sms/send/bulk`

**Request Body:**
```json
{
  "numbers": ["+1234567890", "+0987654321", "+1122334455"],
  "message": "Promocion especial: 50% de descuento en suscripcion premium",
  "smsType": "marketing",
  "metadata": {
    "campaign": "winter_promo_2026"
  }
}
```

**Response (201 Created):**
```json
{
  "total": 3,
  "successful": 3,
  "failed": 0,
  "results": [
    { "id": "sms-uuid-1", "success": true, "externalId": "ext-1" },
    { "id": "sms-uuid-2", "success": true, "externalId": "ext-2" },
    { "id": "sms-uuid-3", "success": true, "externalId": "ext-3" }
  ]
}
```

---

### 3. Enviar Codigo de Verificacion

**Endpoint:** `POST /sms/send/verification`

**Request Body:**
```json
{
  "phoneNumber": "+1234567890",
  "userId": "user-uuid",
  "codeLength": 6,
  "expirationMinutes": 10
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "phoneNumber": "+1234567890",
  "expiresAt": "2026-01-16T10:10:00.000Z",
  "message": "Verification code sent"
}
```

---

### 4. Verificar Codigo

**Endpoint:** `POST /sms/verify`

**Request Body:**
```json
{
  "phoneNumber": "+1234567890",
  "code": "123456"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "phoneNumber": "+1234567890",
  "verified": true,
  "verifiedAt": "2026-01-16T10:05:00.000Z"
}
```

**Response (400 Bad Request - Codigo invalido):**
```json
{
  "success": false,
  "error": "Invalid or expired verification code",
  "attemptsRemaining": 2
}
```

---

### 5. Obtener Estadisticas

**Endpoint:** `GET /sms/statistics`

**Query Parameters:**
```typescript
{
  fromDate?: string;     // ISO date
  toDate?: string;       // ISO date
  provider?: string;
}
```

**Response (200 OK):**
```json
{
  "total": 15000,
  "queued": 50,
  "sending": 10,
  "sent": 5000,
  "delivered": 9500,
  "failed": 440,
  "deliveryRate": 95.6,
  "totalCost": 750.50,
  "byType": [
    { "type": "verification", "count": 8000 },
    { "type": "notification", "count": 5000 },
    { "type": "marketing", "count": 2000 }
  ],
  "byProvider": [
    { "provider": "twilio", "count": 12000 },
    { "provider": "nexmo", "count": 3000 }
  ]
}
```

---

## Ejemplos de Integracion

### Servicio de SMS en React

```typescript
import axios from 'axios';

const smsApi = axios.create({
  baseURL: 'http://localhost:4000/api/sms'
});

smsApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class SmsService {
  // Enviar verificacion
  async sendVerification(phoneNumber: string, userId?: string) {
    const response = await smsApi.post('/send/verification', {
      phoneNumber,
      userId,
      codeLength: 6,
      expirationMinutes: 10
    });
    return response.data;
  }

  // Verificar codigo
  async verifyCode(phoneNumber: string, code: string) {
    const response = await smsApi.post('/verify', {
      phoneNumber,
      code
    });
    return response.data;
  }

  // Admin: Enviar SMS
  async sendSms(data: SendSmsDto) {
    const response = await smsApi.post('/send', data);
    return response.data;
  }

  // Admin: SMS masivo
  async sendBulkSms(data: BulkSmsDto) {
    const response = await smsApi.post('/send/bulk', data);
    return response.data;
  }

  // Admin: Estadisticas
  async getStatistics(params = {}) {
    const response = await smsApi.get('/statistics', { params });
    return response.data;
  }

  // Admin: Listar SMS
  async getAllSms(params = {}) {
    const response = await smsApi.get('/', { params });
    return response.data;
  }
}

export default new SmsService();
```

### Hook de Verificacion SMS

```typescript
import { useState } from 'react';
import SmsService from './SmsService';

const usePhoneVerification = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [codeSent, setCodeSent] = useState(false);
  const [verified, setVerified] = useState(false);

  const sendCode = async (phoneNumber: string) => {
    setLoading(true);
    setError(null);
    try {
      await SmsService.sendVerification(phoneNumber);
      setCodeSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Error sending code');
    } finally {
      setLoading(false);
    }
  };

  const verifyCode = async (phoneNumber: string, code: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await SmsService.verifyCode(phoneNumber, code);
      setVerified(result.verified);
      return result.verified;
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid code');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    codeSent,
    verified,
    sendCode,
    verifyCode
  };
};

export default usePhoneVerification;
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - SMS enviado |
| 400 | Bad Request - Numero invalido |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - SMS no encontrado |
| 422 | Unprocessable Entity - Validacion fallida |
| 429 | Too Many Requests - Rate limit excedido |
| 500 | Internal Server Error |
| 503 | Service Unavailable - Proveedor no disponible |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Auth: `/docs/models/AUTH.md`
