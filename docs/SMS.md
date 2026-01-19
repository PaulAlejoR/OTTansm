# SMS - Sistema de Mensajes de Texto

## Índice

1. [Resumen](#resumen)
2. [Arquitectura](#arquitectura)
3. [Tipos y Enums](#tipos-y-enums)
4. [API Endpoints](#api-endpoints)
5. [Servicios](#servicios)
6. [Hooks de React](#hooks-de-react)
7. [Páginas de Administración](#páginas-de-administración)
8. [Verificación de Teléfono](#verificación-de-teléfono)
9. [Ejemplos de Uso](#ejemplos-de-uso)
10. [Configuración](#configuración)

---

## Resumen

El módulo **SMS** gestiona todo el sistema de mensajes de texto, incluyendo:

- **Envío de SMS**: Individual y masivo
- **Verificación de teléfono**: Códigos OTP con expiración
- **Múltiples proveedores**: Twilio, Nexmo, AWS SNS, Plivo, MessageBird
- **Estadísticas**: Tasa de entrega, costos, distribución
- **Gestión de proveedores**: Activar/desactivar, pruebas de conectividad

### Características principales

- ✅ Envío de SMS individual y masivo
- ✅ Verificación de teléfono con OTP
- ✅ Soporte para múltiples proveedores
- ✅ Estadísticas de entrega y costos
- ✅ Detección de caracteres Unicode
- ✅ Cálculo de segmentos de mensaje
- ✅ Formateo de números E.164
- ✅ Cache inteligente

---

## Arquitectura

```
src/
├── types/
│   └── sms.types.ts           # Tipos, enums, interfaces, DTOs
├── services/
│   └── sms/
│       ├── sms.api.ts         # Cliente API
│       ├── sms.service.ts     # Servicio con cache y utilidades
│       └── index.ts           # Exports del módulo
├── hooks/
│   └── useSMS.ts              # React Query hooks
└── app/
    └── [locale]/(admin)/admin/
        └── sms/
            └── page.tsx       # Panel de administración SMS
```

---

## Tipos y Enums

### Enums

#### `SmsType`
Tipos de SMS:

```typescript
enum SmsType {
  VERIFICATION = 'verification',     // Verificación de cuenta
  NOTIFICATION = 'notification',     // Notificación general
  MARKETING = 'marketing',           // Marketing/promocional
  ALERT = 'alert',                   // Alertas importantes
  TWO_FACTOR = 'two_factor',         // 2FA
  PASSWORD_RESET = 'password_reset', // Reset de contraseña
  WELCOME = 'welcome',               // Bienvenida
  REMINDER = 'reminder',             // Recordatorio
  TRANSACTIONAL = 'transactional',   // Transaccional
}
```

#### `SmsStatus`
Estados del SMS:

```typescript
enum SmsStatus {
  QUEUED = 'queued',       // En cola
  SENDING = 'sending',     // Enviando
  SENT = 'sent',           // Enviado al proveedor
  DELIVERED = 'delivered', // Entregado
  FAILED = 'failed',       // Fallido
  REJECTED = 'rejected',   // Rechazado
  EXPIRED = 'expired',     // Expirado
}
```

#### `SmsProvider`
Proveedores soportados:

```typescript
enum SmsProvider {
  TWILIO = 'twilio',
  NEXMO = 'nexmo',
  AWS_SNS = 'aws_sns',
  PLIVO = 'plivo',
  MESSAGEBIRD = 'messagebird',
}
```

### Interfaces principales

#### `ISms`
Entidad SMS base:

```typescript
interface ISms {
  id: string;
  userId?: string;
  toNumber: string;
  fromNumber?: string;
  message: string;
  smsType: SmsType;
  status: SmsStatus;
  sentAt?: string;
  deliveredAt?: string;
  failedAt?: string;
  errorMessage?: string;
  errorCode?: string;
  provider?: string;
  externalId?: string;
  cost?: number;
  currency?: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}
```

#### `ISmsStatistics`
Estadísticas:

```typescript
interface ISmsStatistics {
  total: number;
  queued: number;
  sending: number;
  sent: number;
  delivered: number;
  failed: number;
  deliveryRate: number;      // Porcentaje
  totalCost: number;
  byType: Array<{ type: SmsType; count: number }>;
  byProvider: Array<{ provider: string; count: number }>;
}
```

#### `ISmsProviderInfo`
Información del proveedor:

```typescript
interface ISmsProviderInfo {
  name: SmsProvider;
  displayName: string;
  isActive: boolean;
  isDefault: boolean;
  supportedCountries: string[];
  costPerSms: number;
  currency: string;
  features: string[];
  lastHealthCheck?: string;
  healthStatus: 'healthy' | 'degraded' | 'down';
}
```

---

## API Endpoints

### Base URL: `/sms`

### Envío de SMS

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| POST | `/send` | Enviar SMS individual | admin, system |
| POST | `/send/bulk` | Enviar SMS masivo | admin |
| POST | `/send/verification` | Enviar código de verificación | * |
| POST | `/verify` | Verificar código SMS | * |

### Consultas

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| GET | `/` | Listar todos los SMS | admin |
| GET | `/:id` | Obtener SMS por ID | admin |
| GET | `/user/:userId` | SMS de un usuario | admin |
| GET | `/number/:phoneNumber` | SMS a un número | admin |

### Estadísticas

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| GET | `/statistics` | Estadísticas generales | admin |
| GET | `/statistics/by-type` | Por tipo | admin |
| GET | `/statistics/by-provider` | Por proveedor | admin |
| GET | `/statistics/costs` | Costos | admin |

### Proveedores

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| GET | `/providers` | Listar proveedores | admin |
| POST | `/providers/test` | Probar proveedor | admin |
| PATCH | `/providers/:name/toggle` | Activar/desactivar | admin |

### Operaciones

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| POST | `/:id/resend` | Reenviar SMS | admin |
| POST | `/:id/cancel` | Cancelar SMS programado | admin |

---

## Servicios

### `smsApi`

Cliente API para todas las operaciones:

```typescript
import { smsApi } from '@/services/sms';

// Enviar SMS
const result = await smsApi.sendSms({
  toNumber: '+1234567890',
  message: 'Tu código es: 123456',
  smsType: SmsType.VERIFICATION,
  userId: 'user-uuid',
});

// Enviar masivo
const bulk = await smsApi.sendBulkSms({
  numbers: ['+1234567890', '+0987654321'],
  message: 'Promoción especial!',
  smsType: SmsType.MARKETING,
});

// Verificación
await smsApi.sendVerification({
  phoneNumber: '+1234567890',
  codeLength: 6,
  expirationMinutes: 10,
});

// Verificar código
const verified = await smsApi.verifyCode({
  phoneNumber: '+1234567890',
  code: '123456',
});

// Estadísticas
const stats = await smsApi.getStatistics({
  fromDate: '2024-01-01',
  toDate: '2024-01-31',
});
```

### `smsService`

Servicio con utilidades:

```typescript
import { smsService } from '@/services/sms';

// Formatters
const { label, icon, color } = smsService.formatSmsType(SmsType.VERIFICATION);
const statusInfo = smsService.formatSmsStatus(SmsStatus.DELIVERED);
const providerInfo = smsService.formatProvider(SmsProvider.TWILIO);

// Formateo de números
const formatted = smsService.formatPhoneNumber('+1234567890');
// "+1 (234) 567-8901"

// Validación E.164
const isValid = smsService.isValidE164('+1234567890'); // true

// Normalizar a E.164
const normalized = smsService.normalizeToE164('2345678901', '+1');
// "+12345678901"

// Calcular longitud de mensaje
const info = smsService.calculateMessageLength('Hola mundo 👋');
// { length: 12, segments: 1, isUnicode: true, maxLength: 70, remaining: 58 }

// Formateo de costos
const cost = smsService.formatCost(0.0075, 'USD'); // "$0.0075"

// Colores
const rateColor = smsService.getDeliveryRateColor(96.5); // "text-green-400"
const healthColor = smsService.getProviderHealthColor('healthy'); // "text-green-400"
```

---

## Hooks de React

### Query Hooks

```typescript
import {
  useSmsList,
  useInfiniteSmsList,
  useSmsDetail,
  useUserSms,
  useSmsByNumber,
  useSmsStatistics,
  useSmsStatisticsByType,
  useSmsStatisticsByProvider,
  useSmsCosts,
  useSmsProviders,
} from '@/hooks/useSMS';

// Ejemplos
function SmsComponent() {
  // Lista de SMS
  const { data: smsList, isLoading } = useSmsList({
    page: 1,
    limit: 20,
    status: SmsStatus.DELIVERED,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  // Estadísticas
  const { data: stats } = useSmsStatistics();

  // Proveedores
  const { data: providers } = useSmsProviders();

  // Scroll infinito
  const { data, fetchNextPage, hasNextPage } = useInfiniteSmsList();
}
```

### Mutation Hooks

```typescript
import {
  useSendSms,
  useSendBulkSms,
  useSendVerification,
  useVerifyCode,
  useResendSms,
  useCancelSms,
  useTestProvider,
  useToggleProvider,
} from '@/hooks/useSMS';

// Ejemplos
function SmsActions() {
  const sendSms = useSendSms();
  const sendBulk = useSendBulkSms();
  const testProvider = useTestProvider();

  const handleSend = async () => {
    await sendSms.mutateAsync({
      toNumber: '+1234567890',
      message: 'Hola!',
      smsType: SmsType.NOTIFICATION,
    });
  };

  const handleBulk = async () => {
    await sendBulk.mutateAsync({
      numbers: ['+1234567890', '+0987654321'],
      message: 'Mensaje masivo',
      smsType: SmsType.MARKETING,
    });
  };

  const handleTest = async () => {
    await testProvider.mutateAsync('twilio');
  };
}
```

### Utility Hooks

```typescript
import { usePhoneVerification, useSmsFormatters } from '@/hooks/useSMS';

// Hook de verificación completa
function PhoneVerificationFlow() {
  const {
    isSending,
    isVerifying,
    codeSent,
    verified,
    sendError,
    verifyError,
    sendCode,
    verify,
    reset,
  } = usePhoneVerification();

  const handleSendCode = async () => {
    await sendCode({ phoneNumber: '+1234567890' });
  };

  const handleVerify = async (code: string) => {
    await verify({ phoneNumber: '+1234567890', code });
  };
}

// Hook de formatters
function SmsDisplay() {
  const {
    formatSmsType,
    formatSmsStatus,
    formatPhoneNumber,
    formatCost,
    formatRelativeTime,
    calculateMessageLength,
    isValidE164,
    getDeliveryRateColor,
    getStatusBadgeVariant,
  } = useSmsFormatters();
}
```

---

## Páginas de Administración

### `/admin/sms`

Panel completo de administración SMS con 4 tabs:

1. **📊 Resumen (Overview)**
   - Estadísticas generales (total, entregados, tasa, costo)
   - Desglose por estado
   - Distribución por tipo de SMS
   - Distribución por proveedor
   - Indicador visual de tasa de entrega

2. **📱 Mensajes**
   - Lista de todos los SMS
   - Filtros por estado, tipo, número
   - Acciones: reenviar, cancelar
   - Paginación

3. **✏️ Componer**
   - Envío individual
   - Envío masivo (bulk)
   - Selector de tipo de SMS
   - Contador de caracteres y segmentos
   - Detección de Unicode

4. **🔌 Proveedores**
   - Lista de proveedores configurados
   - Estado de salud
   - Costos por SMS
   - Acciones: probar, activar/desactivar

---

## Verificación de Teléfono

### Flujo completo

```typescript
import { usePhoneVerification } from '@/hooks/useSMS';

function PhoneVerificationComponent() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  
  const {
    isSending,
    isVerifying,
    codeSent,
    verified,
    sendError,
    verifyError,
    sendCode,
    verify,
    reset,
  } = usePhoneVerification();

  const handleSendCode = async () => {
    try {
      await sendCode({
        phoneNumber: phone,
        codeLength: 6,
        expirationMinutes: 10,
      });
    } catch (error) {
      console.error('Error enviando código:', error);
    }
  };

  const handleVerify = async () => {
    try {
      const result = await verify({
        phoneNumber: phone,
        code,
      });
      
      if (result.data.verified) {
        console.log('¡Teléfono verificado!');
      }
    } catch (error) {
      console.error('Código inválido:', error);
    }
  };

  if (verified) {
    return <div>✅ Teléfono verificado correctamente</div>;
  }

  return (
    <div>
      {!codeSent ? (
        <>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1234567890"
          />
          <button onClick={handleSendCode} disabled={isSending}>
            {isSending ? 'Enviando...' : 'Enviar código'}
          </button>
          {sendError && <p className="error">{sendError.message}</p>}
        </>
      ) : (
        <>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
            maxLength={6}
          />
          <button onClick={handleVerify} disabled={isVerifying}>
            {isVerifying ? 'Verificando...' : 'Verificar'}
          </button>
          <button onClick={reset}>Cambiar número</button>
          {verifyError && <p className="error">{verifyError.message}</p>}
        </>
      )}
    </div>
  );
}
```

---

## Ejemplos de Uso

### Componente de estadísticas

```tsx
function SmsStatsWidget() {
  const { data: stats, isLoading } = useSmsStatistics();
  const { formatPercentage, getDeliveryRateColor, formatCost } = useSmsFormatters();

  if (isLoading) return <Spinner />;

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="stat-card">
        <p>Total SMS</p>
        <h3>{stats?.data.total.toLocaleString()}</h3>
      </div>
      <div className="stat-card">
        <p>Entregados</p>
        <h3>{stats?.data.delivered.toLocaleString()}</h3>
      </div>
      <div className="stat-card">
        <p>Tasa de Entrega</p>
        <h3 className={getDeliveryRateColor(stats?.data.deliveryRate || 0)}>
          {formatPercentage(stats?.data.deliveryRate || 0)}
        </h3>
      </div>
      <div className="stat-card">
        <p>Costo Total</p>
        <h3>{formatCost(stats?.data.totalCost || 0)}</h3>
      </div>
    </div>
  );
}
```

### Componente de envío con validación

```tsx
function SmsSender() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  const { calculateMessageLength, isValidE164, normalizeToE164 } = useSmsFormatters();
  const sendSms = useSendSms();

  const messageInfo = calculateMessageLength(message);
  const phoneValid = phone ? isValidE164(normalizeToE164(phone)) : false;

  const handleSend = async () => {
    await sendSms.mutateAsync({
      toNumber: normalizeToE164(phone),
      message,
      smsType: SmsType.NOTIFICATION,
    });
  };

  return (
    <div>
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className={phoneValid ? 'valid' : 'invalid'}
      />
      
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      
      <div className="message-info">
        <span>{messageInfo.length} caracteres</span>
        <span>{messageInfo.segments} segmento(s)</span>
        {messageInfo.isUnicode && <span>⚠️ Unicode</span>}
      </div>

      <button 
        onClick={handleSend}
        disabled={!phoneValid || !message || sendSms.isPending}
      >
        Enviar SMS
      </button>
    </div>
  );
}
```

---

## Configuración

### Constantes

```typescript
// Longitud máxima de SMS
const SMS_MAX_LENGTH = {
  SINGLE: 160,           // SMS simple
  CONCATENATED: 320,     // Concatenado
  UNICODE_SINGLE: 70,    // Unicode simple
  UNICODE_CONCATENATED: 134, // Unicode concatenado
};

// Configuración de verificación
const DEFAULT_VERIFICATION_CONFIG = {
  codeLength: 6,         // Longitud del código
  expirationMinutes: 10, // Expiración
  maxAttempts: 3,        // Intentos máximos
};
```

### Códigos de error

| Código | Descripción |
|--------|-------------|
| 200 | OK |
| 201 | SMS enviado |
| 400 | Número inválido |
| 401 | Token inválido |
| 403 | Sin permisos |
| 404 | SMS no encontrado |
| 422 | Validación fallida |
| 429 | Rate limit excedido |
| 500 | Error interno |
| 503 | Proveedor no disponible |

---

## Archivos del módulo

| Archivo | Descripción | Líneas |
|---------|-------------|--------|
| `src/types/sms.types.ts` | Tipos, enums, interfaces, DTOs | ~350 |
| `src/services/sms/sms.api.ts` | Cliente API | ~180 |
| `src/services/sms/sms.service.ts` | Servicio con utilidades | ~300 |
| `src/services/sms/index.ts` | Exports | ~15 |
| `src/hooks/useSMS.ts` | React Query hooks | ~350 |
| `src/app/[locale]/(admin)/admin/sms/page.tsx` | Panel admin | ~650 |

**Total aproximado: ~1,845 líneas de código**

---

## Próximos pasos

- [ ] Añadir templates de mensajes predefinidos
- [ ] Implementar programación de SMS
- [ ] Añadir segmentación de audiencia para marketing
- [ ] Integrar con sistema de notificaciones
- [ ] Añadir reportes exportables (CSV, PDF)
- [ ] Implementar A/B testing para mensajes
