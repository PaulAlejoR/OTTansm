// Module declarations for non-TypeScript files

// Web Workers
declare module 'worker-loader!*' {
  class WebpackWorker extends Worker {
    constructor();
  }
  export default WebpackWorker;
}

// Service Worker
declare module '*?worker' {
  const WorkerFactory: new () => Worker;
  export default WorkerFactory;
}

// WebAssembly
declare module '*.wasm' {
  const content: ArrayBuffer;
  export default content;
}

// GraphQL
declare module '*.graphql' {
  import { DocumentNode } from 'graphql';
  const value: DocumentNode;
  export default value;
}

declare module '*.gql' {
  import { DocumentNode } from 'graphql';
  const value: DocumentNode;
  export default value;
}

// Markdown
declare module '*.md' {
  const content: string;
  export default content;
}

declare module '*.mdx' {
  import type { ComponentType } from 'react';
  const component: ComponentType;
  export default component;
}

// YAML
declare module '*.yaml' {
  const content: Record<string, unknown>;
  export default content;
}

declare module '*.yml' {
  const content: Record<string, unknown>;
  export default content;
}

// XML
declare module '*.xml' {
  const content: string;
  export default content;
}

// Text files
declare module '*.txt' {
  const content: string;
  export default content;
}

// HTML
declare module '*.html' {
  const content: string;
  export default content;
}

// Shader files
declare module '*.glsl' {
  const content: string;
  export default content;
}

declare module '*.vert' {
  const content: string;
  export default content;
}

declare module '*.frag' {
  const content: string;
  export default content;
}

// 3D Models
declare module '*.obj' {
  const content: string;
  export default content;
}

declare module '*.gltf' {
  const content: Record<string, unknown>;
  export default content;
}

declare module '*.glb' {
  const content: ArrayBuffer;
  export default content;
}

// Data files
declare module '*.csv' {
  const content: string;
  export default content;
}

declare module '*.tsv' {
  const content: string;
  export default content;
}

// Lottie animations
declare module '*.lottie' {
  const content: Record<string, unknown>;
  export default content;
}

// Raw imports (webpack raw-loader)
declare module '*?raw' {
  const content: string;
  export default content;
}

// URL imports (webpack file-loader)
declare module '*?url' {
  const content: string;
  export default content;
}

// Inline imports (webpack url-loader)
declare module '*?inline' {
  const content: string;
  export default content;
}

// Video.js
declare module 'video.js' {
  import videojs from 'video.js';
  export default videojs;
  export * from 'video.js';
}

// HLS.js
declare module 'hls.js' {
  export default class Hls {
    static isSupported(): boolean;
    constructor(config?: unknown);
    loadSource(src: string): void;
    attachMedia(media: HTMLMediaElement): void;
    on(event: string, callback: (...args: unknown[]) => void): void;
    destroy(): void;
  }
}

// Plyr
declare module 'plyr' {
  export default class Plyr {
    constructor(target: string | Element, options?: unknown);
    play(): Promise<void>;
    pause(): void;
    destroy(): void;
  }
}

// Chart.js
declare module 'chart.js/auto' {
  import Chart from 'chart.js';
  export default Chart;
}

// Socket.io client
declare module 'socket.io-client' {
  export function io(uri: string, opts?: unknown): unknown;
}

// Firebase
declare module '@firebase/app' {
  export * from 'firebase/app';
}

// React Player
declare module 'react-player' {
  import { ComponentType } from 'react';
  const ReactPlayer: ComponentType<{
    url: string;
    playing?: boolean;
    controls?: boolean;
    width?: string | number;
    height?: string | number;
    onReady?: () => void;
    onStart?: () => void;
    onPlay?: () => void;
    onPause?: () => void;
    onEnded?: () => void;
    onError?: (error: unknown) => void;
    [key: string]: unknown;
  }>;
  export default ReactPlayer;
}

// Swiper
declare module 'swiper' {
  export * from 'swiper/types';
}

declare module 'swiper/react' {
  export * from 'swiper/react';
}

// Framer Motion
declare module 'framer-motion' {
  export * from 'framer-motion';
}

// React Hook Form
declare module 'react-hook-form' {
  export * from 'react-hook-form';
}

// React Query
declare module '@tanstack/react-query' {
  export * from '@tanstack/react-query';
}

// Zustand
declare module 'zustand' {
  export * from 'zustand';
}

// Zod
declare module 'zod' {
  export * from 'zod';
}

// Day.js
declare module 'dayjs' {
  export * from 'dayjs';
}

// Lodash
declare module 'lodash' {
  export * from 'lodash';
}

// Axios
declare module 'axios' {
  export * from 'axios';
}

// Clsx
declare module 'clsx' {
  export * from 'clsx';
}

// Tailwind Merge
declare module 'tailwind-merge' {
  export function twMerge(...classes: string[]): string;
}
