# 📁 Estructura del Proyecto OTT-Gremlins

## 📋 Información General

**Nombre del Proyecto:** OTT-Gremlins  
**Tipo:** Plataforma de Streaming OTT (Over-The-Top)  
**Framework:** Next.js 16.0.10  
**Versión:** 0.1.0  
**Lenguaje Principal:** TypeScript  
**Gestor de Paquetes:** pnpm (con workspaces)

---

## 🎯 Descripción

Plataforma de streaming Over-The-Top construida con Next.js que incluye funcionalidades de:

- Transmisión de video en vivo
- Gestión de contenido multimedia
- Sistema de usuarios y autenticación
- Panel de administración
- Sistema de notificaciones
- Integración con YouTube
- Transcodificación de video
- Sistema de comentarios y suscripciones

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Directorios Raíz

```
OTT-gremlins/
│
├── 📂 src/                        # Código fuente principal
├── 📂 public/                     # Archivos estáticos públicos
├── 📂 docs/                       # Documentación del proyecto
├── 📂 tests/                      # Tests end-to-end
├── 📂 scripts/                    # Scripts de automatización
├── 📂 config/                     # Configuraciones del proyecto
├── 📂 playwright-report/          # Reportes de pruebas
├── 📂 test-results/               # Resultados de tests
│
├── 📄 package.json                # Dependencias y scripts
├── 📄 pnpm-workspace.yaml         # Configuración de workspaces
├── 📄 next.config.ts              # Configuración de Next.js
├── 📄 tsconfig.json               # Configuración de TypeScript
├── 📄 tailwind.config.js          # Configuración de Tailwind CSS
├── 📄 vitest.config.ts            # Configuración de Vitest
├── 📄 playwright.config.ts        # Configuración de Playwright
├── 📄 eslint.config.mjs           # Configuración de ESLint
├── 📄 commitlint.config.js        # Configuración de Commitlint
├── 📄 turbo.json                  # Configuración de Turborepo
│
├── 🐳 Dockerfile                  # Imagen Docker producción
├── 🐳 Dockerfile.dev              # Imagen Docker desarrollo
├── 🐳 docker-compose.yml          # Orquestación producción
├── 🐳 docker-compose.dev.yml      # Orquestación desarrollo
├── 🐳 docker-compose.test.yml     # Orquestación testing
│
├── 🚀 bitbucket-pipelines.yml     # CI/CD Bitbucket
├── 🔒 sentry.*.config.ts          # Configuración Sentry
└── 📝 README.md                   # Documentación principal
```

---

## 📦 Directorio `/src`

### Estructura General

```
src/
│
├── 📂 app/                        # App Router de Next.js
│   ├── api/                       # API Routes
│   ├── [locale]/                  # Rutas internacionalizadas
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── loading.tsx
│
├── 📂 components/                 # Componentes de UI
│   ├── admin/                     # Componentes del panel admin
│   ├── cards/                     # Tarjetas de contenido
│   ├── category/                  # Componentes de categorías
│   ├── common/                    # Componentes comunes
│   ├── design-system/             # Sistema de diseño
│   ├── features/                  # Componentes de características
│   ├── layout/                    # Componentes de layout
│   ├── search/                    # Componentes de búsqueda
│   ├── shared/                    # Componentes compartidos
│   ├── ui/                        # Componentes UI base
│   └── index.ts                   # Exports centralizados
│
├── 📂 features/                   # Módulos de funcionalidades
│   ├── admin/                     # Funcionalidad administrativa
│   ├── analytics/                 # Análisis y métricas
│   ├── auth/                      # Autenticación
│   ├── channel/                   # Gestión de canales
│   ├── comment/                   # Sistema de comentarios
│   ├── notification/              # Sistema de notificaciones
│   ├── playlist/                  # Gestión de playlists
│   ├── profile/                   # Perfiles de usuario
│   ├── schedule/                  # Programación de contenido
│   ├── search/                    # Funcionalidad de búsqueda
│   ├── stream/                    # Streaming en vivo
│   ├── subscription/              # Sistema de suscripciones
│   ├── transcoding/               # Transcodificación de video
│   ├── video/                     # Gestión de videos
│   └── youtube/                   # Integración con YouTube
│
├── 📂 hooks/                      # Custom React Hooks
├── 📂 lib/                        # Bibliotecas y utilidades
├── 📂 services/                   # Servicios y API clients
├── 📂 store/                      # Estado global (stores)
├── 📂 contexts/                   # React Contexts
├── 📂 providers/                  # Providers de React
├── 📂 constants/                  # Constantes globales
├── 📂 types/                      # Definiciones de TypeScript
├── 📂 data/                       # Datos estáticos
├── 📂 styles/                     # Estilos globales
└── 📄 proxy.ts                    # Configuración de proxy
```

