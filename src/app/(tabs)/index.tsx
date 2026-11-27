/**
 * REMOTE Dashboard Screen
 * Main home screen with connectivity status, stats, and actions
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Easing,
  Dimensions,
} , Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings, useBorderRadius, useShadows } from '../../hooks/useTheme';
import Button from '../../components/Button';
import Card from '../../components/Card';
import StatusIndicator from '../../components/StatusIndicator';
import ConsumptionIndicator from '../../components/ConsumptionIndicator';
import Header from '../../components/Header';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo data
const DEMO_STATS = {
  sharedToday: 2.4 * 1024 * 1024 * 1024, // 2.4 GB
  receivedToday: 1.1 * 1024 * 1024 * 1024, // 1.1 GB
  connectedDevices: 3,
  totalEarnings: 45.80,
  currentSpeed: 45.2, // Mbps
  latency: 28, // ms
  signalStrength: 85,
};

const DEMO_ACTIVITY = [
  {
    id: '1',
    type: 'connection_started' as const,
    title: 'Conexão iniciada',
    description: 'Maria Silva conectou-se à sua partilha "Casa João"',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    icon: 'wifi-outline',
    color: '#10B981',
  },
  {
    id: '2',
    type: 'share_created' as const,
    title: 'Nova partilha criada',
    description: 'Partilha "Escritório" criada com limite de 5 GB',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    icon: 'add-circle-outline',
    color: '#1677FF',
  },
  {
    id: '3',
    type: 'payment_received' as const,
    title: 'Pagamento recebido',
    description: 'R$ 12,50 por 2.1 GB compartilhados',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    icon: 'cash-outline',
    color: '#10B981',
  },
  {
    id: '4',
    type: 'connection_ended' as const,
    title: 'Conexão finalizada',
    description: 'Pedro Santos desconectou-se após 45 min',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    icon: 'wifi-off-outline',
    color: '#94A3B8',
  },
];

export default function DashboardScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();
  const borderRadius = useBorderRadius();
  const shadows = useShadows();

  const [refreshing, setRefreshing] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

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

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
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

  const formatTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Agora mesmo';
    if (diffMins < 60) return `${diffMins}min`;
    if (diffHours < 24) return `${diffHours}h`;
    return `${diffDays}d`;
  };

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const handleSharePress = () => {
    router.push('/(tabs)/share');
  };

  const handleReceivePress = () => {
    router.push('/(tabs)/receive');
  };

  const handleViewAllActivity = () => {
    router.push('/(tabs)/history');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={colors.primary}
            progressBackgroundColor={colors.surface}
          />
        }
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={animatedStyle}>
          {/* Header with greeting */}
          <View style={styles.headerSection}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>{getGreeting()}, João</Text>
              <Text style={styles.greetingSubtitle}>
                Sua conexão está {'ativo' ? 'ativa' : 'inativa'}
              </Text>
            </View>
            <View style={styles.earningsContainer}>
              <Text style={styles.earningsLabel}>Ganhos totais</Text>
              <Text style={styles.earningsValue}>{formatCurrency(DEMO_STATS.totalEarnings)}</Text>
            </View>
          </View>

          {/* Main Status Card */}
          <View style={styles.section}>
            <Card variant="elevated" style={styles.mainStatusCard}>
              <View style={styles.statusHeader}>
                <View style={styles.statusIndicatorContainer}>
                  <StatusIndicator
                    type={isSharing ? 'connected' : 'waiting'}
                    label={isSharing ? 'Compartilhando' : 'Aguardando'}
                    size="lg"
                    showPulse={true}
                  />
                </View>
                <View style={styles.statusInfo}>
                  <Text style={styles.statusTitle}>
                    {isSharing ? 'Internet ativa' : 'Internet pausada'}
                  </Text>
                  <Text style={styles.statusSubtitle}>
                    {isSharing
                      ? `${DEMO_STATS.connectedDevices} dispositivo${DEMO_STATS.connectedDevices !== 1 ? 's' : ''} conectado${DEMO_STATS.connectedDevices !== 1 ? 's' : ''}`
                      : 'Toque em "Partilhar Internet" para começar'}
                  </Text>
                </View>
              </View>

              {/* Network stats */}
              <View style={styles.networkStats}>
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>{DEMO_STATS.currentSpeed} Mbps</Text>
                  <Text style={styles.networkStatLabel}>Velocidade</Text>
                </View>
                <View style={styles.networkStatDivider} />
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>{DEMO_STATS.latency} ms</Text>
                  <Text style={styles.networkStatLabel}>Latência</Text>
                </View>
                <View style={styles.networkStatDivider} />
                <View style={styles.networkStat}>
                  <Text style={styles.networkStatValue}>{DEMO_STATS.signalStrength}%</Text>
                  <Text style={styles.networkStatLabel}>Sinal</Text>
                </View>
              </View>

              {/* Main action buttons */}
              <View style={styles.mainActions}>
                <Button
                  title={isSharing ? 'Parar Partilha' : 'Partilhar Internet'}
                  variant={isSharing ? 'danger' : 'primary'}
                  size="lg"
                  fullWidth
                  leftIcon={
                    <Ionicons
                      name={isSharing ? 'pause-circle-outline' : 'play-circle-outline'}
                      size={22}
                      color={colors.textInverse}
                    />
                  }
                  onPress={() => setIsSharing(!isSharing)}
                  testID="main-share-button"
                />
                <Button
                  title="Receber Internet"
                  variant="outline"
                  size="lg"
                  fullWidth
                  leftIcon={
                    <Ionicons name="download-outline" size={22} color={colors.primary} />
                  }
                  onPress={handleReceivePress}
                  testID="main-receive-button"
                />
              </View>
            </Card>
          </View>

          {/* Data usage cards */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Consumo de dados</Text>
              <TouchableOpacity onPress={handleViewAllActivity} style={styles.seeAll}>
                <Text style={styles.seeAllText}>Ver tudo</Text>
                <Ionicons name="chevron-forward-outline" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.dataCards}>
              <Card variant="outlined" style={styles.dataCard}>
                <View style={styles.dataCardHeader}>
                  <Ionicons name="upload-outline" size={22} color={colors.primary} />
                  <View>
                    <Text style={styles.dataCardTitle}>Dados partilhados</Text>
                    <Text style={styles.dataCardPeriod}>Hoje</Text>
                  </View>
                </View>
                <ConsumptionIndicator
                  used={DEMO_STATS.sharedToday}
                  total={10 * 1024 * 1024 * 1024} // 10 GB limit
                  variant="ring"
                  size="md"
                  showLabel={false}
                  showValues={true}
                  label="Partilhado"
                />
              </Card>

              <Card variant="outlined" style={styles.dataCard}>
                <View style={styles.dataCardHeader}>
                  <Ionicons name="download-outline" size={22} color={colors.secondary} />
                  <View>
                    <Text style={styles.dataCardTitle}>Dados recebidos</Text>
                    <Text style={styles.dataCardPeriod}>Hoje</Text>
                  </View>
                </View>
                <ConsumptionIndicator
                  used={DEMO_STATS.receivedToday}
                  total={5 * 1024 * 1024 * 1024} // 5 GB limit
                  variant="ring"
                  size="md"
                  showLabel={false}
                  showValues={true}
                  label="Recebido"
                />
              </Card>
            </View>
          </View>

          {/* Quick stats grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resumo rápido</Text>
            <View style={styles.statsGrid}>
              <Card variant="filled" style={styles.statCard}>
                <View style={styles.statCardContent}>
                  <View style={styles.statIconContainer}>
                    <Ionicons name="people-outline" size={24} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.statValue}>{DEMO_STATS.connectedDevices}</Text>
                    <Text style={styles.statLabel}>Dispositivos</Text>
                  </View>
                </View>
              </Card>

              <Card variant="filled" style={styles.statCard}>
                <View style={styles.statCardContent}>
                  <View style={styles.statIconContainer}>
                    <Ionicons name="timer-outline" size={24} color={colors.warning} />
                  </View>
                  <View>
                    <Text style={styles.statValue}>2h 34m</Text>
                    <Text style={styles.statLabel}>Tempo ativo</Text>
                  </View>
                </View>
              </Card>

              <Card variant="filled" style={styles.statCard}>
                <View style={styles.statCardContent}>
                  <View style={styles.statIconContainer}>
                    <Ionicons name="cash-outline" size={24} color={colors.success} />
                  </View>
                  <View>
                    <Text style={styles.statValue}>{formatCurrency(DEMO_STATS.totalEarnings)}</Text>
                    <Text style={styles.statLabel}>Ganhos totais</Text>
                  </View>
                </View>
              </Card>

              <Card variant="filled" style={styles.statCard}>
                <View style={styles.statCardContent}>
                  <View style={styles.statIconContainer}>
                    <Ionicons name="share-social-outline" size={24} color={colors.secondary} />
                  </View>
                  <View>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Partilhas criadas</Text>
                  </View>
                </View>
              </Card>
            </View>
          </View>

          {/* Recent activity */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Atividade recente</Text>
              <TouchableOpacity onPress={handleViewAllActivity} style={styles.seeAll}>
                <Text style={styles.seeAllText}>Ver tudo</Text>
                <Ionicons name="chevron-forward-outline" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.activityList}>
              {DEMO_ACTIVITY.map((item) => (
                <Card key={item.id} variant="outlined" style={styles.activityCard}>
                  <View style={styles.activityCardContent}>
                    <View
                      style={[
                        styles.activityIcon,
                        { backgroundColor: `${item.color}20` },
                      ]}
                    >
                      <Ionicons name={item.icon} size={22} color={item.color} />
                    </View>
                    <View style={styles.activityText} style={{ flex: 1 }}>
                      <Text style={styles.activityTitle}>{item.title}</Text>
                      <Text style={styles.activityDescription}>{item.description}</Text>
                    </View>
                    <Text style={styles.activityTime}>{formatTimeAgo(item.timestamp)}</Text>
                  </View>
                </Card>
              ))}
            </View>
          </View>

          {/* Demo notice */}
          <View style={styles.demoNotice}>
            <Ionicons name="information-circle-outline" size={18} color={colors.warning} />
            <Text style={styles.demoNoticeText}>
              Modo demonstração — VPN não implementada nesta fase. Botões funcionam para navegação.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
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
    paddingTop: 10,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#94A3B8',
  },
  earningsContainer: {
    alignItems: 'flex-end',
  },
  earningsLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  earningsValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#10B981',
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1677FF',
  },
  mainStatusCard: {
    padding: 24,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  statusIndicatorContainer: {
    flexShrink: 0,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  statusSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
  },
  networkStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    marginVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#263244',
  },
  networkStat: {
    alignItems: 'center',
    flex: 1,
  },
  networkStatValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  networkStatLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  networkStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#263244',
  },
  mainActions: {
    gap: 12,
    marginTop: 8,
  },
  dataCards: {
    flexDirection: 'row',
    gap: 12,
  },
  dataCard: {
    flex: 1,
    padding: 20,
  },
  dataCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  dataCardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  dataCardPeriod: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
  },
  statCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#1A2234',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
  },
  activityList: {
    gap: 10,
  },
  activityCard: {
    padding: 16,
  },
  activityCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  activityText: {
    flex: 1,
    minWidth: 0,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
  },
  activityTime: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 4,
    flexShrink: 0,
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
    marginTop: 20,
  },
  demoNoticeText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#F59E0B',
    flex: 1,
  },
});