/**
 * REMOTE Button Component
 * Premium button with multiple variants, sizes, and states
 */

import React, { forwardRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Platform,
} from 'react-native';
import LinearGradient from 'expo-linear-gradient';
import { useColors, useTextStyles, useBorderRadius, useShadows, useComponentSizes, useDurations, useEasings } from '../hooks/useTheme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  testID?: string;
}

const variantStyles = (colors: ReturnType<typeof useColors>, variant: ButtonVariant) => {
  switch (variant) {
    case 'primary':
      return {
        gradient: colors.gradientPrimary,
        textColor: colors.textInverse,
        borderColor: 'transparent',
        backgroundColor: colors.primary,
      };
    case 'secondary':
      return {
        gradient: [colors.secondary, colors.secondaryLight],
        textColor: colors.textInverse,
        borderColor: 'transparent',
        backgroundColor: colors.secondary,
      };
    case 'outline':
      return {
        gradient: null,
        textColor: colors.primary,
        borderColor: colors.primary,
        backgroundColor: 'transparent',
      };
    case 'ghost':
      return {
        gradient: null,
        textColor: colors.primary,
        borderColor: 'transparent',
        backgroundColor: colors.primaryMuted,
      };
    case 'danger':
      return {
        gradient: [colors.error, '#DC2626'],
        textColor: colors.textInverse,
        borderColor: 'transparent',
        backgroundColor: colors.error,
      };
    case 'success':
      return {
        gradient: [colors.success, '#059669'],
        textColor: colors.textInverse,
        borderColor: 'transparent',
        backgroundColor: colors.success,
      };
    default:
      return variantStyles(colors, 'primary');
  }
};

const Button = forwardRef<TouchableOpacity, ButtonProps>(
  (
    {
      title,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      disabled = false,
      loading = false,
      leftIcon,
      rightIcon,
      onPress,
      style,
      textStyle,
      testID,
    },
    ref
  ) => {
    const colors = useColors();
    const textStyles = useTextStyles();
    const borderRadius = useBorderRadius();
    const shadows = useShadows();
    const componentSizes = useComponentSizes();
    const durations = useDurations();
    const easings = useEasings();

    const { gradient, textColor, borderColor, backgroundColor } = variantStyles(colors, variant);
    const buttonSize = componentSizes.button[size];

    const containerStyle: ViewStyle = {
      height: buttonSize.height,
      paddingHorizontal: buttonSize.paddingHorizontal,
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
      width: fullWidth ? '100%' : undefined,
      opacity: disabled || loading ? 0.6 : 1,
      ...shadows.md,
      borderWidth: borderColor !== 'transparent' ? 1.5 : 0,
      borderColor,
      backgroundColor: gradient ? 'transparent' : backgroundColor,
    };

    const textStyleFinal: TextStyle = {
      ...textStyles.labelLarge,
      color: textColor,
      fontWeight: '600',
    };

    const isGradient = variant === 'primary' || variant === 'secondary' || variant === 'danger' || variant === 'success';

    const handlePressIn = () => {
      // Scale down animation could be added with Reanimated
    };

    const handlePressOut = () => {
      // Scale up animation
    };

    const content = (
      <>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={textColor}
            style={{ marginRight: leftIcon ? 8 : 0 }}
          />
        ) : leftIcon ? (
          <React.Fragment>{leftIcon}</React.Fragment>
        ) : null}
        <Text style={[{ ...textStyleFinal, opacity: loading ? 0 : 1 }, textStyle]}>{title}</Text>
        {!loading && rightIcon ? <React.Fragment>{rightIcon}</React.Fragment> : null}
      </>
    );

    if (isGradient && gradient) {
      return (
        <LinearGradient
          colors={gradient}
          style={[containerStyle, style]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <TouchableOpacity
            ref={ref}
            activeOpacity={disabled || loading ? 1 : 0.9}
            onPress={disabled || loading ? undefined : onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 8 }}
            testID={testID}
            disabled={disabled || loading}
            {...(Platform.OS === 'android' && { rippleColor: colors.primaryMuted })}
          >
            {content}
          </TouchableOpacity>
        </LinearGradient>
      );
    }

    return (
      <TouchableOpacity
        ref={ref}
        activeOpacity={disabled || loading ? 1 : 0.9}
        onPress={disabled || loading ? undefined : onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[containerStyle, style]}
        testID={testID}
        disabled={disabled || loading}
        {...(Platform.OS === 'android' && { rippleColor: colors.primaryMuted })}
      >
        {content}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

export default Button;