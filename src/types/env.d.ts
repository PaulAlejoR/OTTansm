// Environment variables type definitions

declare namespace NodeJS {
  interface ProcessEnv {
    // Node environment
    readonly NODE_ENV: 'development' | 'production' | 'test';

    // Public environment variables (accessible in browser)
    readonly NEXT_PUBLIC_APP_URL: string;
    readonly NEXT_PUBLIC_API_URL: string;
    readonly NEXT_PUBLIC_WS_URL: string;
    readonly NEXT_PUBLIC_SITE_NAME: string;
    readonly NEXT_PUBLIC_SITE_DESCRIPTION: string;
    readonly NEXT_PUBLIC_SITE_KEYWORDS: string;
    readonly NEXT_PUBLIC_DEFAULT_LOCALE: string;
    readonly NEXT_PUBLIC_SUPPORTED_LOCALES: string;

    // Analytics
    readonly NEXT_PUBLIC_GA_ID?: string;
    readonly NEXT_PUBLIC_GTM_ID?: string;
    readonly NEXT_PUBLIC_FACEBOOK_PIXEL_ID?: string;
    readonly NEXT_PUBLIC_HOTJAR_ID?: string;
    readonly NEXT_PUBLIC_PLAUSIBLE_DOMAIN?: string;

    // Error tracking
    readonly NEXT_PUBLIC_SENTRY_DSN?: string;
    readonly SENTRY_AUTH_TOKEN?: string;
    readonly SENTRY_ORG?: string;
    readonly SENTRY_PROJECT?: string;

    // Payments
    readonly NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?: string;
    readonly STRIPE_SECRET_KEY?: string;
    readonly STRIPE_WEBHOOK_SECRET?: string;
    readonly PAYPAL_CLIENT_ID?: string;
    readonly PAYPAL_CLIENT_SECRET?: string;

    // Media & Storage
    readonly NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?: string;
    readonly CLOUDINARY_API_KEY?: string;
    readonly CLOUDINARY_API_SECRET?: string;
    readonly AWS_ACCESS_KEY_ID?: string;
    readonly AWS_SECRET_ACCESS_KEY?: string;
    readonly AWS_REGION?: string;
    readonly AWS_S3_BUCKET?: string;
    readonly AZURE_STORAGE_ACCOUNT?: string;
    readonly AZURE_STORAGE_KEY?: string;

    // Database
    readonly DATABASE_URL?: string;
    readonly POSTGRES_URL?: string;
    readonly POSTGRES_PRISMA_URL?: string;
    readonly POSTGRES_URL_NON_POOLING?: string;
    readonly REDIS_URL?: string;
    readonly MONGODB_URI?: string;

    // Authentication
    readonly NEXTAUTH_URL?: string;
    readonly NEXTAUTH_SECRET?: string;
    readonly JWT_SECRET?: string;
    readonly REFRESH_TOKEN_SECRET?: string;
    readonly SESSION_SECRET?: string;

    // OAuth Providers
    readonly GOOGLE_CLIENT_ID?: string;
    readonly GOOGLE_CLIENT_SECRET?: string;
    readonly FACEBOOK_CLIENT_ID?: string;
    readonly FACEBOOK_CLIENT_SECRET?: string;
    readonly TWITTER_CLIENT_ID?: string;
    readonly TWITTER_CLIENT_SECRET?: string;
    readonly GITHUB_CLIENT_ID?: string;
    readonly GITHUB_CLIENT_SECRET?: string;
    readonly APPLE_CLIENT_ID?: string;
    readonly APPLE_CLIENT_SECRET?: string;

    // Email
    readonly EMAIL_SERVER?: string;
    readonly EMAIL_FROM?: string;
    readonly SMTP_HOST?: string;
    readonly SMTP_PORT?: string;
    readonly SMTP_USER?: string;
    readonly SMTP_PASSWORD?: string;
    readonly SENDGRID_API_KEY?: string;
    readonly MAILGUN_API_KEY?: string;
    readonly MAILGUN_DOMAIN?: string;

    // API Keys
    readonly TMDB_API_KEY?: string;
    readonly YOUTUBE_API_KEY?: string;
    readonly OPENAI_API_KEY?: string;
    readonly MAPS_API_KEY?: string;

    // Feature Flags
    readonly NEXT_PUBLIC_ENABLE_PWA?: string;
    readonly NEXT_PUBLIC_ENABLE_ANALYTICS?: string;
    readonly NEXT_PUBLIC_ENABLE_ERROR_TRACKING?: string;
    readonly NEXT_PUBLIC_ENABLE_CHAT?: string;
    readonly NEXT_PUBLIC_ENABLE_LIVE_STREAMING?: string;
    readonly NEXT_PUBLIC_ENABLE_DOWNLOADS?: string;

    // CDN & Performance
    readonly NEXT_PUBLIC_CDN_URL?: string;
    readonly NEXT_PUBLIC_IMAGE_DOMAINS?: string;

    // Deployment
    readonly VERCEL_URL?: string;
    readonly VERCEL_ENV?: 'production' | 'preview' | 'development';
    readonly VERCEL_GIT_COMMIT_SHA?: string;
    readonly VERCEL_GIT_COMMIT_MESSAGE?: string;
    readonly VERCEL_GIT_COMMIT_AUTHOR_NAME?: string;

    // Development
    readonly ANALYZE?: string;
    readonly BUNDLE_ANALYZE?: string;
  }
}

// Helper type for public environment variables
export type PublicEnvVar = keyof Pick<
  NodeJS.ProcessEnv,
  {
    [K in keyof NodeJS.ProcessEnv]: K extends `NEXT_PUBLIC_${string}` ? K : never;
  }[keyof NodeJS.ProcessEnv]
>;

// Helper to get environment variable with type safety
export function getEnv(key: keyof NodeJS.ProcessEnv): string | undefined {
  return process.env[key];
}

export function getRequiredEnv(key: keyof NodeJS.ProcessEnv): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is required but not set`);
  }
  return value;
}

export function getPublicEnv(key: PublicEnvVar): string | undefined {
  return process.env[key];
}
