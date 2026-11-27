/**
 * REMOTE Connection Detail Screen
 * Detailed view of a specific connection/activity
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Animated,
  Easing,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../../hooks/useTheme';
import Card from '../../components/Card';
import Header from '../../components/Header';
import StatusIndicator from '../../components/StatusIndicator';
import ConsumptionIndicator from '../../components/ConsumptionIndicator';
import Button from '../../components/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo connection data (in real app, fetch by ID)
const DEMO_CONNECTIONS: Record<string, any> = {
  '1': {
    id: '1',
    type: 'connection_started',
    title: 'Conexão iniciada',
    description: 'Maria Silva conectou-se à sua partilha "Casa João"',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    icon: 'wifi-outline',
    color: '#10B981',
    status: 'connected',
    offerName: 'Casa João',
    receiverName: 'Maria Silva',
    ownerName: 'João Silva',
    dataLimit: 5 * 1024 * 1024 * 1024,
    dataUsed: 2.1 * 1024 * 1024 * 1024,
    duration: 480,
    timeRemaining: 120 * 60,
    maxReceivers: 5,
    currentReceivers: 2,
    isFree: true,
    pricePerGB: 0,
    signalStrength: 85,
    speed: 45.2,
    quality: 'excellent',
    startedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  '2': {
    id: '2',
    type: 'share_created',
    title: 'Nova partilha criada',
    description: 'Partilha "Escritório" criada com limite de 10 GB',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    icon: 'add-circle-outline',
    color: '#1677FF',
    status: 'active',
    offerName: 'Escritório',
    dataLimit: 10 * 1024 * 1024 * 1024,
    duration: 480,
    maxReceivers: 10,
    currentReceivers: 4,
    isFree: false,
    pricePerGB: 50,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
};

export default function ConnectionDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();

  const connectionId = params.id || '1';
  const connection = DEMO_CONNECTIONS[connectionId] || DEMO_CONNECTIONS['1'];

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

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatDuration = (minutes: number): string => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'connected':
        return { type: 'connected' as const, label: 'Conectado', color: colors.success };
      case 'active':
        return { type: 'waiting' as const, label: 'Ativa', color: colors.primary };
      case 'pending':
        return { type: 'waiting' as const, label: 'Pendente', color: colors.warning };
      case 'expired':
        return { type: 'disconnected' as const, label: 'Expirada', color: colors.textMuted };
      case 'completed':
        return { type: 'disconnected' as const, label: 'Finalizada', color: colors.textMuted };
      default:
        return { type: 'waiting' as const, label: status, color: colors.primary };
    }
  };

  const statusConfig = getStatusConfig(connection.status);

  const isConnection = connection.type === 'connection_started' || connection.type === 'connection_ended';
  const isShare = connection.type === 'share_created';

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Header
          title="Detalhes"
          subtitle={connection.offerName}
          leftAction={{
            icon: 'chevron-back',
            onPress: () => router.back(),
            accessibilityLabel: 'Voltar',
          }}
          rightActions={[
            { icon: 'share-outline', onPress: () => {}, accessibilityLabel: 'Compartilhar' },
            { icon: 'more-vertical-outline', onPress: () => {}, accessibilityLabel: 'Mais opções' },
          ]}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Status Header Card */}
          <Card variant="elevated" style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={styles.statusIconContainer}>
                <View
                  style={[
                    styles.statusIcon,
                    { backgroundColor: `${statusConfig.color}20` },
                  ]}
                >
                  <Ionicons name={connection.icon} size={28} color={statusConfig.color} />
                </View>
              </View>

              <View style={styles.statusInfo} style={{ flex: 1 }}>
                <Text style={styles.statusTitle}>{connection.title}</Text>
                <Text style={styles.statusDescription}>{connection.description}</Text>
              </View>

              <StatusIndicator
                type={statusConfig.type}
                label={statusConfig.label}
                size="md"
                showPulse={statusConfig.type === 'connected' || statusConfig.type === 'waiting'}
              />
            </View>

            <View style={styles.statusMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Data e hora</Text>
                <Text style={styles.metaValue}>{formatDate(connection.timestamp)}</Text>
              </View>
              {connection.startedAt && (
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Iniciada em</Text>
                  <Text style={styles.metaValue}>{formatDate(connection.startedAt)}</Text>
                </View>
              )}
            </View>
          </Card>

          {/* Connection Details */}
          {isConnection && (
            <Card variant="outlined" style={styles.detailCard}>
              <Text style={styles.sectionTitle}>Informações da conexão</Text>

              <View style={styles.detailGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Proprietário</Text>
                  <Text style={styles.detailValue}>{connection.ownerName}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Receptor</Text>
                  <Text style={styles.detailValue}>{connection.receiverName}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Código de acesso</Text>
                  <Text style={styles.detailValue} style={{ fontFamily: 'monospace' }}>{connection.accessCode || '—'}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Limite de dados</Text>
                  <Text style={styles.detailValue}>{formatBytes(connection.dataLimit)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Dados utilizados</Text>
                  <Text style={styles.detailValue}>{formatBytes(connection.dataUsed)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Duração</Text>
                  <Text style={styles.detailValue}>{formatDuration(connection.duration)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Tempo restante</Text>
                  <Text style={styles.detailValue}>{connection.timeRemaining ? formatDuration(connection.timeRemaining / 60) : '—'}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Max. receptores</Text>
                  <Text style={styles.detailValue}>{connection.currentReceivers}/{connection.maxReceivers}</Text>
                </View>
              </View>

              {connection.dataLimit && connection.dataUsed !== undefined && (
                <ConsumptionIndicator
                  used={connection.dataUsed}
                  total={connection.dataLimit}
                  variant="bar"
                  size="md"
                  label="Consumo de dados"
                  showValues={true}
                  style={{ marginTop: spacing[4] }}
                />
              )}

              {/* Network Quality */}
              {connection.signalStrength && (
                <View style={styles.qualitySection}>
                  <Text style={styles.sectionTitle}>Qualidade da rede</Text>
                  <View style={styles.qualityGrid}>
                    <View style={styles.qualityItem}>
                      <View style={styles.qualityIcon}>
                        <Ionicons name="signal-outline" size={20} color={colors.primary} />
                      </View>
                      <View>
                        <Text style={styles.qualityValue}>{connection.signalStrength}%</Text>
                        <Text style={styles.qualityLabel}>Força do sinal</Text>
                      </View>
                    </View>
                    <View style={styles.qualityItem}>
                      <View style={styles.qualityIcon}>
                        <Ionicons name="speedometer-outline" size={20} color={colors.secondary} />
                      </View>
                      <View>
                        <Text style={styles.qualityValue}>{connection.speed} Mbps</Text>
                        <Text style={styles.qualityLabel}>Velocidade</Text>
                      </View>
                    </View>
                    <View style={styles.qualityItem}>
                      <View style={styles.qualityIcon}>
                        <Ionicons name={connection.quality === 'excellent' ? 'star' : 'star-half'} size={20} color={colors.warning} />
                      </View>
                      <View>
                        <Text style={styles.qualityValue}>
                          {connection.quality.charAt(0).toUpperCase() + connection.quality.slice(1)}
                        </Text>
                        <Text style={styles.qualityLabel}>Qualidade</Text>
                      </View>
                    </View>
                  </View>
                </View>
              )}
            </Card>
          )}

          {/* Share Details */}
          {isShare && (
            <Card variant="outlined" style={styles.detailCard}>
              <Text style={styles.sectionTitle}>Detalhes da partilha</Text>

              <View style={styles.detailGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Nome da partilha</Text>
                  <Text style={styles.detailValue}>{connection.offerName}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Limite de dados</Text>
                  <Text style={styles.detailValue}>{formatBytes(connection.dataLimit)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Duração</Text>
                  <Text style={styles.detailValue}>{formatDuration(connection.duration)}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Max. receptores</Text>
                  <Text style={styles.detailValue}>{connection.maxReceivers}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Tipo</Text>
                  <Text style={styles.detailValue}>
                    {connection.isFree ? 'Gratuita' : `${formatCurrency(connection.pricePerGB)}/GB`}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Receptores atuais</Text>
                  <Text style={styles.detailValue}>{connection.currentReceivers}</Text>
                </View>
              </View>

              {connection.isFree === false && (
                <View style={styles.earningsPreview}>
                  <Text style={styles.earningsLabel}>Estimativa de ganhos (se lotada)</Text>
                  <Text style={styles.earningsValue}>
                    {formatCurrency(connection.pricePerGB * (connection.dataLimit / (1024 * 1024 * 1024)) * connection.maxReceivers)}
                  </Text>
                </View>
              )}
            </Card>
          )}

          {/* Actions */}
          {isConnection && connection.status === 'connected' && (
            <Card variant="filled" style={styles.actionCard}>
              <Text style={styles.sectionTitle}>Ações</Text>
              <View style={styles.actionButtons}>
                <Button
                  title="Ver consumo em tempo real"
                  variant="outline"
                  size="md"
                  fullWidth
                  leftIcon={<Ionicons name="analytics-outline" size={20} color={colors.primary} />}
                  onPress={() => {}}
                  testID="detail-realtime"
                />
                <Button
                  title="Encerrar conexão"
                  variant="danger"
                  size="md"
                  fullWidth
                  leftIcon={<Ionicons name="link-outline" size={20} color={colors.textInverse} />}
                  onPress={() => Alert.alert('Encerrar', 'Tem certeza?', [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Encerrar', style: 'destructive' },
                  ])}
                  testID="detail-disconnect"
                />
              </View>
            </Card>
          )}

          {isShare && (
            <Card variant="filled" style={styles.actionCard}>
              <Text style={styles.sectionTitle}>Ações</Text>
              <View style={styles.actionButtons}>
                <Button
                  title="Editar partilha"
                  variant="outline"
                  size="md"
                  fullWidth
                  leftIcon={<Ionicons name="create-outline" size={20} color={colors.primary} />}
                  onPress={() => router.push('/(tabs)/share')}
                  testID="detail-edit-share"
                />
                <Button
                  title={connection.status === 'active' ? 'Pausar partilha' : 'Ativar partilha'}
                  variant={connection.status === 'active' ? 'secondary' : 'primary'}
                  size="md"
                  fullWidth
                  leftIcon={<Ionicons name={connection.status === 'active' ? 'pause-circle-outline' : 'play-circle-outline'} size={20} color={colors.textInverse} />}
                  onPress={() => {}}
                  testID="detail-toggle-share"
                />
              </View>
            </Card>
          )}

          {/* Demo notice */}
          <View style={styles.demoNotice}>
            <Ionicons name="information-circle-outline" size={18} color={colors.warning} />
            <Text style={styles.demoNoticeText}>
              Modo demonstração — Dados simulados. VPN não implementada nesta fase.
            </Text>
          </View>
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
  },
  statusCard: {
    padding: 20,
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  statusIconContainer: {
    flexShrink: 0,
  },
  statusIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
    minWidth: 0,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  statusDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
  },
  statusMeta: {
    flexDirection: 'row',
    gap: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#263244',
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  detailCard: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 20,
    letterSpacing: -0.2,
  },
  detailGrid: {
    gap: 16,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  qualitySection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#263244',
  },
  qualityGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  qualityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qualityIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1A2234',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qualityValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  qualityLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  earningsPreview: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#10B98115',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#10B98130',
  },
  earningsLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
    marginBottom: 4,
  },
  earningsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10B981',
  },
  actionCard: {
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#1A2234',
  },
  actionButtons: {
    gap: 12,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    backgroundColor: '#F59E0B15',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F59E0B40',
  },
  demoNoticeText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#F59E0B',
    flex: 1,
  },
});