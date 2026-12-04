/**
 * REMOTE Register Screen
 * Clean registration with form validation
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
import { useColors, useTextStyles, useSpacing } from '../../hooks/useTheme';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function RegisterScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const validateName = (value: string): boolean => {
    if (!value.trim()) {
      setNameError('Nome é obrigatório');
      return false;
    }
    if (value.trim().length < 2) {
      setNameError('Nome deve ter pelo menos 2 caracteres');
      return false;
    }
    setNameError('');
    return true;
  };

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
    if (value.length < 8) {
      setPasswordError('Senha deve ter pelo menos 8 caracteres');
      return false;
    }
    if (!/[A-Z]/.test(value)) {
      setPasswordError('Senha deve ter pelo menos uma maiúscula');
      return false;
    }
    if (!/[0-9]/.test(value)) {
      setPasswordError('Senha deve ter pelo menos um número');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateConfirmPassword = (value: string): boolean => {
    if (!value) {
      setConfirmPasswordError('Confirme sua senha');
      return false;
    }
    if (value !== password) {
      setConfirmPasswordError('Senhas não conferem');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const handleRegister = async () => {
    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword);

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) return;
    if (!termsAccepted) {
      setConfirmPasswordError('Você deve aceitar os termos de uso');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise<void>((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);

    // Navigate to main app (demo mode)
    router.replace('/(tabs)');
  };

  const handleLogin = () => {
    router.replace('/(auth)/login');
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
            <Text style={styles.title}>Crie sua conta</Text>
            <Text style={styles.subtitle}>
              Comece a compartilhar e ganhar hoje mesmo
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            <Input
              label="Nome completo"
              placeholder="João Silva"
              value={name}
              onChangeText={setName}
              onBlur={() => validateName(name)}
              error={nameError}
              leftIcon={<Ionicons name="person-outline" size={22} color={colors.textMuted} />}
              autoCapitalize="words"
              autoComplete="name"
              testID="register-name"
            />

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
              testID="register-email"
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
              autoComplete="new-password"
              testID="register-password"
            />

            <Input
              label="Confirmar senha"
              placeholder="••••••••"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              onBlur={() => validateConfirmPassword(confirmPassword)}
              error={confirmPasswordError}
              secureTextEntry={!showPassword}
              leftIcon={<Ionicons name="lock-closed-outline" size={22} color={colors.textMuted} />}
              autoComplete="new-password"
              testID="register-confirm-password"
            />

            {/* Terms checkbox */}
            <TouchableOpacity
              onPress={() => setTermsAccepted(!termsAccepted)}
              style={styles.termsContainer}
            >
              <View
                style={[
                  styles.checkbox,
                  termsAccepted && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
              >
                {termsAccepted && (
                  <Ionicons name="checkmark" size={20} color={colors.textInverse} />
                )}
              </View>
              <Text style={styles.termsText}>
                Aceito os {' '}
                <Text style={styles.termsLink}>Termos de Uso</Text>
                {' '} e a {' '}
                <Text style={styles.termsLink}>Política de Privacidade</Text>
              </Text>
            </TouchableOpacity>

            {/* Register button */}
            <Button
              title="Criar conta"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
              onPress={handleRegister}
              testID="register-button"
            />
          </View>

          {/* Login link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Já tem conta? </Text>
            <TouchableOpacity onPress={handleLogin}>
              <Text style={styles.loginLink}>Entrar</Text>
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
    paddingVertical: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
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
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#94A3B8',
  },
  formContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 24,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#263244',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
    flexShrink: 0,
  },
  termsText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
    lineHeight: 20,
    flex: 1,
  },
  termsLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1677FF',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 16,
  },
  loginText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#94A3B8',
  },
  loginLink: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1677FF',
  },
  demoNotice: {
    paddingVertical: 16,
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