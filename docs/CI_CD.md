# Configuración CI/CD con Bitbucket Pipelines

Este documento describe la configuración de CI/CD implementada para el proyecto usando Bitbucket
Pipelines.

## 📋 Contenido

- [Descripción General](#descripción-general)
- [Configuración](#configuración)
- [Pipelines Disponibles](#pipelines-disponibles)
- [Variables de Entorno](#variables-de-entorno)
- [Pasos del Pipeline](#pasos-del-pipeline)
- [Despliegue](#despliegue)

## Descripción General

El archivo `bitbucket-pipelines.yml` define flujos de trabajo automatizados para:

- ✅ Instalación de dependencias
- ✅ Linting de código
- ✅ Verificación de tipos (TypeScript)
- ✅ Pruebas unitarias con coverage
- ✅ Build del proyecto
- ✅ Pruebas E2E (Playwright)
- ✅ Pruebas de accesibilidad
- ✅ Auditoría de seguridad
- ✅ Despliegue a staging/production

## Configuración

### Imagen Base

```yaml
image: node:20
```

Se utiliza Node.js 20 como imagen base para la mayoría de los pasos.

### Caché

Se configuran dos tipos de caché para optimizar los tiempos de build:

- **pnpm**: `~/.pnpm-store`
- **node**: `node_modules`

### Memoria

Los servicios Docker están configurados con 3GB de RAM:

```yaml
services:
  docker:
    memory: 3072
```

## Pipelines Disponibles

### 1. Default Pipeline

Se ejecuta en cualquier branch que no tenga una configuración específica:

1. Instalar dependencias
2. Lint + Type Check + Security Check (en paralelo)
3. Unit Tests
4. Build

### 2. Branch: main

Pipeline para la rama principal con tests completos:

1. Instalar dependencias
2. Lint + Type Check + Security Check (en paralelo)
3. Unit Tests
4. Build
5. E2E Tests
6. Accessibility Tests
7. Deploy to Staging

### 3. Branch: production

Pipeline para despliegue a producción (con aprobación manual):

1. Todos los pasos de validación
2. Deploy to Production (requiere aprobación manual)

### 4. Pull Requests

Pipeline ligero para PRs:

1. Instalar dependencias
2. Lint + Type Check (en paralelo)
3. Unit Tests
4. Build

### 5. Tags (v\*)

Para releases versionados:

1. Validación completa
2. Deploy to Production

### 6. Custom Pipelines

#### run-all-tests

Ejecuta todos los tipos de tests disponibles:

- Unit Tests
- E2E Tests
- Accessibility Tests
- Visual Regression Tests

#### security-scan

Ejecuta auditorías de seguridad y verifica dependencias obsoletas.

## Variables de Entorno

### Variables Requeridas

Configura las siguientes variables en **Bitbucket Settings > Pipelines > Repository Variables**:

#### Para Despliegue (Vercel)

```bash
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id
```

#### Para Sentry (opcional)

```bash
SENTRY_AUTH_TOKEN=your_sentry_token
SENTRY_ORG=your_sentry_org
SENTRY_PROJECT=your_sentry_project
```

#### Variables de Entorno de la Aplicación

```bash
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_APP_ENV=production
# Agregar otras variables según sea necesario
```

### Configurar Variables en Bitbucket

1. Ve a **Repository Settings**
2. Selecciona **Pipelines > Repository Variables**
3. Agrega cada variable con su valor
4. Marca como **Secured** las variables sensibles

## Pasos del Pipeline

### Install Dependencies

```bash
npm install -g pnpm@latest
pnpm install --frozen-lockfile
```

Instala pnpm globalmente y las dependencias del proyecto.

### Lint

```bash
pnpm lint
```

Ejecuta ESLint para verificar la calidad del código.

### Type Check

```bash
pnpm type-check
```

Verifica los tipos de TypeScript sin compilar.

### Unit Tests

```bash
pnpm test:ci
```

Ejecuta las pruebas unitarias con Vitest y genera reporte de coverage.

### Build

```bash
pnpm build
```

Construye la aplicación Next.js para producción.

### E2E Tests

```bash
npx playwright install --with-deps
pnpm test:e2e
```

Ejecuta pruebas end-to-end con Playwright.

### Accessibility Tests

```bash
pnpm test:a11y
```

Verifica accesibilidad usando Axe Core con Playwright.

### Security Check

```bash
pnpm audit --audit-level=high || true
```

Audita las dependencias en busca de vulnerabilidades.

## Despliegue

### Staging

El despliegue a staging se ejecuta automáticamente cuando se hace push a `main`.

### Production

El despliegue a producción requiere:

- Push a branch `production`, o
- Crear un tag con formato `v*` (ej: `v1.0.0`), o
- Aprobación manual en el pipeline

### Configurar Despliegue con Vercel

1. **Obtener Token de Vercel**:

   ```bash
   npx vercel login
   npx vercel token create
   ```

2. **Obtener IDs del Proyecto**:

   ```bash
   npx vercel project ls
   ```

3. **Actualizar el paso de deploy** en `bitbucket-pipelines.yml`:
   ```yaml
   - step: &deploy-production
       name: Deploy to Production
       deployment: production
       script:
         - npm install -g vercel
         - vercel --token=$VERCEL_TOKEN --prod --yes
   ```

### Configurar Despliegue con AWS, Azure u otros

Reemplaza los comandos en los pasos de deploy según tu plataforma:

**AWS S3 + CloudFront**:

```bash
- npm run build
- aws s3 sync out/ s3://$S3_BUCKET --delete
- aws cloudfront create-invalidation --distribution-id $CF_DISTRIBUTION_ID --paths "/*"
```

**Azure Static Web Apps**:

```bash
- npm install -g @azure/static-web-apps-cli
- swa deploy --app-location . --output-location out --env production
```

## Ejecución Manual

### Ejecutar Pipeline Específico

1. Ve a **Pipelines** en tu repositorio
2. Haz clic en **Run pipeline**
3. Selecciona el pipeline custom que desees ejecutar

### Ejecutar desde CLI

```bash
# Trigger pipeline para branch específico
git push origin feature-branch

# Crear tag para release
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

## Monitoreo y Reportes

### Artifacts

Los siguientes artifacts se guardan después de cada ejecución:

- **Coverage Reports**: `coverage/**`
- **Build Output**: `.next/**`
- **Test Reports**: `playwright-report/**`, `test-results/**`

### Visualizar Reportes

1. Ve a la ejecución del pipeline en Bitbucket
2. Haz clic en el paso correspondiente
3. Ve a la pestaña **Artifacts**
4. Descarga los reportes generados

## Optimización

### Mejorar Tiempos de Build

1. **Usar caché efectivamente**:
   - Los `node_modules` se cachean entre builds
   - El store de pnpm se mantiene en caché

2. **Ejecución en paralelo**:
   - Lint, Type Check y Security Check corren simultáneamente

3. **Artifacts compartidos**:
   - `node_modules` se comparte entre pasos

### Reducir Costos

Para branches de desarrollo, considera usar el pipeline de pull requests que es más ligero.

## Troubleshooting

### Error: "pnpm: command not found"

Asegúrate de que `npm install -g pnpm@latest` se ejecute antes de cualquier comando pnpm.

### Tests de Playwright Fallan

Verifica que estés usando la imagen correcta:

```yaml
image: mcr.microsoft.com/playwright:v1.57.0-jammy
```

### Build Out of Memory

Aumenta la memoria asignada:

```yaml
services:
  docker:
    memory: 4096
```

### Variables de Entorno No Disponibles

Verifica que las variables estén configuradas en **Repository Variables** y no en **Deployment
Variables** (a menos que sean específicas de deployment).

## Mejores Prácticas

1. ✅ **Siempre usa `--frozen-lockfile`** con pnpm install
2. ✅ **Marca variables sensibles como Secured**
3. ✅ **Usa aprobación manual para producción**
4. ✅ **Mantén los pipelines de PR ligeros**
5. ✅ **Guarda artifacts importantes** para debugging
6. ✅ **Ejecuta tests E2E solo en main y production**
7. ✅ **Audita dependencias regularmente**

## Recursos Adicionales

- [Bitbucket Pipelines Documentation](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
- [Playwright CI Configuration](https://playwright.dev/docs/ci)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [pnpm in CI](https://pnpm.io/continuous-integration)

## Soporte

Para problemas o preguntas sobre la configuración de CI/CD, contacta al equipo de DevOps o abre un
issue en Bitbucket.
