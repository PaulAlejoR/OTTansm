# 🔌 Configuración de Conexión Backend

Este proyecto se conecta al backend de NestJS que puede estar en:

## 🌍 Opciones de Backend

### 1. **Producción - Railway** (Por defecto)
```
https://ott-monolitico-nest-production.up.railway.app/api
```

### 2. **Desarrollo Local**
```
http://localhost:4000/api
```

## ⚙️ Configuración

### Archivo `.env.local` (Ya configurado)

El archivo `.env.local` ya está configurado para apuntar a **Railway**:

```bash
NEXT_PUBLIC_API_URL=https://ott-monolitico-nest-production.up.railway.app/api
NEXT_PUBLIC_WS_URL=wss://ott-monolitico-nest-production.up.railway.app
```

### Cambiar a Backend Local

Si necesitas usar el backend en localhost, edita `.env.local`:

```bash
# Comenta la URL de Railway
# NEXT_PUBLIC_API_URL=https://ott-monolitico-nest-production.up.railway.app/api

# Descomenta la URL local
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_WS_URL=ws://localhost:4000
```

## 🔄 Aplicar Cambios

Después de editar `.env.local`:

```bash
# Detener el servidor
Ctrl + C

# Limpiar cache
Remove-Item -Recurse -Force .next

# Iniciar nuevamente
npm run dev
```

## 🧪 Verificar Conexión

El cliente API mostrará en consola:
```
[ApiClient] Request: {
  method: 'GET',
  url: 'https://ott-monolitico-nest-production.up.railway.app/api/...',
  hasAuthHeader: true
}
```

## 📝 Notas

- El archivo `.env.local` **NO** se sube a Git (está en `.gitignore`)
- Para producción en Vercel, configura las variables en el dashboard
- El frontend siempre usa el puerto **3000**
- El backend en Railway usa **HTTPS/WSS** (seguro)
- El backend local usa **HTTP/WS** (no seguro)
