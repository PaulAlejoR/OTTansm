# CI/CD Complete Setup Documentation

Este documento describe toda la configuración de CI/CD implementada para el proyecto.

## 📋 Tabla de Contenidos

- [Workflows de GitHub Actions](#workflows-de-github-actions)
- [Git Hooks con Husky](#git-hooks-con-husky)
- [Scripts de Validación](#scripts-de-validación)
- [Configuraciones](#configuraciones)
- [Templates](#templates)
- [Uso](#uso)

## 🚀 Workflows de GitHub Actions

### 1. CI (Continuous Integration)

**Archivo**: `.github/workflows/ci.yml`

**Trigger**: Push y Pull Requests a `main` y `develop`

**Jobs**:

- **Lint**: Validación de código con ESLint
- **Type Check**: Validación de tipos con TypeScript
- **Test**: Ejecución de pruebas unitarias con cobertura
- **Build**: Construcción del proyecto

**Características**:

- Cache de dependencias con pnpm
- Reporte de cobertura a Codecov
- Artifacts de build (7 días)

### 2. Deploy (Production)

**Archivo**: `.github/workflows/deploy.yml`

**Trigger**: Push a `main`

**Proceso**:

1. Build del proyecto
2. Deploy a Vercel en producción
3. Comentario en PR con URL de despliegue

**Secrets Requeridos**:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### 3. Preview (Preview Deployments)

**Archivo**: `.github/workflows/preview.yml`

**Trigger**: Pull Requests a `main` y `develop`

**Proceso**:

1. Build del proyecto
2. Deploy a Vercel en preview
3. Comentario en PR con URL de preview

### 4. E2E (End-to-End Testing)

**Archivo**: `.github/workflows/e2e.yml`

**Trigger**:

- Pull Requests a `main`
- Push a `main`
- Cron diario (2 AM UTC)

**Características**:

- Tests en múltiples navegadores (Chrome, Firefox, Safari)
- Tests en dispositivos móviles
- Videos y reportes en caso de fallos
- Retención de artifacts: 30 días

### 5. Code Quality

**Archivo**: `.github/workflows/code-quality.yml`

**Trigger**: Push y Pull Requests a `main`

**Análisis**:

- **CodeQL**: Análisis de seguridad
- **Lighthouse**: Performance y accesibilidad
- **Dependency Review**: Revisión de dependencias

### 6. Auto Merge

**Archivo**: `.github/workflows/auto-merge.yml`

**Trigger**: Pull Requests de Dependabot

**Funcionalidad**:

- Auto-merge de actualizaciones patch y minor
- Requiere que pasen todos los checks

### 7. Release

**Archivo**: `.github/workflows/release.yml`

**Trigger**: Push de tags (`v*.*.*`)

**Proceso**:

1. Build del proyecto
2. Generación de changelog
3. Creación de release en GitHub
4. Trigger de deploy a producción

## 🪝 Git Hooks con Husky

### Pre-commit

**Archivo**: `.husky/pre-commit`

**Ejecuta**:

- Lint-staged: Formateo y linting de archivos staged

### Commit-msg

**Archivo**: `.husky/commit-msg`

**Validación**:

- Formato de mensaje con Commitlint
- Convención: `type(scope): subject`

**Tipos Permitidos**:

- `feat`: Nueva funcionalidad
- `fix`: Corrección de bugs
- `docs`: Documentación
- `style`: Formateo
- `refactor`: Refactorización
- `perf`: Mejoras de rendimiento
- `test`: Tests
- `chore`: Tareas de mantenimiento
- `ci`: Cambios en CI/CD
- `build`: Cambios en build
- `revert`: Revertir commits

## 📜 Scripts de Validación

### 1. Pre-commit (`scripts/pre-commit.mjs`)

Validaciones antes de commit:

- Type checking
- Linting
- Format checking
- Unit tests

### 2. Validate Build (`scripts/validate-build.mjs`)

Valida que el build de producción sea exitoso:

- Limpieza de builds previos
- Instalación de dependencias
- Build de producción
- Verificación de output

### 3. Validate Env (`scripts/validate-env.mjs`)

Verifica que todas las variables de entorno requeridas estén configuradas:

- Compara con `.env.example`
- Verifica `.env.local` y `process.env`
- Lista variables faltantes

## ⚙️ Configuraciones

### Prettier (`.prettierrc`)

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

### Commitlint (`commitlint.config.js`)

- Configuración conventional commits
- Validación de formato de mensajes

### Lint-staged (`.lintstagedrc.json`)

- ESLint fix en archivos JS/TS
- Prettier write en todos los archivos

### Playwright (`playwright.config.ts`)

- Tests E2E configurados
- Múltiples navegadores
- Screenshots y videos en fallos

### Lighthouse (`lighthouse.json`)

- Performance: Score mínimo 90%
- Accessibility: Score mínimo 90%
- Best Practices: Score mínimo 90%
- SEO: Score mínimo 90%

## 📝 Templates

### Issue Templates

1. **Bug Report** (`.github/ISSUE_TEMPLATE/bug_report.md`)
   - Descripción del bug
   - Pasos para reproducir
   - Comportamiento esperado
   - Screenshots
   - Entorno

2. **Feature Request** (`.github/ISSUE_TEMPLATE/feature_request.md`)
   - Descripción de la funcionalidad
   - Problema que resuelve
   - Solución propuesta
   - Alternativas
   - Criterios de aceptación

### Pull Request Template (`.github/pull_request_template.md`)

- Descripción de cambios
- Tipo de cambio
- Issues relacionados
- Checklist
- Tests
- Screenshots

## 🎯 Uso

### Configuración Inicial

1. **Instalar dependencias**:

```bash
pnpm install
```

2. **Configurar Git Hooks**:

```bash
pnpm prepare
```

3. **Configurar secrets en GitHub**:

- `VERCEL_TOKEN`: Token de Vercel
- `VERCEL_ORG_ID`: ID de organización
- `VERCEL_PROJECT_ID`: ID del proyecto
- `CODECOV_TOKEN`: Token de Codecov (opcional)

### Scripts Disponibles

```bash
# Desarrollo
pnpm dev                # Iniciar servidor de desarrollo
pnpm build              # Build de producción
pnpm start              # Iniciar servidor de producción

# Validación
pnpm validate           # Ejecutar todas las validaciones
pnpm type-check         # Validar tipos
pnpm lint               # Ejecutar linter
pnpm lint:fix           # Corregir problemas de linting
pnpm format             # Formatear código
pnpm format:check       # Verificar formato

# Tests
pnpm test               # Ejecutar tests unitarios
pnpm test:ci            # Tests con cobertura
pnpm test:ui            # UI de tests
pnpm test:e2e           # Tests E2E
pnpm test:e2e:ui        # UI de tests E2E

# Utilidades
pnpm clean              # Limpiar builds y cache
pnpm validate:env       # Validar variables de entorno
pnpm validate:build     # Validar build de producción
```

### Workflow de Desarrollo

1. **Crear rama**:

```bash
git checkout -b feature/nueva-funcionalidad
```

2. **Hacer commits** (formato conventional):

```bash
git commit -m "feat: agregar nueva funcionalidad"
```

3. **Push y crear PR**:

```bash
git push origin feature/nueva-funcionalidad
```

4. **Revisión automática**:

- CI ejecuta lint, type-check, tests
- Preview deployment creado
- Code quality checks ejecutados

5. **Merge a develop**:

- Preview deployment actualizado
- Tests E2E ejecutados

6. **Release a main**:

- Production deployment
- Tests E2E en producción

### Crear Release

1. **Tag de versión**:

```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

2. **Proceso automático**:

- Build de producción
- Generación de changelog
- Creación de release en GitHub
- Deploy a producción

## 🔧 Troubleshooting

### Husky no funciona

```bash
# Reinstalar husky
rm -rf .husky
pnpm husky install
```

### Tests E2E fallan

```bash
# Instalar navegadores
pnpm playwright install --with-deps
```

### Build falla en CI

```bash
# Validar localmente
pnpm validate:build
```

### Variables de entorno faltantes

```bash
# Validar variables
pnpm validate:env
```

## 📚 Referencias

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Husky Documentation](https://typicode.github.io/husky/)
- [Commitlint Documentation](https://commitlint.js.org/)
- [Playwright Documentation](https://playwright.dev/)
- [Vercel Documentation](https://vercel.com/docs)
- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)

## 🤝 Contribuir

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

Todos los PRs deben:

- ✅ Pasar todos los checks de CI
- ✅ Tener cobertura de tests adecuada
- ✅ Seguir las guías de estilo
- ✅ Incluir documentación si es necesario
