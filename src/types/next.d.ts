// Next.js specific type declarations

import type { AppProps } from 'next/app';
import type { NextPage } from 'next';
import type { ReactElement, ReactNode } from 'react';

// Extended Next.js page type with layout support
export type NextPageWithLayout<P = Record<string, never>, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
  requireAuth?: boolean;
  allowedRoles?: string[];
  metadata?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
};

// Extended App Props with layout
export type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

// Locale types
export interface LocaleConfig {
  locale: string;
  label: string;
  flag: string;
  direction: 'ltr' | 'rtl';
  default?: boolean;
}

// Page context
export interface PageContext {
  locale: string;
  locales: string[];
  defaultLocale: string;
  pathname: string;
  query: Record<string, string | string[]>;
  asPath: string;
  isFallback: boolean;
  isPreview: boolean;
}

// Metadata types for Next.js 13+
export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  openGraph?: {
    title?: string;
    description?: string;
    type?: string;
    url?: string;
    images?: {
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }[];
    siteName?: string;
    locale?: string;
  };
  twitter?: {
    card?: 'summary' | 'summary_large_image' | 'app' | 'player';
    site?: string;
    creator?: string;
    title?: string;
    description?: string;
    images?: string[];
  };
  robots?: {
    index?: boolean;
    follow?: boolean;
    nocache?: boolean;
    googleBot?: {
      index?: boolean;
      follow?: boolean;
      noimageindex?: boolean;
      'max-video-preview'?: number;
      'max-image-preview'?: 'none' | 'standard' | 'large';
      'max-snippet'?: number;
    };
  };
  icons?: {
    icon?: string | { url: string; type?: string; sizes?: string }[];
    shortcut?: string;
    apple?: string | { url: string; sizes?: string; type?: string }[];
  };
  manifest?: string;
  themeColor?: string;
  viewport?: {
    width?: string | number;
    height?: string | number;
    initialScale?: number;
    minimumScale?: number;
    maximumScale?: number;
    userScalable?: boolean;
    viewportFit?: 'auto' | 'contain' | 'cover';
  };
  verification?: {
    google?: string;
    yandex?: string;
    yahoo?: string;
    other?: Record<string, string>;
  };
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
  };
  category?: string;
}

// Route parameters
export interface RouteParams {
  params: Promise<Record<string, string>>;
  searchParams?: Promise<Record<string, string | string[]>>;
}

// Generate metadata function type
export type GenerateMetadataFunction<P = Record<string, string>> = (props: {
  params: Promise<P>;
  searchParams?: Promise<Record<string, string | string[]>>;
}) => Promise<PageMetadata> | PageMetadata;

// Generate static params function type
export type GenerateStaticParamsFunction<P = Record<string, string>> = () => Promise<P[]> | P[];

// Next.js config types
export interface NextConfig {
  reactStrictMode?: boolean;
  swcMinify?: boolean;
  images?: {
    domains?: string[];
    remotePatterns?: {
      protocol?: 'http' | 'https';
      hostname: string;
      port?: string;
      pathname?: string;
    }[];
    formats?: ('image/avif' | 'image/webp')[];
    deviceSizes?: number[];
    imageSizes?: number[];
    loader?: 'default' | 'imgix' | 'cloudinary' | 'akamai' | 'custom';
    path?: string;
    minimumCacheTTL?: number;
    disableStaticImages?: boolean;
    dangerouslyAllowSVG?: boolean;
    contentSecurityPolicy?: string;
  };
  i18n?: {
    locales: string[];
    defaultLocale: string;
    localeDetection?: boolean;
    domains?: {
      domain: string;
      defaultLocale: string;
      locales?: string[];
    }[];
  };
  headers?(): Promise<
    {
      source: string;
      headers: { key: string; value: string }[];
    }[]
  >;
  redirects?(): Promise<
    {
      source: string;
      destination: string;
      permanent: boolean;
    }[]
  >;
  rewrites?(): Promise<
    | {
        source: string;
        destination: string;
      }[]
    | {
        beforeFiles?: { source: string; destination: string }[];
        afterFiles?: { source: string; destination: string }[];
        fallback?: { source: string; destination: string }[];
      }
  >;
  webpack?: (config: unknown, options: { isServer: boolean }) => unknown;
}

// API route types
export interface NextApiRequestWithUser extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
  session?: {
    id: string;
    userId: string;
    expiresAt: Date;
  };
}

// Middleware types
export interface MiddlewareConfig {
  matcher?: string | string[];
}

export interface MiddlewareRequest extends Request {
  nextUrl: URL;
  geo?: {
    city?: string;
    country?: string;
    region?: string;
    latitude?: string;
    longitude?: string;
  };
  ip?: string;
  ua?: string;
}

// Error types
export interface NextError extends Error {
  statusCode?: number;
  digest?: string;
}

// Server actions
export type ServerAction<T = void, P = unknown> = (data: P) => Promise<T>;

export type ServerActionState<T = unknown> = {
  data?: T;
  error?: string;
  success?: boolean;
};
