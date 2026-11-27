/**
 * REMOTE Card Component
 * Flexible card with multiple variants and elevation levels
 */

import React, { forwardRef } from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import LinearGradient from 'expo-linear-gradient';
import { useColors, useBorderRadius, useShadows, useSpacing } from '../hooks/useTheme';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'filled' | 'gradient';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  onPress?: () => void;
  style?: ViewStyle;
  testID?: string;
  gradientColors?: string[];
}

const paddingMap = (spacing: ReturnType<typeof useSpacing>, padding: CardPadding) => {
  switch (padding) {
    case 'none': return 0;
    case 'sm': return spacing[3];
    case 'md': return spacing[4];
    case 'lg': return spacing[6];
    default: return spacing[4];
  }
};

const Card = forwardRef<View, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      onPress,
      style,
      testID,
      gradientColors,
    },
    ref
  ) => {
    const colors = useColors();
    const borderRadius = useBorderRadius();
    const shadows = useShadows();
    const spacing = useSpacing();

    const p = paddingMap(spacing, padding);

    let containerStyle: ViewStyle = {
      borderRadius: borderRadius.xl,
      padding: p,
      ...style,
    };

    const isPressable = !!onPress;

    switch (variant) {
      case 'elevated':
        containerStyle = {
          ...containerStyle,
          backgroundColor: colors.surfaceElevated,
          ...shadows.lg,
        };
        break;
      case 'outlined':
        containerStyle = {
          ...containerStyle,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        };
        break;
      case 'filled':
        containerStyle = {
          ...containerStyle,
          backgroundColor: colors.surfaceOverlay,
        };
        break;
      case 'gradient':
        containerStyle = {
          ...containerStyle,
          backgroundColor: 'transparent',
        };
        break;
      default:
        containerStyle = {
          ...containerStyle,
          backgroundColor: colors.surface,
          ...shadows.sm,
        };
    }

    const content = (
      <View
        ref={ref}
        style={containerStyle}
        testID={testID}
        {...(isPressable && {
          onPress,
          accessibilityRole: 'button',
          accessibilityState: { disabled: false },
        })}
      >
        {children}
      </View>
    );

    if (variant === 'gradient' && gradientColors) {
      return (
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: borderRadius.xl }}
        >
          {content}
        </LinearGradient>
      );
    }

    return content;
  }
);

Card.displayName = 'Card';

export default Card;