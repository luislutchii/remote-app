/**
 * REMOTE Bottom Navigation Component
 * Premium tab bar with animated indicators
 */

import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Animated, Easing, Platform } from 'react-native';
import { useNavigation, useRoute } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../hooks/useTheme';

export interface TabItem {
  name: string;
  label: string;
  icon: string;
  focusedIcon?: string;
  badge?: number | string;
  testID?: string;
}

interface BottomNavigationProps {
  tabs: TabItem[];
  style?: ViewStyle;
  testID?: string;
}

const BottomNavigation = ({ tabs, style, testID }: BottomNavigationProps) => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();

  const activeTabIndex = tabs.findIndex((tab) => route.name === tab.name) || 0;
  const tabWidth = 1 / tabs.length;

  // Animated indicator position
  const indicatorPosition = useRef(new Animated.Value(activeTabIndex * tabWidth)).current;

  const animateIndicator = (index: number) => {
    Animated.timing(indicatorPosition, {
      toValue: index * tabWidth,
      duration: durations.normal,
      easing: Easing.out(Easing.quad),
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const handleTabPress = (index: number, tab: TabItem) => {
    if (index === activeTabIndex) return;
    animateIndicator(index);
    navigation.navigate(tab.name as any);
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    height: 72,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    position: 'relative',
    ...style,
  };

  // Shadow for elevated look
  const shadowStyle: ViewStyle = {
    shadowColor: colors.background,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  };

  const tabContainerStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <View style={[containerStyle, shadowStyle]} testID={testID}>
      {/* Animated indicator */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 4,
          height: 4,
          width: `${tabWidth * 100}%`,
          backgroundColor: colors.primary,
          borderRadius: 2,
          transform: [
            { translateX: indicatorPosition.interpolate({
                inputRange: [0, 1 - tabWidth],
                outputRange: [0, '100%'],
              }) },
          ],
        }}
      />

      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => handleTabPress(index, tab)}
          style={tabContainerStyle}
          accessibilityRole="tab"
          accessibilityState={{ selected: index === activeTabIndex }}
          accessibilityLabel={tab.label}
          testID={tab.testID || `tab-${tab.name}`}
        >
          <View style={{ position: 'relative', paddingTop: spacing[1] }}>
            <Ionicons
              name={index === activeTabIndex ? (tab.focusedIcon || tab.icon) : tab.icon}
              size={26}
              color={index === activeTabIndex ? colors.primary : colors.textMuted}
            />
            <Text
              style={{
                ...textStyles.labelSmall,
                color: index === activeTabIndex ? colors.primary : colors.textMuted,
                marginTop: spacing[1],
                fontWeight: index === activeTabIndex ? '600' : '500',
              }}
            >
              {tab.label}
            </Text>
            {tab.badge !== undefined && (
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  right: -6,
                  minWidth: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: colors.error,
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingHorizontal: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: 9,
                    fontWeight: '700',
                    color: colors.textInverse,
                    fontFamily: textStyles.labelSmall.fontFamily,
                  }}
                >
                  {typeof tab.badge === 'number' && tab.badge > 99 ? '99+' : tab.badge}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default BottomNavigation;