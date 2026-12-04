/**
 * REMOTE Onboarding Screen
 * Multi-page onboarding with animated transitions
 */

import React, { useState, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Easing,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../../hooks/useTheme';
import Button from '../../components/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    icon: 'share-social-outline',
    title: 'Compartilhe sua internet',
    description: 'Transforme sua conexão móvel em uma fonte de renda. Compartilhe com quem precisa, onde estiver.',
    gradient: ['#1677FF', '#39B6FF'],
  },
  {
    id: 2,
    icon: 'wifi-outline',
    title: 'Conecte-se em qualquer lugar',
    description: 'Acesse internet de qualidade através de outros usuários. Simples, seguro e sem contratos.',
    gradient: ['#39B6FF', '#1677FF'],
  },
  {
    id: 3,
    icon: 'cash-outline',
    title: 'Ganhe recompensas',
    description: 'Receba por cada MB compartilhado. Saque quando quiser, direto para sua conta.',
    gradient: ['#10B981', '#34D399'],
  },
  {
    id: 4,
    icon: 'shield-checkmark-outline',
    title: 'Privacidade e segurança',
    description: 'Seus dados ficam protegidos. Criptografia de ponta a ponta e controle total do que compartilha.',
    gradient: ['#8B5CF6', '#A78BFA'],
  },
] as const;

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();

  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const scrollX = useRef(new Animated.Value(0)).current;
  const pageAnimations = useMemo(
    () => onboardingData.map((_, i) => new Animated.Value(i === 0 ? 1 : 0)),
    []
  );

  const totalPages = onboardingData.length;
  const isLastPage = currentPage === totalPages - 1;

  const handlePageChange = (page: number) => {
    if (isTransitioning || page < 0 || page >= totalPages) return;
    setIsTransitioning(true);

    Animated.timing(scrollX, {
      toValue: page * SCREEN_WIDTH,
      duration: durations.normal,
      easing: easings.snap,
      useNativeDriver: Platform.OS !== 'web',
    }).start(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
    });

    // Animate page elements
    pageAnimations.forEach((anim: Animated.Value, i: number) => {
      Animated.timing(anim, {
        toValue: i === page ? 1 : 0,
        duration: durations.normal,
        easing: Easing.out(Easing.quad),
        useNativeDriver: Platform.OS !== 'web',
      }).start();
    });
  };

  const handleNext = () => {
    if (isLastPage) {
      router.replace('/(auth)/login');
    } else {
      handlePageChange(currentPage + 1);
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  const renderPage = (item: typeof onboardingData[0], index: number) => {
    const anim = pageAnimations[index];
    const opacity = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    });
    const translateY = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [40, 0],
    });

    return (
      <Animated.View
        key={item.id}
        style={[
          styles.page,
          { width: SCREEN_WIDTH },
        ]}
      >
        <Animated.View
          style={{
            opacity,
            transform: [{ translateY }],
          }}
        >
          {/* Icon with gradient background */}
          <View style={styles.iconContainer}>
            <View
              style={[
                styles.iconBackground,
                {
                  backgroundColor: colors.surface,
                },
              ]}
            >
              <Ionicons name={item.icon} size={48} color={colors.primary} />
            </View>
          </View>

          <Text style={styles.pageTitle}>{item.title}</Text>
          <Text style={styles.pageDescription}>{item.description}</Text>
        </Animated.View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip button */}
      <View style={styles.skipContainer}>
        <TouchableOpacity
          onPress={handleSkip}
          style={styles.skipButton}
          accessibilityLabel="Pular onboarding"
        >
          <Text style={styles.skipText}>Pular</Text>
        </TouchableOpacity>
      </View>

      {/* Pages */}
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        bounces={false}
        scrollEnabled={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          // eslint-disable-next-line react-hooks/rules-of-hooks
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: Platform.OS !== 'web' }
        )}
        style={styles.scrollView}
      >
        {onboardingData.map(renderPage)}
      </Animated.ScrollView>

      {/* Page indicators */}
      <View style={styles.indicatorsContainer}>
        {onboardingData.map((_, index) => (
          <Animated.View
            key={index}
            style={[
              styles.indicator,
              {
                backgroundColor: index === currentPage ? colors.primary : colors.border,
                width: index === currentPage ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Next/Get Started button */}
      <View style={styles.buttonContainer}>
        <Button
          title={isLastPage ? 'Começar' : 'Próximo'}
          variant="primary"
          size="lg"
          fullWidth
          onPress={handleNext}
          testID="onboarding-next"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B12',
  },
  skipContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    alignItems: 'flex-end',
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1A2234',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#94A3B8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  page: {
    alignItems: 'center',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconBackground: {
    width: 104,
    height: 104,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1677FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#263244',
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  pageDescription: {
    fontSize: 16,
    fontWeight: '400',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 26,
    letterSpacing: 0.3,
  },
  indicatorsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    width: '100%',
  },
});