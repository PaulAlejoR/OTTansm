// Animation Types

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: EasingFunction;
  iterations?: number | 'infinite';
  direction?: AnimationDirection;
  fillMode?: AnimationFillMode;
}

export type EasingFunction =
  | 'linear'
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'cubic-bezier'
  | string;

export type AnimationDirection = 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';

export type AnimationFillMode = 'none' | 'forwards' | 'backwards' | 'both';

export interface TransitionConfig {
  property?: string | string[];
  duration?: number;
  delay?: number;
  easing?: EasingFunction;
}

export interface SpringConfig {
  tension?: number;
  friction?: number;
  mass?: number;
  velocity?: number;
  clamp?: boolean;
}

export interface GestureConfig {
  enabled?: boolean;
  dragBounds?: DragBounds;
  swipeThreshold?: number;
  pinchThreshold?: number;
}

export interface DragBounds {
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
}

export type AnimationType =
  | 'fade'
  | 'slide'
  | 'scale'
  | 'rotate'
  | 'flip'
  | 'zoom'
  | 'bounce'
  | 'pulse'
  | 'shake'
  | 'swing';

export type EnterAnimation =
  | 'fadeIn'
  | 'slideInUp'
  | 'slideInDown'
  | 'slideInLeft'
  | 'slideInRight'
  | 'zoomIn'
  | 'bounceIn';

export type ExitAnimation =
  | 'fadeOut'
  | 'slideOutUp'
  | 'slideOutDown'
  | 'slideOutLeft'
  | 'slideOutRight'
  | 'zoomOut'
  | 'bounceOut';

export interface AnimationVariants {
  initial?: AnimationState;
  animate?: AnimationState;
  exit?: AnimationState;
  hover?: AnimationState;
  tap?: AnimationState;
  drag?: AnimationState;
}

export interface AnimationState {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  skew?: number;
  transformOrigin?: string;
  transition?: TransitionConfig;
}

export interface ScrollAnimationConfig {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  animation?: EnterAnimation;
}

export interface ParallaxConfig {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  offset?: number;
}

export interface AnimationControls {
  start: (animation: string | AnimationState) => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  reverse: () => void;
}

export interface AnimationEvent {
  type: 'start' | 'end' | 'iteration' | 'cancel';
  elapsedTime: number;
  animationName: string;
}

export type AnimationCallback = (event: AnimationEvent) => void;

export const AnimationDurations = {
  fastest: 100,
  fast: 200,
  normal: 300,
  slow: 500,
  slowest: 800,
} as const;

export const Easings = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeInBack: 'cubic-bezier(0.6, -0.28, 0.735, 0.045)',
  easeOutBack: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  easeInOutBack: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const;
