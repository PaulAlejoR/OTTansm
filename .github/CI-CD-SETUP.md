# CI/CD Setup Guide

Este proyecto utiliza GitHub Actions para CI/CD con despliegue automático a Vercel.

## 📋 Requisitos

- Cuenta de GitHub
- Cuenta de Vercel
- Repositorio de GitHub configurado

## 🔐 Secrets Requeridos

Configura los siguientes secrets en tu repositorio de GitHub:

### Settings → Secrets and variables → Actions → New repository secret

1. **VERCEL_TOKEN**
   - Ve a [Vercel Settings → Tokens](https://vercel.com/account/tokens)
   - Crea un nuevo token
   - Copia y pega en GitHub Secrets

2. **VERCEL_ORG_ID**
   - Ejecuta: `vercel link` en tu proyecto local
   - El ID estará en `.vercel/project.json`
   - O encuéntralo en Vercel Dashboard → Settings → General

3. **VERCEL_PROJECT_ID**
   - Ejecuta: `vercel link` en tu proyecto local
   - El ID estará en `.vercel/project.json`
   - O encuéntralo en Vercel Dashboard → Settings → General

4. **NEXT_PUBLIC_APP_NAME** (Opcional)
   - Nombre de tu aplicación

5. **NEXT_PUBLIC_APP_URL** (Opcional)
   - URL de producción de tu app

## 🚀 Workflows Configurados

### 1. CI (Continuous Integration)

**Archivo:** `.github/workflows/ci.yml`

**Se ejecuta en:**

- Push a `main` o `develop`
- Pull requests a `main` o `develop`

**Jobs:**

- ✅ Lint (ESLint)
- ✅ Type Check (TypeScript)
- ✅ Tests (Vitest con coverage)
- ✅ Build

### 2. Deploy to Production

**Archivo:** `.github/workflows/deploy.yml`

**Se ejecuta en:**

- Push a `main`
- Manual (workflow_dispatch)

**Acciones:**

- Despliega automáticamente a Vercel Production
- Comenta en PR con URL de deployment

### 3. Preview Deployment

**Archivo:** `.github/workflows/preview.yml`

**Se ejecuta en:**

- Pull requests a `main` o `develop`
- Push a `develop`

**Acciones:**

- Crea preview deployment en Vercel
- Comenta en PR con URL de preview

### 4. E2E Tests

**Archivo:** `.github/workflows/e2e.yml`

**Se ejecuta en:**

- Push a `main` o `develop`
- Pull requests
- Diariamente a las 2 AM UTC

**Acciones:**

- Ejecuta tests de Playwright
- Sube videos y reportes en caso de fallo

### 5. Code Quality

**Archivo:** `.github/workflows/code-quality.yml`

**Se ejecuta en:**

- Pull requests

**Acciones:**

- CodeQL security analysis
- Lighthouse performance tests
- Dependency review

## 🤖 Dependabot

**Archivo:** `.github/dependabot.yml`

Actualiza automáticamente:

- Dependencias npm (semanalmente)
- GitHub Actions (semanalmente)

## 📝 Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Inicia servidor de desarrollo
pnpm build            # Build de producción
pnpm start            # Inicia servidor de producción

# Calidad de código
pnpm lint             # Ejecuta ESLint
pnpm lint:fix         # Corrige errores de ESLint
pnpm type-check       # Verifica tipos TypeScript
pnpm format           # Formatea código con Prettier
pnpm format:check     # Verifica formato

# Testing
pnpm test             # Ejecuta tests en watch mode
pnpm test:ci          # Ejecuta tests con coverage (CI)
pnpm test:ui          # Abre UI de Vitest
pnpm test:e2e         # Ejecuta tests E2E con Playwright
pnpm test:e2e:ui      # Abre UI de Playwright

# Utilidades
pnpm clean            # Limpia cache y builds
```

## 🌿 Estrategia de Branches

```
main (producción)
  ↑
  Pull Request + CI/CD
  ↑
develop (staging)
  ↑
  Pull Request + Preview
  ↑
feature/* (features)
```

## ✅ Checklist de Setup

- [ ] Crear repositorio en GitHub
- [ ] Push del código inicial
- [ ] Conectar proyecto con Vercel
- [ ] Configurar secrets en GitHub
- [ ] Hacer primer commit a `develop`
- [ ] Crear PR a `main` para verificar workflows
- [ ] Verificar deployment en Vercel

## 🔧 Configuración de Vercel

1. Ve a [Vercel Dashboard](https://vercel.com/dashboard)
2. Import Git Repository
3. Selecciona tu repositorio de GitHub
4. Configura:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./` o `frontend/`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `.next`
   - **Install Command:** `pnpm install`

5. Agrega variables de entorno en Vercel:
   - `NEXT_PUBLIC_APP_NAME`
   - `NEXT_PUBLIC_APP_URL`
   - Otras variables de `.env.example`

## 📊 Monitoreo

- **Build Status:** Ver en GitHub Actions tab
- **Deployments:** Ver en Vercel Dashboard
- **Coverage:** Ver en Codecov (si está configurado)
- **Performance:** Ver reportes de Lighthouse en artifacts

## 🚨 Troubleshooting

### Error: Vercel CLI no encuentra proyecto

```bash
# Ejecuta en tu proyecto local:
vercel link
# Esto creará .vercel/project.json con los IDs necesarios
```

### Error: Tests fallan en CI pero pasan local

```bash
# Ejecuta exactamente como CI:
pnpm test:ci
```

### Error: Build falla en Vercel

- Verifica que todas las variables de entorno estén configuradas
- Revisa los logs en Vercel Dashboard
- Asegúrate de que `pnpm-lock.yaml` esté committeado

## 📚 Recursos

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Playwright CI](https://playwright.dev/docs/ci)
