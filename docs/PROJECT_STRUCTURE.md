# Estructura del Proyecto OTT-Gremlins

Este documento describe la estructura de carpetas y archivos del proyecto OTT-Gremlins, una plataforma de streaming construida con Next.js 14+ (App Router), TypeScript y React.

## 📁 Estructura de Carpetas Principal

```
OTT-gremlins/
├── src/                    # Código fuente de la aplicación
├── public/                 # Archivos estáticos
├── docs/                   # Documentación del proyecto
├── tests/                  # Tests E2E y de integración
├── scripts/                # Scripts de automatización
├── config/                 # Archivos de configuración
├── playwright-report/      # Reportes de Playwright
└── test-results/          # Resultados de tests
```

## 📂 Detalle de Carpetas

### `/src` - Código Fuente

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Rutas internacionalizadas
│   │   ├── (admin)/       # Grupo de rutas admin
│   │   ├── (auth)/        # Grupo de rutas autenticación
│   │   ├── (main)/        # Grupo de rutas principales
│   │   └── layout.tsx     # Layout raíz
│   ├── api/               # API Routes de Next.js
│   ├── layout.tsx         # Layout global
│   └── globals.css        # Estilos globales
│
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes UI base
│   ├── layout/           # Componentes de layout
│   ├── forms/            # Componentes de formularios
│   └── shared/           # Componentes compartidos
│
├── features/             # Funcionalidades por módulo
│   ├── auth/            # Autenticación
│   ├── content/         # Gestión de contenido
│   ├── player/          # Reproductor de video
│   ├── user/            # Gestión de usuarios
│   └── admin/           # Panel administrativo
│
├── lib/                  # Utilidades y configuraciones
│   ├── api/             # Cliente API
│   ├── utils/           # Funciones de utilidad
│   ├── validations/     # Esquemas de validación
│   └── constants/       # Constantes globales
│
├── hooks/                # Custom React Hooks
│   ├── useAuth.ts
│   ├── usePlayer.ts
│   └── useContent.ts
│
├── services/             # Servicios y lógica de negocio
│   ├── api/             # Servicios de API
│   ├── storage/         # Gestión de almacenamiento
│   └── analytics/       # Servicios de analítica
│
├── contexts/             # React Contexts
│   ├── AuthContext.tsx
│   ├── PlayerContext.tsx
│   └── ThemeContext.tsx
│
├── providers/            # React Providers
│   ├── AuthProvider.tsx
│   └── QueryProvider.tsx
│
├── types/                # TypeScript types/interfaces
│   ├── api.ts
│   ├── models.ts
│   └── components.ts
│
├── constants/            # Constantes de la aplicación
│   ├── routes.ts
│   └── config.ts
│
├── data/                 # Data estática/mock
│
└── styles/              # Estilos globales y temas
```

### `/public` - Archivos Estáticos

```
public/
├── assets/              # Assets generales
│   ├── icons/          # Iconos SVG
│   ├── images/         # Imágenes
│   └── fonts/          # Fuentes personalizadas
│
├── locales/            # Archivos de traducción i18n
│   ├── en/
│   ├── es/
│   └── pt/
│
├── image/              # Imágenes de contenido
│
├── manifest.json       # PWA Manifest
├── robots.txt          # Configuración SEO
├── sitemap.xml         # Sitemap
├── sw.js              # Service Worker
└── offline.html       # Página offline
```

### `/docs` - Documentación

```
docs/
├── README.md                      # Índice de documentación
├── GETTING_STARTED.md             # Guía de inicio
├── SETUP.md                       # Configuración del proyecto
├── CONTRIBUTING.md                # Guía de contribución
├── CHANGELOG.md                   # Registro de cambios
├── FAQ.md                         # Preguntas frecuentes
├── TROUBLESHOOTING.md             # Solución de problemas
│
├── api/                           # Documentación API
│   └── openapi.json              # Especificación OpenAPI
│
├── architecture/                  # Arquitectura del sistema
│   ├── MICROSERVICES_ARCHITECTURE.md
│   └── BACKEND_IMPLEMENTATION.md
│
├── components/                    # Documentación de componentes
│
├── features/                      # Documentación de features
│   ├── CONTENT.md
│   ├── CHANNEL.md
│   ├── NOTIFICATION.md
│   ├── RECOMMENDATION.md
│   └── MODERATION.md
│
├── guides/                        # Guías de desarrollo
│   ├── I18N.md
│   ├── BACKEND_CONNECTION.md
│   └── CI_CD.md
│
├── security/                      # Documentación de seguridad
│
├── testing/                       # Guías de testing
│
└── performance/                   # Optimización y performance
```

### `/tests` - Tests

```
tests/
├── e2e/                # Tests End-to-End
│   ├── auth/
│   ├── content/
│   └── player/
│
├── integration/        # Tests de integración
│
├── fixtures/          # Datos de prueba
│
└── utils/            # Utilidades de testing
```

### `/scripts` - Scripts de Automatización

```
scripts/
├── analyze-bundle.ts         # Análisis del bundle
├── check-translations.ts     # Validación de traducciones
├── deploy.sh                 # Script de despliegue
├── lighthouse-audit.ts       # Auditoría de performance
├── type-check.ts            # Verificación de tipos
├── validate-build.mjs       # Validación de build
├── validate-env.mjs         # Validación de variables de entorno
│
├── build/                   # Scripts de build
├── dev/                     # Scripts de desarrollo
└── generators/              # Generadores de código
```

### `/config` - Configuraciones

```
config/
├── jest.config.js           # Configuración Jest
├── jest.setup.js            # Setup de Jest
├── playwright.config.ts     # Configuración Playwright
├── sentry.config.ts         # Configuración Sentry
├── testing-library.ts       # Setup Testing Library
├── webpack.config.js        # Configuración Webpack
└── storybook/              # Configuración Storybook
```

## 📄 Archivos de Configuración Raíz

### Configuración del Proyecto

| Archivo | Descripción |
|---------|-------------|
| `package.json` | Dependencias y scripts del proyecto |
| `pnpm-lock.yaml` | Lock file de pnpm |
| `pnpm-workspace.yaml` | Configuración de workspace pnpm |
| `turbo.json` | Configuración de Turborepo |

### TypeScript

| Archivo | Descripción |
|---------|-------------|
| `tsconfig.json` | Configuración principal de TypeScript |
| `tsconfig.build.json` | Config TypeScript para build |
| `tsconfig.test.json` | Config TypeScript para tests |
| `next-env.d.ts` | Tipos de Next.js |

### Next.js

| Archivo | Descripción |
|---------|-------------|
| `next.config.ts` | Configuración de Next.js |
| `vercel.json` | Configuración de Vercel |

### Styling

| Archivo | Descripción |
|---------|-------------|
| `tailwind.config.js` | Configuración de Tailwind CSS |
| `postcss.config.js` | Configuración de PostCSS |

### Testing

| Archivo | Descripción |
|---------|-------------|
| `vitest.config.ts` | Configuración de Vitest |
| `playwright.config.ts` | Configuración principal de Playwright |
| `playwright.a11y.config.ts` | Config de tests de accesibilidad |
| `playwright.visual.config.ts` | Config de tests visuales |
| `lighthouse.config.js` | Configuración de Lighthouse |

### Code Quality

| Archivo | Descripción |
|---------|-------------|
| `eslint.config.mjs` | Configuración de ESLint |
| `commitlint.config.js` | Configuración de CommitLint |

### DevOps

| Archivo | Descripción |
|---------|-------------|
| `Dockerfile` | Dockerfile de producción |
| `Dockerfile.dev` | Dockerfile de desarrollo |
| `docker-compose.yml` | Compose de producción |
| `docker-compose.dev.yml` | Compose de desarrollo |
| `docker-compose.test.yml` | Compose para testing |
| `bitbucket-pipelines.yml` | Configuración CI/CD |
| `nginx.conf` | Configuración NGINX producción |
| `nginx.dev.conf` | Configuración NGINX desarrollo |

### Monitoring

| Archivo | Descripción |
|---------|-------------|
| `sentry.client.config.ts` | Config Sentry cliente |
| `sentry.server.config.ts` | Config Sentry servidor |
| `sentry.edge.config.ts` | Config Sentry edge |

### Análisis

| Archivo | Descripción |
|---------|-------------|
| `bundle-analyzer.config.js` | Análisis de bundle |
| `lighthouse.json` | Resultados de Lighthouse |

### Otros

| Archivo | Descripción |
|---------|-------------|
| `README.md` | Documentación principal |
| `LICENSE` | Licencia del proyecto |
| `CODE_OF_CONDUCT.md` | Código de conducta |
| `humans.txt` | Información del equipo |
| `robots.txt` | Configuración para crawlers |
| `security.txt` | Información de seguridad |
| `sitemap-index.xml` | Índice de sitemaps |

## 🏗️ Convenciones de Estructura

### Naming Conventions

#### Archivos
- **Componentes**: `PascalCase.tsx` (ej: `VideoPlayer.tsx`)
- **Hooks**: `camelCase.ts` con prefijo `use` (ej: `useAuth.ts`)
- **Utils**: `camelCase.ts` (ej: `formatDate.ts`)
- **Constants**: `UPPER_SNAKE_CASE.ts` (ej: `API_ROUTES.ts`)
- **Types**: `camelCase.ts` o `PascalCase.ts` (ej: `user.types.ts`)
- **Tests**: `*.test.ts` o `*.spec.ts`

#### Carpetas
- **Lowercase con guiones**: `kebab-case` (ej: `user-profile/`)
- **Features**: Singular (ej: `auth/`, `player/`)

### Organización de Componentes

Cada componente complejo debe tener su propia carpeta:

```
components/
└── VideoPlayer/
    ├── index.ts              # Barrel export
    ├── VideoPlayer.tsx       # Componente principal
    ├── VideoPlayer.test.tsx  # Tests
    ├── VideoPlayer.types.ts  # Types específicos
    ├── VideoPlayer.styles.ts # Estilos (si usa CSS-in-JS)
    ├── Controls.tsx          # Subcomponente
    └── hooks/
        └── useVideoControls.ts
