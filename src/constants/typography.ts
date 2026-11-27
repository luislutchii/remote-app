/**
 * REMOTE Design System - Typography
 * Using Inter font family for premium, modern feel
 */

import { TextStyle } from 'react-native';

export const FontFamilies = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  // Geist as alternative for display
  geistRegular: 'Geist_400Regular',
  geistMedium: 'Geist_500Medium',
  geistBold: 'Geist_700Bold',
} as const;

export const FontSizes = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
} as const;

export const LineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.6,
  loose: 1.8,
} as const;

export const FontWeights = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const;

export const LetterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.3,
  wider: 0.5,
} as const;

// Predefined text styles
export const TextStyles = {
  // Display styles
  displayLarge: {
    fontFamily: FontFamilies.bold,
    fontSize: FontSizes['5xl'],
    lineHeight: FontSizes['5xl'] * LineHeights.tight,
    letterSpacing: LetterSpacing.tight,
  } as TextStyle,

  displayMedium: {
    fontFamily: FontFamilies.bold,
    fontSize: FontSizes['4xl'],
    lineHeight: FontSizes['4xl'] * LineHeights.tight,
    letterSpacing: LetterSpacing.tight,
  } as TextStyle,

  displaySmall: {
    fontFamily: FontFamilies.semiBold,
    fontSize: FontSizes['3xl'],
    lineHeight: FontSizes['3xl'] * LineHeights.tight,
    letterSpacing: LetterSpacing.tight,
  } as TextStyle,

  // Headline styles
  headlineLarge: {
    fontFamily: FontFamilies.semiBold,
    fontSize: FontSizes['2xl'],
    lineHeight: FontSizes['2xl'] * LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  headlineMedium: {
    fontFamily: FontFamilies.semiBold,
    fontSize: FontSizes.xl,
    lineHeight: FontSizes.xl * LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  headlineSmall: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.lg,
    lineHeight: FontSizes.lg * LineHeights.normal,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  // Title styles
  titleLarge: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.md,
    lineHeight: FontSizes.md * LineHeights.normal,
    letterSpacing: LetterSpacing.wide,
  } as TextStyle,

  titleMedium: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * LineHeights.normal,
    letterSpacing: LetterSpacing.wide,
  } as TextStyle,

  titleSmall: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * LineHeights.normal,
    letterSpacing: LetterSpacing.wide,
  } as TextStyle,

  // Body styles
  bodyLarge: {
    fontFamily: FontFamilies.regular,
    fontSize: FontSizes.lg,
    lineHeight: FontSizes.lg * LineHeights.relaxed,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  bodyMedium: {
    fontFamily: FontFamilies.regular,
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * LineHeights.relaxed,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  bodySmall: {
    fontFamily: FontFamilies.regular,
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * LineHeights.relaxed,
    letterSpacing: LetterSpacing.normal,
  } as TextStyle,

  // Label styles
  labelLarge: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * LineHeights.normal,
    letterSpacing: LetterSpacing.wide,
  } as TextStyle,

  labelMedium: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * LineHeights.normal,
    letterSpacing: LetterSpacing.wide,
  } as TextStyle,

  labelSmall: {
    fontFamily: FontFamilies.medium,
    fontSize: FontSizes.xs,
    lineHeight: FontSizes.xs * LineHeights.normal,
    letterSpacing: LetterSpacing.wider,
  } as TextStyle,
} as const;

export type TextStyleKey = keyof typeof TextStyles;