---

## 📚 Directorio `/docs`

### Documentación Organizada

```
docs/
│
├── 📄 README.md                   # Índice de documentación
├── 📄 GETTING_STARTED.md          # Guía de inicio rápido
├── 📄 SETUP.md                    # Configuración del proyecto
├── 📄 CONTRIBUTING.md             # Guía de contribución
├── 📄 CHANGELOG.md                # Registro de cambios
├── 📄 FAQ.md                      # Preguntas frecuentes
├── 📄 TROUBLESHOOTING.md          # Solución de problemas
│
├── 📂 architecture/               # Arquitectura del sistema
│   └── MICROSERVICES_ARCHITECTURE.md
│
├── 📂 features/                   # Documentación de características
│   ├── CONTENT.md
│   ├── CHANNEL.md
│   ├── NOTIFICATION.md
│   ├── RECOMMENDATION.md
│   ├── SCHEDULER.md
│   ├── MODERATION.md
│   ├── SOCIAL.md
│   ├── SMS.md
│   ├── ADS.md
│   └── REPORTING.md
│
├── 📂 api/                        # Documentación de API
│   ├── openapi.json
│   ├── API_DATA_STRUCTURE.md
│   ├── BACKEND_API_CONFIGURATION.md
│   └── BACKEND_CONNECTION.md
│
├── 📂 guides/                     # Guías de desarrollo
│   ├── I18N.md                    # Internacionalización
│   ├── BACKEND_IMPLEMENTATION.md
│   ├── CATEGORY_FRONTEND.md
│   └── PROJECT_STRUCTURE.md
│
├── 📂 deployment/                 # Despliegue
│   └── CI_CD.md
│
├── 📂 testing/                    # Testing
│   ├── ACCESSIBILITY.md
│   └── CONSOLE_ERRORS.md
│
├── 📂 security/                   # Seguridad
├── 📂 performance/                # Rendimiento
├── 📂 components/                 # Componentes
├── 📂 model/                      # Modelos de datos
└── 📄 SENTRY.md                   # Monitoreo con Sentry
```

---

## 🌐 Directorio `/public`

### Archivos Públicos y Assets

```
public/
│
├── 📂 assets/                     # Assets generales
├── 📂 image/                      # Imágenes
├── 📂 locales/                    # Archivos de traducción
├── 📂 Recursos_home/              # Recursos del home
├── 📂 Recursos-carousel/          # Recursos del carrusel
├── 📂 Recursos-Live/              # Recursos de live streams
│
├── 📄 manifest.json               # PWA manifest
├── 📄 browserconfig.xml           # Config IE/Edge
├── 📄 robots.txt                  # Robots SEO
├── 📄 sitemap.xml                 # Sitemap SEO
├── 📄 sw.js                       # Service Worker
└── 📄 offline.html                # Página offline
```

---

## ⚙️ Directorio `/config`

### Configuraciones del Proyecto

```
config/
│
├── 📄 jest.config.js              # Configuración Jest
├── 📄 jest.setup.js               # Setup de Jest
├── 📄 playwright.config.ts        # Config Playwright
├── 📄 sentry.config.ts            # Config Sentry
├── 📄 testing-library.ts          # Config Testing Library
├── 📄 webpack.config.js           # Config Webpack
└── 📂 storybook/                  # Configuración Storybook
```

---

## 🔧 Directorio `/scripts`

