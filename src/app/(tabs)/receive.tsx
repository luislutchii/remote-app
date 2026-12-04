/**
 * REMOTE Receive Screen
 * Connect to shared internet using access code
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
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../../hooks/useTheme';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Header from '../../components/Header';
import StatusIndicator from '../../components/StatusIndicator';
import ConsumptionIndicator from '../../components/ConsumptionIndicator';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo shared offers
const DEMO_OFFERS = [
  {
    id: '1',
    name: 'Casa João',
    accessCode: 'JOAO23',
    password: 'senha123',
    dataLimit: 5 * 1024 * 1024 * 1024,
    dataUsed: 2.1 * 1024 * 1024 * 1024,
    duration: 480,
    timeRemaining: 120 * 60, // 2 hours in seconds
    maxReceivers: 5,
    currentReceivers: 2,
    isFree: true,
    pricePerGB: 0,
    ownerName: 'João Silva',
    signalStrength: 85,
    speed: 45.2,
    quality: 'excellent' as const,
  },
  {
    id: '2',
    name: 'Escritório Central',
    accessCode: 'ESCR45',
    password: 'office2024',
    dataLimit: 10 * 1024 * 1024 * 1024,
    dataUsed: 3.4 * 1024 * 1024 * 1024,
    duration: 1440,
    timeRemaining: 360 * 60, // 6 hours
    maxReceivers: 10,
    currentReceivers: 4,
    isFree: false,
    pricePerGB: 50,
    ownerName: 'Empresa LES',
    signalStrength: 92,
    speed: 78.5,
    quality: 'excellent' as const,
  },
];

export default function ReceiveScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();

  const [step, setStep] = useState<'code' | 'confirm' | 'connecting' | 'connected'>('code');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [codeError, setCodeError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [foundOffer, setFoundOffer] = useState<typeof DEMO_OFFERS[0] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionProgress, setConnectionProgress] = useState(0);
  const [connectedTime, setConnectedTime] = useState(0);
  const [dataUsed, setDataUsed] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0));
    const slideAnim = useRef(new Animated.Value(30));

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
      opacity: fadeAnim.current,
      transform: [{ translateY: slideAnim.current }],
    };

  // Connection timer
    const startConnectionTimer = () => {
      setConnectedTime(Date.now());
    };

    useEffect(() => {
      if (step !== 'connected') return;
      const interval = setInterval(() => {
        setConnectedTime(prev => prev + 1000);
        // Simulate data usage
        setDataUsed(prev => prev + Math.random() * 1024 * 100); // ~100KB/s
      }, 1000);
      return () => clearInterval(interval);
    }, [step]);

    // Simulate connection progress
    useEffect(() => {
      if (step === 'connecting') {
        const interval = setInterval(() => {
          setConnectionProgress(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              setStep('connected');
              setConnectedTime(Date.now());
              startConnectionTimer();
              return 100;
            }
            return prev + 10;
          });
        }, 300);
        return () => clearInterval(interval);
      }
    }, [step, startConnectionTimer]);

  const formatTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
    return `${minutes}m ${seconds}s`;
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const validateCode = (value: string): boolean => {
    if (!value.trim()) {
      setCodeError('Código de acesso é obrigatório');
      return false;
    }
    if (value.trim().length !== 6) {
      setCodeError('Código deve ter 6 caracteres');
      return false;
    }
    setCodeError('');
    return true;
  };

  const validatePassword = (value: string): boolean => {
    if (!value.trim()) {
      setPasswordError('Senha é obrigatória');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleValidateCode = () => {
    if (!validateCode(code)) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const offer = DEMO_OFFERS.find(o => o.accessCode === code.toUpperCase());
      setIsLoading(false);

      if (offer) {
        setFoundOffer(offer);
        setStep('confirm');
      } else {
        setCodeError('Código não encontrado. Verifique e tente novamente.');
      }
    }, 1000);
  };

  const handleConnect = () => {
    if (!validatePassword(password)) return;
    if (!foundOffer) return;

    if (foundOffer.password !== password) {
      setPasswordError('Senha incorreta');
      return;
    }

    setStep('connecting');
    setConnectionProgress(0);
  };

  const handleDisconnect = () => {
    Alert.alert(
      'Desconectar',
      'Tem certeza que deseja encerrar a conexão?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Desconectar', style: 'destructive', onPress: () => {
          setStep('code');
          setCode('');
          setPassword('');
          setFoundOffer(null);
          setConnectionProgress(0);
          setConnectedTime(0);
          setDataUsed(0);
        }},
      ]
    );
  };

  const handleNewConnection = () => {
    setStep('code');
    setCode('');
    setPassword('');
    setFoundOffer(null);
    setConnectionProgress(0);
    setConnectedTime(0);
    setDataUsed(0);
  };

  if (step === 'code') {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={animatedStyle}>
          <Header
            title="Receber Internet"
            subtitle="Conecte-se a uma partilha"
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
                  <Ionicons name="wifi-outline" size={24} color={colors.primary} />
                  <View style={{ flex: 1, marginLeft: spacing[3] }}>
                    <Text style={styles.infoCardTitle}>Como funciona</Text>
                    <Text style={styles.infoCardText}>
                      Insira o código de acesso e senha fornecidos por quem está compartilhando a internet.
                    </Text>
                  </View>
                </View>
              </Card>

              {/* Code input */}
              <Card variant="outlined" style={styles.formCard}>
                <Text style={styles.sectionTitle}>Código de acesso</Text>

                <Input
                  label="Código de acesso"
                  placeholder="ABC123"
                  value={code}
                  onChangeText={(value) => setCode(value.toUpperCase())}
                  onBlur={() => validateCode(code)}
                  error={codeError}
                  leftIcon={<Ionicons name="key-outline" size={22} color={colors.textMuted} />}
                  textTransform="uppercase"
                  maxLength={6}
                  autoCapitalize="characters"
                  testID="receive-code"
                />

                <Button
                  title={isLoading ? 'Validando...' : 'Validar código'}
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isLoading}
                  leftIcon={<Ionicons name="search-outline" size={22} color={colors.textInverse} />}
                  onPress={handleValidateCode}
                  testID="receive-validate"
                  style={{ marginTop: spacing[4] }}
                />
              </Card>

              {/* Demo codes hint */}
              <Card variant="filled" style={styles.demoCodesCard}>
                <Text style={styles.demoCodesTitle}>Códigos de demonstração</Text>
                <View style={styles.demoCodesList}>
                  {DEMO_OFFERS.map(offer => (
                    <TouchableOpacity
                      key={offer.id}
                      onPress={() => {
                        setCode(offer.accessCode);
                        setPassword(offer.password);
                      }}
                      style={styles.demoCodeItem}
                    >
                      <View style={styles.demoCodeInfo}>
                        <Text style={styles.demoCodeName}>{offer.name}</Text>
                        <Text style={styles.demoCodeCode}>{offer.accessCode}</Text>
                      </View>
                      <View style={styles.demoCodeMeta}>
                        <Text style={styles.demoCodeSignal}>
                          <Ionicons name="signal-outline" size={14} color={colors.success} />
                          {offer.signalStrength}% · {offer.speed} Mbps
                        </Text>
                        <Text style={styles.demoCodeType}>
                          {offer.isFree ? 'Grátis' : `${offer.pricePerGB} AOA/GB`}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </Card>
            </KeyboardAvoidingView>
          </ScrollView>
        </Animated.View>
      </SafeAreaView>
    );
  }

  if (step === 'confirm') {
    const offer = foundOffer!;
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={animatedStyle}>
          <Header
            title="Confirmar conexão"
            subtitle="Detalhes da oferta encontrada"
            leftAction={{
              icon: 'chevron-back',
              onPress: () => setStep('code'),
              accessibilityLabel: 'Voltar',
            }}
          />

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Card variant="outlined" style={styles.offerCard}>
              <View style={styles.offerHeader}>
                <View style={styles.offerIcon}>
                  <Ionicons name="wifi-outline" size={28} color={colors.primary} />
                </View>
                <View style={styles.offerInfo}>
                  <Text style={styles.offerName}>{offer.name}</Text>
                  <Text style={styles.offerOwner}>Por {offer.ownerName}</Text>
                </View>
                <View style={styles.offerQuality}>
                  <StatusIndicator type="connected" label="" size="sm" showPulse={false} />
                </View>
              </View>

              <View style={styles.offerDetails}>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Limite de dados</Text>
                    <Text style={styles.detailValue}>{formatBytes(offer.dataLimit)}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Duração</Text>
                    <Text style={styles.detailValue}>{Math.floor(offer.duration / 60)}h</Text>
                  </View>
                </View>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Dispositivos</Text>
                    <Text style={styles.detailValue}>{offer.currentReceivers}/{offer.maxReceivers}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Custo</Text>
                    <Text style={styles.detailValue}>
                      {offer.isFree ? 'Grátis' : `${offer.pricePerGB} AOA/GB`}
                    </Text>
                  </View>
                </View>
              </View>

              <ConsumptionIndicator
                used={offer.dataUsed}
                total={offer.dataLimit}
                variant="bar"
                size="md"
                label="Dados já utilizados"
                showValues={true}
                style={{ marginTop: spacing[4] }}
              />
            </Card>

            <Card variant="filled" style={styles.passwordCard}>
              <Text style={styles.sectionTitle}>Senha de acesso</Text>
              <Input
                label="Senha"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                onBlur={() => validatePassword(password)}
                error={passwordError}
                leftIcon={<Ionicons name="lock-closed-outline" size={22} color={colors.textMuted} />}
                secureTextEntry={true}
                testID="receive-password"
              />
            </Card>

            <View style={styles.actionButtons}>
              <Button
                title="Cancelar"
                variant="outline"
                size="lg"
                fullWidth
                onPress={() => setStep('code')}
                testID="receive-cancel"
              />
              <Button
                title="Conectar"
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={<Ionicons name="link-outline" size={22} color={colors.textInverse} />}
                onPress={handleConnect}
                testID="receive-connect"
              />
            </View>
          </ScrollView>
        </Animated.View>
      </SafeAreaView>
    );
  }

  if (step === 'connecting') {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={animatedStyle}>
          <Header
            title="Conectando..."
            leftAction={{
              icon: 'close-outline',
              onPress: () => setStep('code'),
              accessibilityLabel: 'Cancelar',
            }}
          />

          <ScrollView
            contentContainerStyle={styles.scrollContentCentered}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.connectingContainer}>
              <View style={styles.connectingAnimation}>
                <View style={[
                  styles.pulseRing,
                  { borderColor: colors.primary },
                ]} />
                <View style={[
                  styles.pulseRing,
                  { borderColor: colors.primary },
                ]} />
                <View style={styles.connectingIcon}>
                  <Ionicons name="wifi-outline" size={48} color={colors.primary} />
                </View>
              </View>

              <Text style={styles.connectingTitle}>Estabelecendo conexão</Text>
              <Text style={styles.connectingSubtitle}>
                Conectando a <Text style={{ fontWeight: '600', color: colors.text }}>{foundOffer?.name}</Text>
              </Text>

              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <Animated.View
                    style={[
                      styles.progressFill,
                      { width: `${connectionProgress}%` },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>{connectionProgress}%</Text>
              </View>

              <View style={styles.connectingSteps}>
                {[
                  { label: 'Validando credenciais', done: connectionProgress >= 25 },
                  { label: 'Autenticando com servidor', done: connectionProgress >= 50 },
                  { label: 'Estabelecendo túnel VPN', done: connectionProgress >= 75 },
                  { label: 'Conexão segura', done: connectionProgress >= 100 },
                ].map((stepItem, index) => (
                  <View key={index} style={styles.connectingStep}>
                    <View style={[
                      styles.stepIndicator,
                      stepItem.done && styles.stepIndicatorDone,
                    ]}>
                      {stepItem.done && <Ionicons name="checkmark" size={14} color={colors.textInverse} />}
                    </View>
                    <Text style={[
                      styles.stepLabel,
                      stepItem.done && styles.stepLabelDone,
                    ]}>
                      {stepItem.label}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // Connected state
  const offer = foundOffer!;
  const elapsed = Date.now() - connectedTime;

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Header
          title="Conectado"
          subtitle={offer.name}
          rightActions={[
            { icon: 'information-circle-outline', onPress: () => {}, accessibilityLabel: 'Detalhes' },
          ]}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Connection status card */}
          <Card variant="elevated" style={styles.connectedCard}>
            <View style={styles.connectedHeader}>
              <StatusIndicator type="connected" label="Conectado" size="lg" showPulse={true} />
              <View style={styles.connectedMeta}>
                <Text style={styles.connectedDuration}>Conectado há {formatTime(elapsed)}</Text>
                <Text style={styles.connectedQuality}>
                  Qualidade: <Text style={{ color: colors.success, fontWeight: '600' }}>{offer.quality}</Text>
                </Text>
              </View>
            </View>

            <View style={styles.connectedStats}>
              <View style={styles.connectedStat}>
                <Text style={styles.connectedStatValue}>{offer.speed} Mbps</Text>
                <Text style={styles.connectedStatLabel}>Velocidade</Text>
              </View>
              <View style={styles.connectedStatDivider} />
              <View style={styles.connectedStat}>
                <Text style={styles.connectedStatValue}>{offer.signalStrength}%</Text>
                <Text style={styles.connectedStatLabel}>Sinal</Text>
              </View>
              <View style={styles.connectedStatDivider} />
              <View style={styles.connectedStat}>
                <Text style={styles.connectedStatValue}>{formatBytes(dataUsed)}</Text>
                <Text style={styles.connectedStatLabel}>Consumido</Text>
              </View>
            </View>

            <ConsumptionIndicator
              used={dataUsed}
              total={offer.dataLimit}
              variant="ring"
              size="md"
              label="Limite da partilha"
              showValues={true}
              style={{ marginTop: spacing[4] }}
            />
          </Card>

          {/* Network info */}
          <Card variant="outlined" style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Informações da conexão</Text>
            <View style={styles.infoRows}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Proprietário</Text>
                <Text style={styles.infoValue}>{offer.ownerName}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Código de acesso</Text>
                <Text style={styles.infoValue}>{offer.accessCode}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Tempo restante</Text>
                <Text style={styles.infoValue}>{formatTime(offer.timeRemaining * 1000)}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Custo</Text>
                <Text style={styles.infoValue}>
                  {offer.isFree ? 'Gratuita' : `${offer.pricePerGB} AOA/GB`}
                </Text>
              </View>
            </View>
          </Card>

          {/* Disconnect button */}
          <Button
            title="Desconectar"
            variant="danger"
            size="lg"
            fullWidth
            leftIcon={<Ionicons name="link-outline" size={22} color={colors.textInverse} />}
            onPress={handleDisconnect}
            testID="receive-disconnect"
            style={{ marginTop: spacing[4], marginBottom: spacing[6] }}
          />

          {/* New connection */}
          <TouchableOpacity
            onPress={handleNewConnection}
            style={styles.newConnectionButton}
          >
            <Text style={styles.newConnectionText}>Nova conexão</Text>
            <Ionicons name="add-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 8,
    flexGrow: 1,
  },
  scrollContentCentered: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 40,
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyboardView: {
    flex: 1,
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
  demoCodesCard: {
    padding: 16,
    marginBottom: 20,
    backgroundColor: '#1A2234',
  },
  demoCodesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  demoCodesList: {
    gap: 8,
  },
  demoCodeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#111827',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#263244',
  },
  demoCodeInfo: {
    flex: 1,
  },
  demoCodeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  demoCodeCode: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1677FF',
    fontFamily: 'monospace',
  },
  demoCodeMeta: {
    alignItems: 'flex-end',
    gap: 4,
  },
  demoCodeSignal: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  demoCodeType: {
    fontSize: 12,
    fontWeight: '500',
    color: '#10B981',
  },
  offerCard: {
    padding: 20,
    marginBottom: 16,
  },
  offerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  offerIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#1677FF20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerInfo: {
    flex: 1,
  },
  offerName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  offerOwner: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
  },
  offerQuality: {
    flexShrink: 0,
  },
  offerDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 12,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  passwordCard: {
    padding: 20,
    marginBottom: 20,
    backgroundColor: '#1A2234',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  connectingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  connectingAnimation: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  pulseRing: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: '#1677FF',
  },
  connectingIcon: {
    zIndex: 1,
  },
  connectingTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 8,
  },
  connectingSubtitle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 32,
  },
  progressContainer: {
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
  },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#263244',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1677FF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1677FF',
  },
  connectingSteps: {
    width: '100%',
    maxWidth: 280,
    gap: 12,
  },
  connectingStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#263244',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  stepIndicatorDone: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
  },
  stepLabelDone: {
    color: '#F8FAFC',
    fontWeight: '500',
  },
  connectedCard: {
    padding: 20,
    marginBottom: 16,
  },
  connectedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  connectedMeta: {
    alignItems: 'flex-end',
  },
  connectedDuration: {
    fontSize: 14,
    fontWeight: '500',
    color: '#94A3B8',
    marginBottom: 2,
  },
  connectedQuality: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
  },
  connectedStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    marginVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#263244',
  },
  connectedStat: {
    alignItems: 'center',
  },
  connectedStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  connectedStatLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  connectedStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#263244',
  },
  infoCard: {
    padding: 20,
    marginBottom: 20,
  },
  infoRows: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#263244',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  newConnectionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  newConnectionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1677FF',
  },
});