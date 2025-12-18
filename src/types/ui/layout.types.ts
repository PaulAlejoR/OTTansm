// Layout Types

import { ReactNode, CSSProperties } from 'react';

export interface LayoutProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface ContainerProps extends LayoutProps {
  maxWidth?: ContainerSize;
  fluid?: boolean;
  centered?: boolean;
  padding?: LayoutSpacing;
}

export type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface GridProps extends LayoutProps {
  columns?: number | ResponsiveValue<number>;
  gap?: LayoutSpacing;
  columnGap?: LayoutSpacing;
  rowGap?: LayoutSpacing;
  autoFlow?: GridAutoFlow;
  alignItems?: AlignItems;
  justifyItems?: JustifyItems;
}

export type GridAutoFlow = 'row' | 'column' | 'dense' | 'row dense' | 'column dense';

export interface GridItemProps extends LayoutProps {
  column?: string | number;
  row?: string | number;
  columnSpan?: number;
  rowSpan?: number;
  area?: string;
}

export interface FlexProps extends LayoutProps {
  direction?: FlexDirection | ResponsiveValue<FlexDirection>;
  wrap?: FlexWrap;
  gap?: LayoutSpacing;
  alignItems?: AlignItems;
  justifyContent?: JustifyContent;
  alignContent?: AlignContent;
}

export type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
export type AlignItems = 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
export type JustifyContent =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
export type AlignContent =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'stretch';
export type JustifyItems = 'start' | 'end' | 'center' | 'stretch';

export interface FlexItemProps extends LayoutProps {
  flex?: string | number;
  grow?: number;
  shrink?: number;
  basis?: string | number;
  order?: number;
  alignSelf?: AlignSelf;
}

export type AlignSelf = 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';

export interface StackProps extends LayoutProps {
  spacing?: LayoutSpacing;
  direction?: 'horizontal' | 'vertical';
  divider?: ReactNode;
  align?: AlignItems;
  justify?: JustifyContent;
}

export interface SpacerProps {
  size?: LayoutSpacing;
  direction?: 'horizontal' | 'vertical';
}

export interface BoxProps extends LayoutProps {
  padding?: LayoutSpacing | ResponsiveSpacing;
  margin?: LayoutSpacing | ResponsiveSpacing;
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  minHeight?: string | number;
  maxWidth?: string | number;
  maxHeight?: string | number;
  display?: Display;
  position?: Position;
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  overflow?: Overflow;
  background?: string;
  border?: string;
  borderRadius?: string | number;
}

export type Display =
  | 'block'
  | 'inline'
  | 'inline-block'
  | 'flex'
  | 'inline-flex'
  | 'grid'
  | 'inline-grid'
  | 'none';
export type Position = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
export type Overflow = 'visible' | 'hidden' | 'scroll' | 'auto';

export interface ResponsiveValue<T> {
  base?: T;
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  '2xl'?: T;
}

export interface ResponsiveSpacing {
  top?: LayoutSpacing;
  right?: LayoutSpacing;
  bottom?: LayoutSpacing;
  left?: LayoutSpacing;
  x?: LayoutSpacing;
  y?: LayoutSpacing;
}

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
  spacing?: LayoutSpacing;
  color?: string;
  thickness?: number;
}

export interface AspectRatioProps extends LayoutProps {
  ratio?: number | string;
}

export interface CenterProps extends LayoutProps {
  inline?: boolean;
}

export const LayoutBreakpoints = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type Breakpoint = keyof typeof LayoutBreakpoints;

export type LayoutSpacing = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24;
