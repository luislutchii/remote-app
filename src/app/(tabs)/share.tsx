/**
 * REMOTE Share Screen
 * Create and configure internet sharing offers
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings, useBorderRadius } from '../../hooks/useTheme';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Header from '../../components/Header';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo pricing tiers
const PRICING_TIERS = [
  { id: 'free', label: 'Gratuita', price: 0, description: 'Sem custo para receptores', color: '#10B981' },
  { id: 'paid', label: 'Paga', price: 50, description: 'AOA 50,00 por GB', color: '#1677FF' },
];

const DURATION_OPTIONS = [
  { value: 60, label: '1 hora' },
  { value: 180, label: '3 horas' },
  { value: 480, label: '8 horas' },
  { value: 1440, label: '24 horas' },
];

const DATA_LIMIT_OPTIONS = [
  { value: 1 * 1024 * 1024 * 1024, label: '1 GB' },
  { value: 2 * 1024 * 1024 * 1024, label: '2 GB' },
  { value: 5 * 1024 * 1024 * 1024, label: '5 GB' },
  { value: 10 * 1024 * 1024 * 1024, label: '10 GB' },
  { value: 0, label: 'Ilimitado' },
];

const MAX_RECEIVERS_OPTIONS = [
  { value: 1, label: '1 dispositivo' },
  { value: 3, label: '3 dispositivos' },
  { value: 5, label: '5 dispositivos' },
  { value: 10, label: '10 dispositivos' },
];

export default function ShareScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();
  const borderRadius = useBorderRadius();

  const [formData, setFormData] = useState({
    name: '',
    accessCode: '',
    password: '',
    dataLimit: 5 * 1024 * 1024 * 1024, // 5 GB default
    duration: 480, // 8 hours default
    maxReceivers: 3,
    isFree: true,
    pricePerGB: 50,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCodeGenerator, setShowCodeGenerator] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: durations.slow,
        easing: Easing.out(Easing.quad),
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: durations.slow,
        easing: easings.springGentle,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, [durations, easings]);

  const animatedStyle = {
    opacity: fadeAnim,
    transform: [{ translateY: slideAnim }],
  };

  const generateAccessCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, accessCode: code }));
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let password = '';
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, password }));
  };

  const validateField = (name: string, value: any): boolean => {
    switch (name) {
      case 'name':
        if (!value.trim()) {
          setErrors(prev => ({ ...prev, name: 'Nome da partilha é obrigatório' }));
          return false;
        }
        if (value.trim().length < 3) {
          setErrors(prev => ({ ...prev, name: 'Nome deve ter pelo menos 3 caracteres' }));
          return false;
        }
        break;
      case 'accessCode':
        if (!value.trim()) {
          setErrors(prev => ({ ...prev, accessCode: 'Código de acesso é obrigatório' }));
          return false;
        }
        if (value.trim().length !== 6) {
          setErrors(prev => ({ ...prev, accessCode: 'Código deve ter 6 caracteres' }));
          return false;
        }
        break;
      case 'password':
        if (!value.trim()) {
          setErrors(prev => ({ ...prev, password: 'Senha é obrigatória' }));
          return false;
        }
        if (value.trim().length < 8) {
          setErrors(prev => ({ ...prev, password: 'Senha deve ter pelo menos 8 caracteres' }));
          return false;
        }
        break;
    }
    setErrors(prev => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    return true;
  };

  const handleSubmit = async () => {
    // Validate all fields
    const isNameValid = validateField('name', formData.name);
    const isCodeValid = validateField('accessCode', formData.accessCode);
    const isPasswordValid = validateField('password', formData.password);

    if (!isNameValid || !isCodeValid || !isPasswordValid) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);

    // Show success modal or navigate
    router.push('/(tabs)/share/success');
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return 'Ilimitado';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDuration = (minutes: number): string => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  };

  const renderOptionButton = (
    option: { value: any; label: string },
    selectedValue: any,
    onPress: () => void,
    style?: any
  ) => {
    const isSelected = selectedValue === option.value;
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.optionButton,
          isSelected && styles.optionButtonSelected,
          style,
        ]}
      >
        <Text style={[
          styles.optionButtonText,
          isSelected && styles.optionButtonTextSelected,
        ]}>
          {option.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Header
          title="Partilhar Internet"
          subtitle="Crie uma oferta de conexão"
          leftAction={{
            icon: 'chevron-back',
            onPress: () => router.back(),
            accessibilityLabel: 'Voltar',
          }}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
          >
            {/* Info banner */}
            <Card variant="gradient" gradientColors={['#1677FF20', '#39B6FF20']} style={styles.infoCard}>
              <View style={styles.infoCardContent}>
                <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
                <View style={{ flex: 1, marginLeft: spacing[3] }}>
                  <Text style={styles.infoCardTitle}>Modo demonstração</Text>
                  <Text style={styles.infoCardText}>
                    A criação de ofertas é apenas visual. A tecnologia VPN real será implementada na próxima fase.
                  </Text>
                </View>
              </View>
            </Card>

            {/* Basic Info Section */}
            <Card variant="outlined" style={styles.formCard}>
              <Text style={styles.sectionTitle}>Informações básicas</Text>

              <Input
                label="Nome da partilha"
                placeholder="Ex: Casa João, Escritório, Viagem"
                value={formData.name}
                onChangeText={(value) => setFormData(prev => ({ ...prev, name: value }))}
                onBlur={() => validateField('name', formData.name)}
                error={errors.name}
                leftIcon={<Ionicons name="text-outline" size={22} color={colors.textMuted} />}
                autoCapitalize="words"
                testID="share-name"
              />

              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Input
                    label="Código de acesso"
                    placeholder="ABC123"
                    value={formData.accessCode}
                    onChangeText={(value) => setFormData(prev => ({ ...prev, accessCode: value.toUpperCase() }))}
                    onBlur={() => validateField('accessCode', formData.accessCode)}
                    error={errors.accessCode}
                    leftIcon={<Ionicons name="key-outline" size={22} color={colors.textMuted} />}
                    textTransform="uppercase"
                    maxLength={6}
                    testID="share-access-code"
                  />
                </View>
                <TouchableOpacity
                  onPress={generateAccessCode}
                  style={styles.generateButton}
                  accessibilityLabel="Gerar código aleatório"
                >
                  <Ionicons name="refresh-outline" size={22} color={colors.primary} />
                </TouchableOpacity>
              </View>

              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Input
                    label="Senha"
                    placeholder="••••••••"
                    value={formData.password}
                    onChangeText={(value) => setFormData(prev => ({ ...prev, password: value }))}
                    onBlur={() => validateField('password', formData.password)}
                    error={errors.password}
                    leftIcon={<Ionicons name="lock-closed-outline" size={22} color={colors.textMuted} />}
                    secureTextEntry={true}
                    testID="share-password"
                  />
                </View>
                <TouchableOpacity
                  onPress={generatePassword}
                  style={styles.generateButton}
                  accessibilityLabel="Gerar senha aleatória"
                >
                  <Ionicons name="refresh-outline" size={22} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </Card>

            {/* Limits Section */}
            <Card variant="outlined" style={styles.formCard}>
              <Text style={styles.sectionTitle}>Limites e duração</Text>

              <View style={styles.optionGroup}>
                <Text style={styles.optionLabel}>Limite de dados</Text>
                <View style={styles.optionButtons}>
                  {DATA_LIMIT_OPTIONS.map(option => (
                    <TouchableOpacity
                      key={option.value}
                      onPress={() => setFormData(prev => ({ ...prev, dataLimit: option.value }))}
                      style={[
                        styles.optionButton,
                        formData.dataLimit === option.value && styles.optionButtonSelected,
                      ]}
                    >
                      <Text style={[
                        styles.optionButtonText,
                        formData.dataLimit === option.value && styles.optionButtonTextSelected,
                      ]}>
                        {formatBytes(option.value)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.optionGroup}>
                <Text style={styles.optionLabel}>Duração da partilha</Text>
                <View style={styles.optionButtons}>
                  {DURATION_OPTIONS.map(option => (
                    <TouchableOpacity
                      key={option.value}
                      onPress={() => setFormData(prev => ({ ...prev, duration: option.value }))}
                      style={[
                        styles.optionButton,
                        formData.duration === option.value && styles.optionButtonSelected,
                      ]}
                    >
                      <Text style={[
                        styles.optionButtonText,
                        formData.duration === option.value && styles.optionButtonTextSelected,
                      ]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.optionGroup}>
                <Text style={styles.optionLabel}>Máximo de receptores</Text>
                <View style={styles.optionButtons}>
                  {MAX_RECEIVERS_OPTIONS.map(option => (
                    <TouchableOpacity
                      key={option.value}
                      onPress={() => setFormData(prev => ({ ...prev, maxReceivers: option.value }))}
                      style={[
                        styles.optionButton,
                        formData.maxReceivers === option.value && styles.optionButtonSelected,
                      ]}
                    >
                      <Text style={[
                        styles.optionButtonText,
                        formData.maxReceivers === option.value && styles.optionButtonTextSelected,
                      ]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </Card>

            {/* Pricing Section */}
            <Card variant="outlined" style={styles.formCard}>
              <Text style={styles.sectionTitle}>Tipo de oferta</Text>

              <View style={styles.pricingOptions}>
                {PRICING_TIERS.map(tier => (
                  <TouchableOpacity
                    key={tier.id}
                    onPress={() => setFormData(prev => ({
                      ...prev,
                      isFree: tier.id === 'free',
                      pricePerGB: tier.price,
                    }))}
                    style={[
                      styles.pricingCard,
                      formData.isFree === (tier.id === 'free') && styles.pricingCardSelected,
                    ]}
                  >
                    <View style={styles.pricingCardHeader}>
                      <View
                        style={[
                          styles.pricingRadio,
                          formData.isFree === (tier.id === 'free') && styles.pricingRadioSelected,
                        ]}
                      >
                        {formData.isFree === (tier.id === 'free') && (
                          <View style={styles.pricingRadioDot} />
                        )}
                      </View>
                      <View>
                        <Text style={styles.pricingCardTitle}>{tier.label}</Text>
                        <Text style={styles.pricingCardDescription}>{tier.description}</Text>
                      </View>
                    </View>
                    {!formData.isFree && tier.id === 'paid' && (
                      <Input
                        label="Preço por GB (AOA)"
                        placeholder="50"
                        value={String(formData.pricePerGB)}
                        onChangeText={(value) => {
                          const num = parseInt(value) || 0;
                          setFormData(prev => ({ ...prev, pricePerGB: num }));
                        }}
                        keyboardType="numeric"
                        style={{ marginTop: spacing[3], width: '100%' }}
                        testID="share-price"
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </Card>

            {/* Summary */}
            <Card variant="filled" style={styles.summaryCard}>
              <Text style={styles.sectionTitle}>Resumo da oferta</Text>
              <View style={styles.summaryRows}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Nome</Text>
                  <Text style={styles.summaryValue}>{formData.name || '—'}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Código</Text>
                  <Text style={styles.summaryValue}>{formData.accessCode || '—'}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Limite de dados</Text>
                  <Text style={styles.summaryValue}>{formatBytes(formData.dataLimit)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Duração</Text>
                  <Text style={styles.summaryValue}>{formatDuration(formData.duration)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Max. receptores</Text>
                  <Text style={styles.summaryValue}>{formData.maxReceivers}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Tipo</Text>
                  <Text style={styles.summaryValue}>
                    {formData.isFree ? 'Gratuita' : `Paga (${formData.pricePerGB} AOA/GB)`}
                  </Text>
                </View>
              </View>
            </Card>

            {/* Create button */}
            <Button
              title="Criar partilha"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
              leftIcon={<Ionicons name="add-circle-outline" size={22} color={colors.textInverse} />}
              onPress={handleSubmit}
              testID="share-create-button"
              style={{ marginTop: spacing[4], marginBottom: spacing[6] }}
            />
          </KeyboardAvoidingView>
        </ScrollView>
      </Animated.View>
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
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 8,
  },
  infoCard: {
    marginBottom: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1677FF40',
  },
  infoCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1677FF',
    marginBottom: 4,
  },
  infoCardText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
    lineHeight: 20,
  },
  formCard: {
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 20,
    letterSpacing: -0.2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  generateButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#263244',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionGroup: {
    marginBottom: 20,
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#CBD5E1',
    marginBottom: 10,
  },
  optionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#111827',
    borderWidth: 1.5,
    borderColor: '#263244',
    minWidth: 80,
    alignItems: 'center',
  },
  optionButtonSelected: {
    backgroundColor: '#1677FF20',
    borderColor: '#1677FF',
  },
  optionButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
  },
  optionButtonTextSelected: {
    color: '#1677FF',
    fontWeight: '600',
  },
  pricingOptions: {
    gap: 12,
  },
  pricingCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#111827',
    borderWidth: 1.5,
    borderColor: '#263244',
  },
  pricingCardSelected: {
    borderColor: '#1677FF',
    backgroundColor: '#1677FF15',
  },
  pricingCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pricingRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#263244',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pricingRadioSelected: {
    borderColor: '#1677FF',
  },
  pricingRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1677FF',
  },
  pricingCardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  pricingCardDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
  },
  summaryCard: {
    padding: 20,
    marginBottom: 20,
    backgroundColor: '#1A2234',
  },
  summaryRows: {
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#263244',
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
});