/**
 * REMOTE Design System - Main Export
 * Centralized design tokens and utilities
 */

export * from './colors';
export * from './typography';
export * from './layout';

// Animation durations
export const Durations = {
  instant: 0,
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
} as const;

// Animation easings
export const Easings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  // Custom bezier curves for premium feel
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  springGentle: 'cubic-bezier(0.4, 1.4, 0.6, 1)',
  snap: 'cubic-bezier(0.4, 0, 0.2, 1)',
  smooth: 'cubic-bezier(0.4, 0, 0.6, 1)',
} as const;

// Breakpoints (for responsive design)
export const Breakpoints = {
  sm: 320,
  md: 375,
  lg: 428,
  xl: 768,
  '2xl': 1024,
} as const;

// Common component sizes
export const ComponentSizes = {
  button: {
    sm: { height: 40, paddingHorizontal: 16 },
    md: { height: 48, paddingHorizontal: 24 },
    lg: { height: 56, paddingHorizontal: 32 },
  },
  input: {
    sm: { height: 40, paddingHorizontal: 12 },
    md: { height: 48, paddingHorizontal: 16 },
    lg: { height: 56, paddingHorizontal: 20 },
  },
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    '2xl': 40,
    '3xl': 48,
  },
  avatar: {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 56,
    '2xl': 72,
    '3xl': 96,
  },
} as const;