/**
 * REMOTE Theme Context
 * Provides design system values throughout the app
 */

import React, { createContext, useContext, useMemo, ReactNode, ReactElement } from 'react';
import {
  Colors,
  TextStyles,
  Spacing,
  BorderRadius,
  Shadows,
  Durations,
  Easings,
  ComponentSizes,
} from '../constants';

export interface Theme {
  colors: typeof Colors;
  textStyles: typeof TextStyles;
  spacing: typeof Spacing;
  borderRadius: typeof BorderRadius;
  shadows: typeof Shadows;
  durations: typeof Durations;
  easings: typeof Easings;
  componentSizes: typeof ComponentSizes;
  isDark: true;
}

const defaultTheme: Theme = {
  colors: Colors,
  textStyles: TextStyles,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  durations: Durations,
  easings: Easings,
  componentSizes: ComponentSizes,
  isDark: true,
};

const ThemeContext = createContext<Theme | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useMemo(() => defaultTheme, []);

  return React.createElement(
    ThemeContext.Provider,
    { value: theme },
    children
  );
}

export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    // Return default theme instead of throwing (for components rendered outside provider)
    return defaultTheme;
  }
  return context;
}

// Hook for specific design token categories
export function useColors() {
  return useTheme().colors;
}

export function useTextStyles() {
  return useTheme().textStyles;
}

export function useSpacing() {
  return useTheme().spacing;
}

export function useBorderRadius() {
  return useTheme().borderRadius;
}

export function useShadows() {
  return useTheme().shadows;
}

export function useDurations() {
  return useTheme().durations;
}

export function useEasings() {
  return useTheme().easings;
}

export function useComponentSizes() {
  return useTheme().componentSizes;
}