### Scripts de Automatización

```
scripts/
│
├── 📄 analyze-bundle.ts           # Análisis del bundle
├── 📄 check-translations.ts       # Verificar traducciones
├── 📄 lighthouse-audit.ts         # Auditoría Lighthouse
├── 📄 performance-budget.ts       # Presupuesto de rendimiento
├── 📄 type-check.ts               # Verificación de tipos
├── 📄 validate-build.mjs          # Validar build
├── 📄 validate-env.mjs            # Validar variables de entorno
├── 📄 lint-staged.ts              # Lint staged files
├── 📄 pre-commit.mjs              # Hook pre-commit
├── 📄 deploy.sh                   # Script de despliegue
├── 📄 deploy.mjs                  # Script de despliegue (JS)
│
├── 📂 build/                      # Scripts de build
├── 📂 dev/                        # Scripts de desarrollo
└── 📂 generators/                 # Generadores de código
```

---

## 🧪 Testing

### Estructura de Pruebas

```
tests/                             # Tests E2E con Playwright
test-results/                      # Resultados de tests
playwright-report/                 # Reportes de Playwright
│   ├── index.html
│   ├── a11y/                      # Tests de accesibilidad
│   └── visual/                    # Tests visuales
```

### Configuraciones de Testing

- **Unit Tests:** Vitest (`vitest.config.ts`)
- **E2E Tests:** Playwright (`playwright.config.ts`)
- **Accessibility Tests:** Axe-core (`playwright.a11y.config.ts`)
- **Visual Regression:** Playwright (`playwright.visual.config.ts`)

---

## 🛠️ Stack Tecnológico

### Frontend Core

- **Framework:** Next.js 16.0.10 (App Router)
- **React:** 19.2.1
- **TypeScript:** Configurado
- **Styling:** Tailwind CSS v4

### Gestión de Estado y Datos

- **State Management:** Zustand (store/)
- **Server State:** TanStack Query (React Query) v5
- **Context API:** React Context (contexts/)

### UI y Diseño

- **CSS Framework:** Tailwind CSS
- **Icons:** Lucide React, React Icons
- **Carousel:** Swiper 12
- **Themes:** next-themes

### Testing

- **Unit Testing:** Vitest
- **E2E Testing:** Playwright
- **Component Testing:** Testing Library
- **Accessibility:** Axe-core
- **Visual Regression:** Playwright

### Calidad de Código

- **Linter:** ESLint v9
- **Formatter:** Prettier
- **Type Checking:** TypeScript
- **Git Hooks:** Husky
- **Staged Files:** lint-staged
- **Commit Linting:** Commitlint

### Monitoreo y Analytics

- **Error Tracking:** Sentry (client, server, edge)
- **Performance:** Lighthouse
- **Bundle Analysis:** Webpack Bundle Analyzer

### DevOps

- **Containerización:** Docker + Docker Compose
- **CI/CD:** Bitbucket Pipelines
- **Build Tool:** Turbo (Turborepo)
- **Package Manager:** pnpm (workspaces)
- **Reverse Proxy:** Nginx

### Utilidades

- **Validation:** Zod
- **Date Handling:** date-fns
- **HTTP Client:** Fetch API / TanStack Query

---

## 🚀 Scripts Disponibles

### Desarrollo

```bash
pnpm dev                    # Iniciar servidor de desarrollo
pnpm build                  # Build de producción
pnpm start                  # Iniciar servidor de producción
```

### Testing

```bash
pnpm test                   # Tests unitarios (watch mode)
pnpm test:unit              # Tests unitarios (run once)
pnpm test:ci                # Tests con coverage
pnpm test:ui                # UI de Vitest
pnpm test:e2e               # Tests E2E con Playwright
pnpm test:e2e:ui            # UI de Playwright
pnpm test:a11y              # Tests de accesibilidad
pnpm test:visual            # Tests de regresión visual
```

### Calidad de Código

```bash
pnpm lint                   # Ejecutar ESLint
pnpm lint:fix               # Corregir errores de ESLint
pnpm format                 # Formatear código con Prettier
pnpm format:check           # Verificar formato
pnpm type-check             # Verificar tipos TypeScript
pnpm validate               # Ejecutar todas las validaciones
```

