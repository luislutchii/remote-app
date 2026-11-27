/**
 * REMOTE Consumption Indicator Component
 * Visual data usage indicator with progress ring/bar
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useColors, useTextStyles, useSpacing } from '../hooks/useTheme';

export type ConsumptionVariant = 'ring' | 'bar' | 'compact';
export type ConsumptionSize = 'sm' | 'md' | 'lg';

interface ConsumptionIndicatorProps {
  used: number; // bytes
  total: number; // bytes
  variant?: ConsumptionVariant;
  size?: ConsumptionSize;
  showLabel?: boolean;
  showValues?: boolean;
  label?: string;
  style?: ViewStyle;
  testID?: string;
}

const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

const formatPercent = (used: number, total: number): string => {
  if (total === 0) return '0%';
  return Math.round((used / total) * 100) + '%';
};

const ConsumptionIndicator = ({
  used,
  total,
  variant = 'ring',
  size = 'md',
  showLabel = true,
  showValues = true,
  label = 'Dados utilizados',
  style,
  testID,
}: ConsumptionIndicatorProps) => {
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();

  const percent = total > 0 ? Math.min(used / total, 1) : 0;
  const percentText = formatPercent(used, total);
  const usedText = formatBytes(used);
  const totalText = formatBytes(total);

  const sizeMap = {
    sm: { ringSize: 48, strokeWidth: 4, fontSize: 11, barHeight: 6 },
    md: { ringSize: 64, strokeWidth: 6, fontSize: 13, barHeight: 8 },
    lg: { ringSize: 88, strokeWidth: 8, fontSize: 15, barHeight: 10 },
  };

  const { ringSize, strokeWidth, fontSize, barHeight } = sizeMap[size];
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * (1 - percent);

  // Determine color based on usage percentage
  const getColor = (p: number) => {
    if (p >= 0.9) return colors.error;
    if (p >= 0.7) return colors.warning;
    return colors.primary;
  };

  const progressColor = getColor(percent);

  // Transform string for SVG rotation
  const ringTransform = `rotate(-90 ${ringSize / 2} ${ringSize / 2})`;
  const compactTransform = `rotate(-90 ${ringSize * 0.3} ${ringSize * 0.3})`;

  if (variant === 'ring') {
    return (
      <View style={{ alignItems: 'center', gap: spacing[3], ...style }} testID={testID}>
        <View style={{ width: ringSize, height: ringSize, position: 'relative' }}>
          <Svg width={ringSize} height={ringSize}>
            {/* Background circle */}
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke={colors.border}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {/* Progress circle */}
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke={progressColor}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
              transform={ringTransform}
            />
          </Svg>
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' }}>
            <Text
              style={{
                fontSize: fontSize + 4,
                fontWeight: '700',
                fontFamily: textStyles.headlineSmall.fontFamily,
                color: colors.text,
              }}
            >
              {percentText}
            </Text>
          </View>
        </View>
        {(showLabel || showValues) && (
          <View style={{ alignItems: 'center', gap: spacing[1] }}>
            {showLabel && (
              <Text style={{ ...textStyles.labelSmall, color: colors.textSecondary, fontSize }}>
                {label}
              </Text>
            )}
            {showValues && (
              <Text style={{ ...textStyles.bodySmall, color: colors.textMuted, fontSize: fontSize - 1 }}>
                {usedText} de {totalText}
              </Text>
            )}
          </View>
        )}
      </View>
    );
  }

  if (variant === 'bar') {
    return (
      <View style={{ width: '100%', gap: spacing[2], ...style }} testID={testID}>
        <View
          style={{
            height: barHeight,
            borderRadius: barHeight / 2,
            backgroundColor: colors.border,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              height: '100%',
              width: `${percent * 100}%`,
              backgroundColor: progressColor,
              borderRadius: barHeight / 2,
            }}
          />
        </View>
        {(showLabel || showValues) && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            {showLabel && (
              <Text style={{ ...textStyles.labelSmall, color: colors.textSecondary, fontSize }}>
                {label}
              </Text>
            )}
            {showValues && (
              <Text style={{ ...textStyles.bodySmall, color: colors.textMuted, fontSize: fontSize - 1 }}>
                {usedText} / {totalText} ({percentText})
              </Text>
            )}
          </View>
        )}
      </View>
    );
  }

  // Compact variant - horizontal with small ring
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing[3], ...style }} testID={testID}>
      <View style={{ width: ringSize * 0.6, height: ringSize * 0.6, position: 'relative' }}>
        <Svg width={ringSize * 0.6} height={ringSize * 0.6}>
          <Circle
            cx={ringSize * 0.3}
            cy={ringSize * 0.3}
            r={radius * 0.6}
            stroke={colors.border}
            strokeWidth={strokeWidth * 0.8}
            fill="none"
          />
          <Circle
            cx={ringSize * 0.3}
            cy={ringSize * 0.3}
            r={radius * 0.6}
            stroke={progressColor}
            strokeWidth={strokeWidth * 0.8}
            strokeDasharray={strokeDasharray * 0.6}
            strokeDashoffset={strokeDashoffset * 0.6}
            strokeLinecap="round"
            fill="none"
            transform={compactTransform}
          />
        </Svg>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        {showLabel && (
          <Text style={{ ...textStyles.labelMedium, color: colors.text, fontSize }}>
            {label}
          </Text>
        )}
        {showValues && (
          <Text style={{ ...textStyles.bodySmall, color: colors.textMuted, fontSize: fontSize - 1 }}>
            {usedText} / {totalText} ({percentText})
          </Text>
        )}
      </View>
    </View>
  );
};

export default ConsumptionIndicator;