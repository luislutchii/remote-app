/**
 * REMOTE Login Screen
 * Clean, premium login with form validation
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useBorderRadius } from '../../hooks/useTheme';
import { Spacing as spacing } from '../../constants';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function LoginScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const borderRadius = useBorderRadius();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      setEmailError('E-mail é obrigatório');
      return false;
    }
    if (!emailRegex.test(value)) {
      setEmailError('E-mail inválido');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (value: string): boolean => {
    if (!value) {
      setPasswordError('Senha é obrigatória');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Senha deve ter pelo menos 6 caracteres');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleLogin = async () => {
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (!isEmailValid || !isPasswordValid) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise<void>((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);

    // Navigate to main app (demo mode)
    router.replace('/(tabs)');
  };

  const handleForgotPassword = () => {
    // Navigate to forgot password screen
    console.log('Forgot password pressed');
  };

  const handleRegister = () => {
    router.push('/(auth)/register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>REMOTE</Text>
            </View>
          </View>

          {/* Title */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Bem-vindo de volta</Text>
            <Text style={styles.subtitle}>
              Entre na sua conta para continuar
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            <Input
              label="E-mail"
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              onBlur={() => validateEmail(email)}
              error={emailError}
              leftIcon={<Ionicons name="mail-outline" size={22} color={colors.textMuted} />}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              testID="login-email"
            />

            <Input
              label="Senha"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              onBlur={() => validatePassword(password)}
              error={passwordError}
              secureTextEntry={!showPassword}
              leftIcon={<Ionicons name="lock-closed-outline" size={22} color={colors.textMuted} />}
              rightIcon={
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ padding: spacing[1] }}
                  accessibilityLabel={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={22}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              }
              autoComplete="password"
              testID="login-password"
            />

            {/* Forgot password */}
            <TouchableOpacity
              onPress={handleForgotPassword}
              style={styles.forgotPassword}
            >
              <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            {/* Login button */}
            <Button
              title="Entrar"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
              onPress={handleLogin}
              testID="login-button"
            />
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social login */}
          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => console.log('Google login')}
            >
              <Ionicons name="logo-google" size={24} color={colors.text} />
              <Text style={styles.socialButtonText}>Continuar com Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => console.log('Apple login')}
            >
              <Ionicons name="logo-apple" size={24} color={colors.text} />
              <Text style={styles.socialButtonText}>Continuar com Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Register link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Não tem conta? </Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.registerLink}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Demo notice */}
      <View style={styles.demoNotice}>
        <Text style={styles.demoText}>
          Modo demonstração — VPN não implementada nesta fase
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B12',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: spacing[4],
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing[6],
    marginTop: spacing[2],
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#263244',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1677FF',
    letterSpacing: -0.5,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.5,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#94A3B8',
  },
  formContainer: {
    width: '100%',
    gap: spacing[4],
    marginBottom: spacing[6],
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: spacing[1],
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1677FF',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    marginVertical: spacing[4],
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#263244',
  },
  dividerText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  socialContainer: {
    gap: spacing[3],
    marginBottom: spacing[6],
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
    paddingVertical: spacing[3],
    borderRadius: 12,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#263244',
  },
  socialButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  registerText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#94A3B8',
  },
  registerLink: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1677FF',
  },
  demoNotice: {
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: '#263244',
  },
  demoText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
    textAlign: 'center',
  },
});