### Utilidades

```bash
pnpm clean                  # Limpiar .next y .turbo
pnpm validate:env           # Validar variables de entorno
pnpm validate:build         # Validar build
pnpm precommit              # Hook pre-commit (lint-staged)
```

---

## 🐳 Docker

### Archivos Docker

- **Dockerfile:** Imagen de producción optimizada
- **Dockerfile.dev:** Imagen para desarrollo
- **docker-compose.yml:** Orquestación producción
- **docker-compose.dev.yml:** Orquestación desarrollo
- **docker-compose.test.yml:** Orquestación para testing

### Nginx

- **nginx.conf:** Configuración de producción
- **nginx.dev.conf:** Configuración de desarrollo

---

## 🌍 Internacionalización (i18n)

El proyecto está configurado para soportar múltiples idiomas:

- Archivos de traducción en `/public/locales/`
- Rutas con locale: `/app/[locale]/`
- Documentación en `/docs/I18N.md`

---

## 🔐 Seguridad

### Archivos de Seguridad

- **security.txt:** Política de seguridad
- **robots.txt:** Control de crawlers
- **humans.txt:** Créditos del equipo

### Monitoreo

- Sentry configurado para client, server y edge
- Tracking de errores en tiempo real
- Performance monitoring

---

## 📊 Performance y Optimización

### Herramientas Configuradas

- **Lighthouse:** Auditorías automáticas
- **Bundle Analyzer:** Análisis de tamaño del bundle
- **Performance Budget:** Presupuesto de rendimiento
- **Turbo:** Build system optimizado

### Archivos de Configuración

- `lighthouse.config.js`
- `bundle-analyzer.config.js`
- `turbo.json`

---

## 🔄 CI/CD

### Pipeline

- **Bitbucket Pipelines:** `bitbucket-pipelines.yml`
- Automatización de:
  - Linting
  - Type checking
  - Tests unitarios
  - Tests E2E
  - Build
  - Deploy

### Scripts de Deploy

- `scripts/deploy.sh`
- `scripts/deploy.mjs`

---

## 📱 PWA (Progressive Web App)

El proyecto está configurado como PWA:

- **manifest.json:** Manifiesto de la aplicación
- **sw.js:** Service Worker
- **offline.html:** Página offline
- **browserconfig.xml:** Config para Windows

---

## 🎨 Sistema de Diseño

Ubicado en `/src/components/design-system/`

- Componentes base reutilizables
- Sistema de tokens
- Guías de estilo
- Componentes atómicos

---

## 📝 Convenciones del Proyecto

### Commits

- Configurado con Commitlint
- Convenciones: Conventional Commits
- Validación automática en pre-commit

### Código

- ESLint con reglas estrictas
- Prettier para formato consistente
- TypeScript estricto
- Hooks de Git para validación

---

## 📖 Documentación Adicional

Para información detallada sobre características específicas, consulta:

- **Inicio Rápido:** [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md)
- **Configuración:** [docs/SETUP.md](docs/SETUP.md)
- **Contribución:** [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)
- **API:** [docs/api/](docs/api/)
- **Features:** [docs/features/](docs/features/)
- **Troubleshooting:** [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)

---

## 👥 Contribución

Para contribuir al proyecto:

1. Lee [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)
2. Sigue las convenciones de código
3. Asegúrate de que todos los tests pasen
4. Usa commits convencionales

---

## 📄 Licencias y Documentos

- **LICENSE:** Licencia del proyecto
- **CODE_OF_CONDUCT.md:** Código de conducta
- **CHANGELOG.md:** Registro de cambios (en docs/)

---

## 🔗 Enlaces Útiles

- **Next.js:** https://nextjs.org
- **React:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **TanStack Query:** https://tanstack.com/query
- **Playwright:** https://playwright.dev
- **Vitest:** https://vitest.dev

---

**Última actualización:** Enero 2026  
**Mantenido por:** Equipo OTT-Gremlins