```

### Organización de Features

Cada feature debe ser autocontenida:

```
features/
└── auth/
    ├── index.ts              # Barrel export
    ├── components/           # Componentes específicos
    ├── hooks/               # Hooks específicos
    ├── services/            # Servicios API
    ├── types/               # Types específicos
    ├── utils/               # Utilidades
    └── constants/           # Constantes
```

### Rutas de la Aplicación (App Router)

```
app/
├── [locale]/               # Rutas internacionalizadas
│   ├── (auth)/            # Grupo: Autenticación
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   │
│   ├── (main)/            # Grupo: Aplicación principal
│   │   ├── home/
│   │   ├── content/
│   │   │   └── [id]/
│   │   ├── channels/
│   │   ├── live/
│   │   ├── profile/
│   │   └── search/
│   │
│   ├── (admin)/           # Grupo: Administración
│   │   ├── dashboard/
│   │   ├── content/
│   │   ├── users/
│   │   └── analytics/
│   │
│   ├── layout.tsx         # Layout con locale
│   ├── page.tsx           # Página raíz
│   └── not-found.tsx      # 404
│
└── api/                   # API Routes
    ├── auth/
    ├── content/
    └── webhooks/
```

## 🚀 Archivos Esenciales del Proyecto

### Mínimo Requerido para Inicio

#### Configuración Base
- ✅ `package.json`
- ✅ `tsconfig.json`
- ✅ `next.config.ts`
- ✅ `.env.local` (no commiteado)

#### Código Fuente Mínimo
- ✅ `src/app/layout.tsx`
- ✅ `src/app/page.tsx`
- ✅ `src/app/globals.css`

#### Docker (Opcional)
- ✅ `Dockerfile`
- ✅ `docker-compose.yml`

#### Git
- ✅ `.gitignore`
- ✅ `README.md`

## 📝 Variables de Entorno

El proyecto debe incluir:

```
.env.example          # Template de variables (commiteado)
.env.local           # Variables locales (NO commiteado)
.env.development     # Variables de desarrollo
.env.production      # Variables de producción
```

## 🔒 Archivos Sensibles (No Commitear)

Asegurar que `.gitignore` incluya:

```
.env*.local
.env.production
.env.development
node_modules/
.next/
out/
dist/
build/
*.log
.DS_Store
coverage/
test-results/
playwright-report/
.turbo/
```

## 📚 Documentación Requerida

Cada proyecto debe tener al mínimo:

1. ✅ `README.md` - Overview del proyecto
2. ✅ `docs/GETTING_STARTED.md` - Cómo empezar
3. ✅ `docs/SETUP.md` - Configuración detallada
4. ✅ `docs/CONTRIBUTING.md` - Guía de contribución
5. ✅ `docs/API_DATA_STRUCTURE.md` - Estructura de datos
6. ✅ `docs/CHANGELOG.md` - Historial de cambios

## 🧪 Testing

La estructura de tests debe reflejar la de `src/`:

```
tests/
├── e2e/
│   └── [feature]/
│       └── [test-case].spec.ts
│
├── integration/
│   └── [feature]/
│       └── [test-case].test.ts
│
└── unit/
    └── [component]/
        └── [component].test.tsx
```

## 📦 Build Artifacts

Carpetas generadas (no commitear):

- `.next/` - Build de Next.js
- `out/` - Export estático
- `dist/` - Distribución
- `coverage/` - Cobertura de tests
- `playwright-report/` - Reportes Playwright
- `test-results/` - Resultados de tests
- `.turbo/` - Cache de Turborepo

## 🔄 Scripts Comunes

El `package.json` debe incluir scripts para:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "test": "vitest",
    "test:e2e": "playwright test",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "docker:dev": "docker-compose -f docker-compose.dev.yml up",
    "docker:build": "docker build -t ott-gremlins ."
  }
}
```

## 📐 Principios de Organización

1. **Colocation**: Mantener archivos relacionados cerca
2. **Feature-based**: Organizar por features, no por tipo de archivo
3. **Separation of Concerns**: Separar lógica de presentación
4. **Reusability**: Componentes y utils reutilizables en carpetas compartidas
5. **Scalability**: Estructura que crece sin reorganización masiva

## 🔗 Referencias

- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Project Structure](https://nextjs.org/docs/getting-started/project-structure)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

---

**Última actualización**: Enero 2026  
**Versión**: 1.0.0
