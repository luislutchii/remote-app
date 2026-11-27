/**
 * REMOTE Splash Screen
 * Premium animated splash screen
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useColors, useTextStyles, useDurations, useEasings } from '../../hooks/useTheme';

export default function SplashScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const durations = useDurations();
  const easings = useEasings();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const textFadeAnim = useRef(new Animated.Value(0)).current;
  const textSlideAnim = useRef(new Animated.Value(30)).current;

  // useNativeDriver only works on native, not web
  const nativeDriver = Platform.OS !== 'web';

  useEffect(() => {
    // Sequence animations
    Animated.sequence([
      // Fade in and scale up logo
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: durations.slow,
          easing: Easing.out(Easing.quad),
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: durations.slow,
          easing: easings.springGentle,
          useNativeDriver: nativeDriver,
        }),
      ]),
      // Fade in and slide up text
      Animated.parallel([
        Animated.timing(textFadeAnim, {
          toValue: 1,
          duration: durations.normal,
          easing: Easing.out(Easing.quad),
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(textSlideAnim, {
          toValue: 0,
          duration: durations.normal,
          easing: Easing.out(Easing.quad),
          useNativeDriver: nativeDriver,
        }),
      ]),
      // Hold
      Animated.delay(durations.normal),
      // Fade out everything
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: durations.normal,
          easing: Easing.in(Easing.quad),
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(textFadeAnim, {
          toValue: 0,
          duration: durations.fast,
          easing: Easing.in(Easing.quad),
          useNativeDriver: nativeDriver,
        }),
      ]),
    ]).start(() => {
      // Navigate to onboarding or main app
      router.replace('/(auth)/onboarding');
    });
  }, [router, durations, easings, nativeDriver]);

  const animatedLogoStyle = {
    opacity: fadeAnim,
    transform: [{ scale: scaleAnim }],
  };

  const animatedTextStyle = {
    opacity: textFadeAnim,
    transform: [{ translateY: textSlideAnim }],
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, animatedLogoStyle]}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>REMOTE</Text>
        </View>
        <Animated.View style={[styles.tagline, animatedTextStyle]}>
          <Text style={styles.taglineText}>Compartilhe conexão. Ganhe liberdade.</Text>
        </Animated.View>
      </Animated.View>

      <Animated.View style={[styles.footer, animatedTextStyle]}>
        <Text style={styles.footerText}>by Lutchi Enterprise Systems</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B12',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1677FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1677FF',
    letterSpacing: -0.5,
  },
  tagline: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  taglineText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#94A3B8',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  footer: {
    position: 'absolute',
    bottom: 60,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
    letterSpacing: 0.5,
  },
});