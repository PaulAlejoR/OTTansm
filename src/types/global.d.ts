// Global type declarations

import type { ReactElement, ReactNode } from 'react';
import type { NextPage } from 'next';

// Extend global namespace
declare global {
  // Window extensions
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    twq?: (...args: unknown[]) => void;
    plausible?: (...args: unknown[]) => void;
    analytics?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
      identify: (userId: string, traits?: Record<string, unknown>) => void;
      page: (name?: string, properties?: Record<string, unknown>) => void;
    };
    __NEXT_DATA__?: {
      props: Record<string, unknown>;
      page: string;
      query: Record<string, string>;
      buildId: string;
    };
  }

  // Environment variables
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      NEXT_PUBLIC_APP_URL: string;
      NEXT_PUBLIC_API_URL: string;
      NEXT_PUBLIC_WS_URL?: string;
      NEXT_PUBLIC_SITE_NAME: string;
      NEXT_PUBLIC_SITE_DESCRIPTION: string;
      NEXT_PUBLIC_GA_ID?: string;
      NEXT_PUBLIC_GTM_ID?: string;
      NEXT_PUBLIC_SENTRY_DSN?: string;
      NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?: string;
      NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?: string;
      DATABASE_URL?: string;
      STRIPE_SECRET_KEY?: string;
      JWT_SECRET?: string;
      REFRESH_TOKEN_SECRET?: string;
      EMAIL_SERVER?: string;
      EMAIL_FROM?: string;
      AWS_ACCESS_KEY_ID?: string;
      AWS_SECRET_ACCESS_KEY?: string;
      AWS_REGION?: string;
      AWS_S3_BUCKET?: string;
      REDIS_URL?: string;
    }
  }

  // Custom JSX elements
  namespace JSX {
    interface IntrinsicElements {
      'video-player': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

// Next.js page types
export type NextPageWithLayout<P = Record<string, never>, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
  auth?: boolean;
  roles?: string[];
};

// Image declarations
declare module '*.svg' {
  import { FC, SVGProps } from 'react';
  const content: FC<SVGProps<SVGSVGElement>>;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

declare module '*.webp' {
  const content: string;
  export default content;
}

declare module '*.ico' {
  const content: string;
  export default content;
}

declare module '*.bmp' {
  const content: string;
  export default content;
}

// Font declarations
declare module '*.woff';
declare module '*.woff2';
declare module '*.eot';
declare module '*.ttf';
declare module '*.otf';

// JSON declarations
declare module '*.json' {
  const value: Record<string, unknown>;
  export default value;
}

// Video declarations
declare module '*.mp4' {
  const src: string;
  export default src;
}

declare module '*.webm' {
  const src: string;
  export default src;
}

declare module '*.ogg' {
  const src: string;
  export default src;
}

// Audio declarations
declare module '*.mp3' {
  const src: string;
  export default src;
}

declare module '*.wav' {
  const src: string;
  export default src;
}

// Document declarations
declare module '*.pdf' {
  const src: string;
  export default src;
}

// Export empty to make this a module
export {};
