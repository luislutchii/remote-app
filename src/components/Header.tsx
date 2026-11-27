/**
 * REMOTE Header Component
 * App header with title, actions, and navigation
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing } from '../hooks/useTheme';

export type HeaderVariant = 'default' | 'transparent' | 'solid' | 'gradient';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  variant?: HeaderVariant;
  leftAction?: {
    icon: string;
    onPress: () => void;
    accessibilityLabel?: string;
  };
  rightActions?: Array<{
    icon: string;
    onPress: () => void;
    accessibilityLabel?: string;
    badge?: number | string;
  }>;
  showBackButton?: boolean;
  onBack?: () => void;
  style?: ViewStyle;
  testID?: string;
}

const Header = ({
  title,
  subtitle,
  variant = 'default',
  leftAction,
  rightActions = [],
  showBackButton = false,
  onBack,
  style,
  testID,
}: HeaderProps) => {
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();

  const getBackgroundStyle = (): ViewStyle => {
    switch (variant) {
      case 'transparent':
        return { backgroundColor: 'transparent' };
      case 'solid':
        return { backgroundColor: colors.surface };
      case 'gradient':
        return { backgroundColor: 'transparent' }; // Would need LinearGradient
      default:
        return { backgroundColor: colors.surface };
    }
  };

  const getShadowStyle = (): ViewStyle => {
    if (variant === 'transparent') return {};
    return {
      shadowColor: colors.background,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    };
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    minHeight: 56,
    ...getBackgroundStyle(),
    ...getShadowStyle(),
    ...style,
  };

  const titleContainerStyle: ViewStyle = {
    flex: 1,
    paddingHorizontal: spacing[3],
  };

  const actionButtonStyle: ViewStyle = {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceOverlay,
  };

  const badgeStyle: ViewStyle = {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  };

  const badgeTextStyle: TextStyle = {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textInverse,
    fontFamily: textStyles.labelSmall.fontFamily,
  };

  return (
    <View style={containerStyle} testID={testID}>
      {/* Left side */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing[2] }}>
        {showBackButton && (
          <TouchableOpacity
            onPress={onBack}
            style={actionButtonStyle}
            accessibilityLabel={leftAction?.accessibilityLabel || 'Voltar'}
            testID={`${testID}-back`}
          >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
        {leftAction && !showBackButton && (
          <TouchableOpacity
            onPress={leftAction.onPress}
            style={actionButtonStyle}
            accessibilityLabel={leftAction.accessibilityLabel}
            testID={`${testID}-left-action`}
          >
            <Ionicons name={leftAction.icon} size={24} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {/* Center - Title */}
      {title && (
        <View style={titleContainerStyle}>
          <Text
            style={{
              ...textStyles.headlineMedium,
              color: colors.text,
              textAlign: 'center',
            }}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={{
                ...textStyles.bodySmall,
                color: colors.textMuted,
                textAlign: 'center',
                marginTop: 2,
              }}
            >
              {subtitle}
            </Text>
          )}
        </View>
      )}

      {/* Right side */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing[2] }}>
        {rightActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            onPress={action.onPress}
            style={actionButtonStyle}
            accessibilityLabel={action.accessibilityLabel}
            testID={`${testID}-right-${index}`}
          >
            <Ionicons name={action.icon} size={24} color={colors.text} />
            {action.badge !== undefined && (
              <View style={badgeStyle}>
                <Text style={badgeTextStyle}>
                  {action.badge > 99 ? '99+' : action.badge}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Header;