/**
 * REMOTE Status Indicator Component
 * Visual indicator for connection states
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useColors, useTextStyles, useBorderRadius, useSpacing, useDurations } from '../hooks/useTheme';

export type StatusType = 'connected' | 'connecting' | 'disconnected' | 'error' | 'waiting' | 'limited';
export type StatusSize = 'sm' | 'md' | 'lg';

interface StatusIndicatorProps {
  type: StatusType;
  label?: string;
  size?: StatusSize;
  showPulse?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  testID?: string;
}

const StatusIndicator = ({
  type,
  label,
  size = 'md',
  showPulse = true,
  style,
  labelStyle,
  testID,
}: StatusIndicatorProps) => {
  const colors = useColors();
  const textStyles = useTextStyles();
  const borderRadius = useBorderRadius();
  const spacing = useSpacing();
  const durations = useDurations();

  const pulseAnim = useSharedValue(0);

  const sizeMap = {
    sm: { dot: 8, fontSize: 11, gap: 6 },
    md: { dot: 10, fontSize: 13, gap: 8 },
    lg: { dot: 14, fontSize: 15, gap: 10 },
  };

  const { dot, fontSize, gap } = sizeMap[size];

  const colorMap = {
    connected: colors.success,
    connecting: colors.warning,
    disconnected: colors.textMuted,
    error: colors.error,
    waiting: colors.info,
    limited: colors.warning,
  };

  const textMap = {
    connected: 'Conectado',
    connecting: 'Conectando...',
    disconnected: 'Desconectado',
    error: 'Erro na conexão',
    waiting: 'Aguardando...',
    limited: 'Conexão limitada',
  };

  const dotColor = colorMap[type];
  const defaultLabel = textMap[type];

  // Pulse animation for active states
  React.useEffect(() => {
    if (showPulse && (type === 'connected' || type === 'connecting' || type === 'waiting')) {
      pulseAnim.value = withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.quad) }, () => {
        pulseAnim.value = withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.quad) });
      });
    }
  }, [type, showPulse, pulseAnim]);

  const animatedDotStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: pulseAnim.value.interpolate({ inputRange: [0, 1], outputRange: [1, 1.4] }) },
    ],
    opacity: pulseAnim.value.interpolate({ inputRange: [0, 1], outputRange: [1, 0.4] }),
  }));

  const dotStyle: ViewStyle = {
    width: dot,
    height: dot,
    borderRadius: borderRadius.full,
    backgroundColor: dotColor,
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap,
    ...style,
  };

  const textStyle: TextStyle = {
    fontSize,
    fontFamily: textStyles.labelMedium.fontFamily,
    fontWeight: '500',
    color: label ? colors.textSecondary : dotColor,
    ...labelStyle,
  };

  return (
    <View style={containerStyle} testID={testID}>
      <View style={dotStyle}>
        {(showPulse && (type === 'connected' || type === 'connecting' || type === 'waiting')) && (
          <Animated.View style={[animatedDotStyle, { ...dotStyle, position: 'absolute', top: 0, left: 0 }]} />
        )}
      </View>
      {label !== undefined ? (
        <Text style={textStyle}>{label || defaultLabel}</Text>
      ) : (
        <Text style={textStyle}>{defaultLabel}</Text>
      )}
    </View>
  );
};

export default StatusIndicator;