# 🐛 Solución a Errores de Consola

## ❌ Errores y Warnings Actuales

### 1. **[DEPRECATED] Zustand Default Export**
```
Default export is deprecated. Instead use `import { create } from 'zustand'`.
```

**Causa**: Una dependencia en `node_modules` usa la sintaxis antigua de Zustand.

**Solución**: 
- ✅ No requiere acción - es un warning de una librería externa
- 🔄 Se resolverá automáticamente cuando la dependencia se actualice
- ⚠️ No afecta la funcionalidad de la aplicación

---

### 2. **Failed to load resource: 400 - Imágenes Placeholder**
```
image:1 Failed to load resource: the server responded with a status of 400 ()
/api/placeholder/300/450
```

**Causa**: Las URLs `/api/placeholder/` son datos de ejemplo que no existen como endpoints reales.

**✅ Solución Implementada**:

Creamos `src/lib/utils/placeholder.ts` con funciones que generan URLs de placeholder válidas:

```typescript
import { getVideoPlaceholder, getChannelPlaceholder } from '@/lib/utils';

// En lugar de:
thumbnailUrl: '/api/placeholder/300/450'

// Usar:
thumbnailUrl: getVideoPlaceholder(300, 450)
```

**Archivos que necesitan actualización**:
- ✅ `src/lib/utils/placeholder.ts` - Creado
- ✅ `src/lib/utils.ts` - Exportado
- ⏳ `src/app/[locale]/(main)/inicio/page.tsx` - Pendiente
- ⏳ `src/app/[locale]/(main)/explorar/page.tsx` - Pendiente

**Cómo aplicar**:

1. Importar las funciones:
```typescript
import { getVideoPlaceholder, getChannelPlaceholder } from '@/lib/utils';
```

2. Reemplazar las URLs:
```typescript
// Antes
thumbnailUrl: '/api/placeholder/300/450'

// Después
thumbnailUrl: getVideoPlaceholder(300, 450)
```

**Servicios de Placeholder Disponibles**:
- `https://via.placeholder.com/300x450` (Por defecto)
- `https://placehold.co/300x450` (Alternativa)
- Data URI SVG (Sin internet)

---

### 3. **🔑 No Token Found**
```
[Channel ensureAuthToken] Direct accessToken: Not found
[Channel ensureAuthToken] auth-storage: Not found  
[Channel ensureAuthToken] No token found
```

**Causa**: Usuario no ha iniciado sesión.

**Solución**:
- ✅ **Es comportamiento normal** - no es un error
- 🔐 El token aparecerá cuando el usuario haga login
- ℹ️ Estos logs son informativos, no errores

**Para reducir el ruido en consola** (opcional):

Editar `src/services/channel/channel.api.ts` línea ~42:

```typescript
// Cambiar console.log por console.debug
console.debug('🔑 [Channel ensureAuthToken] No token found');
```

---

## 🔧 Pasos para Aplicar las Correcciones

1. **Actualizar páginas con placeholders**:
```bash
# Las páginas que usan /api/placeholder/ necesitan ser actualizadas
# Ver lista arriba en "Archivos que necesitan actualización"
```

2. **Reiniciar el servidor**:
```bash
# Detener con Ctrl+C
Remove-Item -Recurse -Force .next
npm run dev
```

3. **Verificar en consola**:
- ✅ Las imágenes deberían cargar desde `via.placeholder.com`
- ✅ Solo verás el warning de Zustand (inevitable)
- ℹ️ Los mensajes de "No token found" son normales

---

## 📊 Estado de las Correcciones

| Problema | Estado | Acción Requerida |
|----------|--------|------------------|
| Zustand warning | ✅ Ignorar | Ninguna (warning externo) |
| Placeholder 400 | ⏳ Parcial | Actualizar páginas con imports |
| No token found | ✅ Normal | Ninguna (es informativo) |

---

## 🎯 Próximos Pasos

Si quieres eliminar completamente los errores de placeholder:

1. Buscar todas las referencias a `/api/placeholder/`:
```bash
grep -r "/api/placeholder/" src/app
```

2. Reemplazar con las funciones helper:
```typescript
import { getVideoPlaceholder } from '@/lib/utils';
thumbnailUrl: getVideoPlaceholder(300, 450)
```

3. O usar un buscar y reemplazar global en VS Code:
- Buscar: `'/api/placeholder/(\d+)/(\d+)'`
- Reemplazar: `getVideoPlaceholder($1, $2)` (requiere regex)
