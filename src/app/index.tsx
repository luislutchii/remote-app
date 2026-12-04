/**
 * REMOTE App Entry Point
 * Renders splash screen then navigates to onboarding after delay
 */

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export default function Index() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);
  const [routerReady, setRouterReady] = useState(false);
  
  useEffect(() => {
    setRouterReady(true);
  }, []);
  
  useEffect(() => {
    if (!routerReady) return;
    // Navigate to onboarding after splash animation completes (3 seconds)
    const timer = setTimeout(() => {
      setShowSplash(false);
      router.replace('/(auth)/onboarding');
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [router, routerReady]);
  
  if (showSplash) {
    return (
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>REMOTE</Text>
          </View>
        </View>
        <Text style={styles.taglineText}>Compartilhe conexão. Ganhe liberdade.</Text>
        <Text style={styles.footerText}>by Lutchi Enterprise Systems</Text>
      </View>
    );
  }
  
  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B12',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    padding: 24,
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
    fontFamily: 'Inter',
  },
  taglineText: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  footerText: {
    fontSize: 12,
    color: '#64748B',
    fontFamily: 'Inter',
  },
});