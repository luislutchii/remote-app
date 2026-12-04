/**
 * REMOTE Modal Component
 * Animated modal with backdrop, multiple sizes and positions
 */

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  Animated,
  Easing,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  BackHandler,
  SafeAreaView,
} from 'react-native';
import { useColors, useBorderRadius, useShadows, useSpacing, useDurations, useTextStyles } from '../hooks/useTheme';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ModalPosition = 'center' | 'bottom';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  size?: ModalSize;
  position?: ModalPosition;
  closeOnBackdropPress?: boolean;
  closeOnBackButton?: boolean;
  showHandle?: boolean;
  testID?: string;
}

interface ModalRef {
  open: () => void;
  close: () => void;
}

const sizeMap = (width: number, size: ModalSize) => {
  switch (size) {
    case 'sm': return width * 0.85;
    case 'md': return width * 0.9;
    case 'lg': return width * 0.95;
    case 'xl': return width * 0.98;
    case 'full': return width;
    default: return width * 0.9;
  }
};

const Modal = forwardRef<ModalRef, ModalProps>(
  (
    {
      visible,
      onClose,
      children,
      title,
      subtitle,
      size = 'md',
      position = 'center',
      closeOnBackdropPress = true,
      closeOnBackButton = true,
      showHandle = position === 'bottom',
      testID,
    },
    ref
  ) => {
    const colors = useColors();
    const borderRadius = useBorderRadius();
    const shadows = useShadows();
    const spacing = useSpacing();
    const durations = useDurations();
    const textStyles = useTextStyles();
    const zIndex = { modalBackdrop: 1000, modal: 1010 };

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(0)).current;
    const screenHeight = useRef(800).current;
    const screenWidth = useRef(375).current;

    // Handle Android back button
    useEffect(() => {
      if (Platform.OS === 'android' && closeOnBackButton) {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
          if (visible) {
            onClose();
            return true;
          }
          return false;
        });
        return () => backHandler.remove();
      }
    }, [visible, closeOnBackButton, onClose]);

    useEffect(() => {
      if (visible) {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: durations.normal,
            easing: Easing.out(Easing.quad),
            useNativeDriver: Platform.OS !== 'web',
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: durations.normal,
            easing: Easing.out(Easing.quad),
            useNativeDriver: Platform.OS !== 'web',
          }),
        ]).start();
        Keyboard.dismiss();
      } else {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: durations.fast,
            easing: Easing.in(Easing.quad),
            useNativeDriver: Platform.OS !== 'web',
          }),
          Animated.timing(slideAnim, {
            toValue: position === 'bottom' ? screenHeight : 50,
            duration: durations.fast,
            easing: Easing.in(Easing.quad),
            useNativeDriver: Platform.OS !== 'web',
          }),
        ]).start();
      }
    }, [visible, position, durations, screenHeight]);

    useImperativeHandle(ref, () => ({
      open: () => {}, // Would need parent to control visibility
      close: onClose,
    }));

    const modalWidth = sizeMap(screenWidth, size);
    const borderRadiusValue = position === 'bottom' ? borderRadius['2xl'] : borderRadius.xl;

    const backdropStyle: ViewStyle = {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      backgroundColor: colors.overlay,
      zIndex: zIndex.modalBackdrop,
      opacity: fadeAnim,
    };

    const translateY = position === 'bottom'
      ? slideAnim.interpolate({
          inputRange: [0, screenHeight],
          outputRange: [0, screenHeight],
        })
      : slideAnim.interpolate({
          inputRange: [0, 50],
          outputRange: [0, -50],
        });

    const modalContainerStyle: ViewStyle = {
      position: 'absolute',
      left: (screenWidth - modalWidth) / 2,
      bottom: position === 'bottom' ? 0 : undefined,
      top: position === 'center' ? '50%' : undefined,
      transform: [
        { translateX: -((screenWidth - modalWidth) / 2) },
        { translateY },
        ...(position === 'center' ? [{ translateY: -50 }] : []),
      ],
      width: modalWidth,
      maxHeight: screenHeight * 0.9,
      borderTopLeftRadius: borderRadiusValue,
      borderTopRightRadius: borderRadiusValue,
      borderBottomLeftRadius: position === 'bottom' ? 0 : borderRadiusValue,
      borderBottomRightRadius: position === 'bottom' ? 0 : borderRadiusValue,
      backgroundColor: colors.surface,
      ...shadows['2xl'],
      zIndex: zIndex.modal,
      overflow: 'hidden',
    };

    const handleBackdropPress = () => {
      if (closeOnBackdropPress) {
        onClose();
      }
    };

    return (
      <>
        <TouchableWithoutFeedback onPress={handleBackdropPress} accessible={false}>
          <Animated.View style={backdropStyle} testID={`${testID}-backdrop`} />
        </TouchableWithoutFeedback>
        <Animated.View
          style={modalContainerStyle}
          testID={testID}
          pointerEvents={visible ? 'auto' : 'none'}
        >
          {(title || showHandle) && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: spacing[4],
                paddingVertical: spacing[3],
                borderBottomWidth: 1,
                borderBottomColor: colors.border,
              }}
            >
              {showHandle && (
                <View
                  style={{
                    width: 36,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: colors.borderLight,
                  }}
                />
              )}
              {(title || subtitle) && (
                <View style={{ flex: 1, paddingHorizontal: spacing[3] }}>
                  {title && <Text style={{ ...textStyles.headlineSmall, color: colors.text }}>{title}</Text>}
                  {subtitle && <Text style={{ ...textStyles.bodySmall, color: colors.textMuted, marginTop: 2 }}>{subtitle}</Text>}
                </View>
              )}
              <View style={{ width: 36 }} />
            </View>
          )}
          <SafeAreaView style={{ flex: 1, maxHeight: screenHeight * 0.85 }}>
            {children}
          </SafeAreaView>
        </Animated.View>
      </>
    );
  }
);

Modal.displayName = 'Modal';

export default Modal;