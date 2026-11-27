/**
 * REMOTE Design System - Color Palette
 * Dark mode as primary theme, premium tech startup aesthetic
 */

export const Colors = {
  // Core palette
  background: '#080B12',
  surface: '#111827',
  surfaceElevated: '#1A2234',
  surfaceOverlay: '#1E293B',

  // Brand colors
  primary: '#1677FF',
  primaryLight: '#3B8EFF',
  primaryDark: '#0B5ED7',
  primaryMuted: '#1677FF20',

  secondary: '#39B6FF',
  secondaryLight: '#5CC4FF',
  secondaryDark: '#0E94D9',
  secondaryMuted: '#39B6FF20',

  // Semantic colors
  success: '#10B981',
  successMuted: '#10B98120',
  warning: '#F59E0B',
  warningMuted: '#F59E0B20',
  error: '#EF4444',
  errorMuted: '#EF444420',
  info: '#3B82F6',
  infoMuted: '#3B82F620',

  // Text colors
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textDisabled: '#64748B',
  textInverse: '#080B12',

  // Border colors
  border: '#263244',
  borderLight: '#334155',
  borderFocus: '#1677FF',

  // Overlay
  overlay: '#00000080',
  overlayStrong: '#000000CC',

  // Gradient stops
  gradientPrimary: ['#1677FF', '#39B6FF'],
  gradientSurface: ['#111827', '#1A2234'],
  gradientOverlay: ['#080B12', '#080B12CC'],
} as const;

export type ColorKey = keyof typeof Colors;