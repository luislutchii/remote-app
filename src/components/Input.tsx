/**
 * REMOTE Input Component
 * Form input with label, error state, and validation support
 */

import React, { forwardRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';
import { useColors, useTextStyles, useBorderRadius, useSpacing, useDurations } from '../hooks/useTheme';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

interface InputProps extends Omit<TextInputProps, 'style' | 'onChangeText' | 'value'> {
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: InputSize;
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
  value?: string;
  onChangeText?: (text: string) => void;
  testID?: string;
}

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      error,
      helperText,
      leftIcon,
      rightIcon,
      size = 'md',
      fullWidth = true,
      variant = 'outlined',
      value,
      onChangeText,
      onBlur,
      onFocus,
      testID,
      style,
      ...props
    },
    ref
  ) => {
    const colors = useColors();
    const textStyles = useTextStyles();
    const borderRadius = useBorderRadius();
    const spacing = useSpacing();
    const durations = useDurations();

    const [isFocused, setIsFocused] = useState(false);
    const [localValue, setLocalValue] = useState(value || '');
    const controlled = value !== undefined;

    useEffect(() => {
      if (controlled) {
        setLocalValue(value);
      }
    }, [value, controlled]);

    const handleChangeText = (text: string) => {
      if (!controlled) {
        setLocalValue(text);
      }
      onChangeText?.(text);
    };

    const inputHeight = size === 'sm' ? 40 : size === 'lg' ? 56 : 48;
    const paddingHorizontal = size === 'sm' ? 12 : size === 'lg' ? 20 : 16;
    const fontSize = size === 'sm' ? 13 : size === 'lg' ? 17 : 15;

    const getBorderColor = () => {
      if (error) return colors.error;
      if (isFocused) return colors.borderFocus;
      return colors.border;
    };

    const getBackgroundColor = () => {
      if (variant === 'filled') return colors.surfaceOverlay;
      return colors.surface;
    };

    const containerStyle: ViewStyle = {
      width: fullWidth ? '100%' : undefined,
      gap: spacing[1],
      ...style,
    };

    const inputContainerStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      height: inputHeight,
      paddingHorizontal: paddingHorizontal,
      borderRadius: borderRadius.md,
      borderWidth: variant === 'outlined' ? 1.5 : 0,
      borderColor: getBorderColor(),
      backgroundColor: getBackgroundColor(),
      gap: spacing[2],
    };

    const inputStyle: TextStyle = {
      flex: 1,
      fontSize,
      color: colors.text,
      fontFamily: textStyles.bodyMedium.fontFamily,
      lineHeight: textStyles.bodyMedium.lineHeight,
    };

    const labelStyle: TextStyle = {
      ...textStyles.labelSmall,
      color: error ? colors.error : isFocused ? colors.primary : colors.textSecondary,
    };

    const helperStyle: TextStyle = {
      ...textStyles.labelSmall,
      color: error ? colors.error : colors.textMuted,
    };

    return (
      <View style={containerStyle} testID={testID}>
        {label && <Text style={labelStyle}>{label}</Text>}
        <View
          style={[
            inputContainerStyle,
            isFocused && { shadowColor: colors.primary, shadowOpacity: 0.15, shadowRadius: 8, elevation: 2 },
          ]}
        >
          {leftIcon && (
            <View style={{ paddingLeft: spacing[1] }}>{leftIcon}</View>
          )}
          <TextInput
            ref={ref}
            value={localValue}
            onChangeText={handleChangeText}
            onBlur={() => {
              setIsFocused(false);
              onBlur?.(null as any);
            }}
            onFocus={() => {
              setIsFocused(true);
              onFocus?.(null as any);
            }}
            placeholder={placeholder}
            placeholderTextColor={colors.textDisabled}
            style={inputStyle}
            selectionColor={colors.primary}
            caretColor={colors.primary}
            {...props}
          />
          {rightIcon && <View style={{ paddingRight: spacing[1] }}>{rightIcon}</View>}
        </View>
        {(error || helperText) && (
          <Text style={helperStyle}>
            {error || helperText}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';

export default Input;