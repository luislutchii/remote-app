/**
 * REMOTE History Screen
 * Activity history with filtering and detailed views
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
  RefreshControl,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../../hooks/useTheme';
import Card from '../../components/Card';
import Header from '../../components/Header';
import StatusIndicator from '../../components/StatusIndicator';
import ConsumptionIndicator from '../../components/ConsumptionIndicator';
import EmptyState from '../../components/EmptyState';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo activity data
const DEMO_ACTIVITY = [
  {
    id: '1',
    type: 'connection_started' as const,
    title: 'Conexão iniciada',
    description: 'Maria Silva conectou-se à sua partilha "Casa João"',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    icon: 'wifi-outline',
    color: '#10B981',
    metadata: { offerName: 'Casa João', receiverName: 'Maria Silva', dataLimit: 5 * 1024 * 1024 * 1024 },
  },
  {
    id: '2',
    type: 'share_created' as const,
    title: 'Nova partilha criada',
    description: 'Partilha "Escritório" criada com limite de 10 GB',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    icon: 'add-circle-outline',
    color: '#1677FF',
    metadata: { offerName: 'Escritório', dataLimit: 10 * 1024 * 1024 * 1024, duration: 480 },
  },
  {
    id: '3',
    type: 'payment_received' as const,
    title: 'Pagamento recebido',
    description: 'R$ 12,50 por 2.1 GB compartilhados',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    icon: 'cash-outline',
    color: '#10B981',
    metadata: { amount: 12.50, dataAmount: 2.1 * 1024 * 1024 * 1024, offerName: 'Casa João' },
  },
  {
    id: '4',
    type: 'connection_ended' as const,
    title: 'Conexão finalizada',
    description: 'Pedro Santos desconectou-se após 45 min — 1.2 GB usados',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    icon: 'wifi-off-outline',
    color: '#94A3B8',
    metadata: { offerName: 'Casa João', receiverName: 'Pedro Santos', duration: 2700, dataUsed: 1.2 * 1024 * 1024 * 1024 },
  },
  {
    id: '5',
    type: 'share_created' as const,
    title: 'Nova partilha criada',
    description: 'Partilha "Viagem SP" criada — gratuita por 3 horas',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    icon: 'add-circle-outline',
    color: '#1677FF',
    metadata: { offerName: 'Viagem SP', dataLimit: 3 * 1024 * 1024 * 1024, duration: 180, isFree: true },
  },
  {
    id: '6',
    type: 'payment_sent' as const,
    title: 'Pagamento enviado',
    description: 'R$ 25,00 por 5 GB na partilha "Escritório Central"',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    icon: 'card-outline',
    color: '#F59E0B',
    metadata: { amount: 25.00, dataAmount: 5 * 1024 * 1024 * 1024, offerName: 'Escritório Central' },
  },
  {
    id: '7',
    type: 'connection_started' as const,
    title: 'Conexão iniciada',
    description: 'Você conectou-se à partilha "Café Central"',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    icon: 'wifi-outline',
    color: '#10B981',
    metadata: { offerName: 'Café Central', ownerName: 'Café Central', dataLimit: 2 * 1024 * 1024 * 1024 },
  },
  {
    id: '8',
    type: 'connection_ended' as const,
    title: 'Conexão finalizada',
    description: 'Desconectado de "Café Central" após 1h 20min — 850 MB usados',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 98).toISOString(),
    icon: 'wifi-off-outline',
    color: '#94A3B8',
    metadata: { offerName: 'Café Central', duration: 4800, dataUsed: 850 * 1024 * 1024 },
  },
];

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todas', icon: 'list-outline' },
  { id: 'shares', label: 'Partilhas', icon: 'share-social-outline' },
  { id: 'connections', label: 'Conexões', icon: 'wifi-outline' },
  { id: 'payments', label: 'Pagamentos', icon: 'cash-outline' },
];

export default function HistoryScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();

  const [filter, setFilter] = useState<'all' | 'shares' | 'connections' | 'payments'>('all');
    const [refreshing, setRefreshing] = useState(false);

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
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const filteredActivity = DEMO_ACTIVITY.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'shares') return item.type === 'share_created';
    if (filter === 'connections') return item.type === 'connection_started' || item.type === 'connection_ended';
    if (filter === 'payments') return item.type === 'payment_received' || item.type === 'payment_sent';
    return true;
  });

  const formatTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Agora mesmo';
    if (diffMins < 60) return `${diffMins}min atrás`;
    if (diffHours < 24) return `${diffHours}h atrás`;
    if (diffDays < 7) return `${diffDays}d atrás`;
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatFullDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const renderActivityItem = (item: typeof DEMO_ACTIVITY[0]) => {
    const isPayment = item.type === 'payment_received' || item.type === 'payment_sent';
    const isConnection = item.type === 'connection_started' || item.type === 'connection_ended';
    const isShare = item.type === 'share_created';

    return (
      <TouchableOpacity
        key={item.id}
        onPress={() => router.push(`/connection/detail?id=${item.id}`)}
        style={styles.activityItem}
        activeOpacity={0.8}
      >
        <View style={styles.activityIconContainer}>
          <View
            style={[
              styles.activityIcon,
              { backgroundColor: `${item.color}20` },
            ]}
          >
            <Ionicons name={item.icon} size={22} color={item.color} />
          </View>
        </View>

        <View style={[styles.activityContent, { flex: 1 }]}>
          <View style={styles.activityHeader}>
            <Text style={styles.activityTitle}>{item.title}</Text>
            <Text style={styles.activityTime}>{formatTimeAgo(item.timestamp)}</Text>
          </View>
          <Text style={styles.activityDescription}>{item.description}</Text>

          {/* Metadata details */}
          {item.metadata && (
            <View style={styles.activityMeta}>
              {isShare && item.metadata.offerName && (
                <View style={styles.metaRow}>
                  <Ionicons name="text-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.metadata.offerName}</Text>
                </View>
              )}
              {isShare && item.metadata.dataLimit && (
                <View style={styles.metaRow}>
                  <Ionicons name="download-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>
                    Limite: {formatBytes(item.metadata.dataLimit)}
                  </Text>
                </View>
              )}
              {isShare && item.metadata.duration && (
                <View style={styles.metaRow}>
                  <Ionicons name="timer-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>
                    Duração: {Math.floor(item.metadata.duration / 60)}h
                  </Text>
                </View>
              )}
              {isConnection && item.metadata.receiverName && (
                <View style={styles.metaRow}>
                  <Ionicons name="person-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.metadata.receiverName}</Text>
                </View>
              )}
              {isConnection && item.metadata.ownerName && (
                <View style={styles.metaRow}>
                  <Ionicons name="person-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{item.metadata.ownerName}</Text>
                </View>
              )}
              {isConnection && item.metadata.dataUsed && (
                <View style={styles.metaRow}>
                  <Ionicons name="analytics-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>
                    Dados: {formatBytes(item.metadata.dataUsed)}
                  </Text>
                </View>
              )}
              {isConnection && item.metadata.duration && (
                <View style={styles.metaRow}>
                  <Ionicons name="timer-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>
                    Tempo: {Math.floor(item.metadata.duration / 60)}min
                  </Text>
                </View>
              )}
              {isPayment && item.metadata.amount && (
                <View style={styles.metaRow}>
                  <Ionicons name={item.type === 'payment_received' ? 'cash-outline' : 'card-outline'} size={14} color={item.color} />
                  <Text style={[
                    styles.metaText,
                    { color: item.type === 'payment_received' ? colors.success : colors.warning, fontWeight: '600' },
                  ]}>
                    {item.type === 'payment_received' ? '+' : '-'}
                    {formatCurrency(item.metadata.amount)}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

        <Ionicons name="chevron-forward-outline" size={20} color={colors.textDisabled} />
      </TouchableOpacity>
    );
  };

  if (filteredActivity.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={animatedStyle}>
          <Header
            title="Atividade"
            subtitle="Histórico de conexões"
            leftAction={{
              icon: 'chevron-back',
              onPress: () => router.back(),
              accessibilityLabel: 'Voltar',
            }}
          />
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={colors.primary}
                progressBackgroundColor={colors.surface}
              />
            }
          >
            <EmptyState
              variant={filter === 'shares' ? 'noShares' : filter === 'connections' ? 'noHistory' : 'noHistory'}
              style={{ marginTop: 100 }}
            />
          </ScrollView>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Header
          title="Atividade"
          subtitle={`${filteredActivity.length} registro${filteredActivity.length !== 1 ? 's' : ''}`}
          leftAction={{
            icon: 'chevron-back',
            onPress: () => router.back(),
            accessibilityLabel: 'Voltar',
          }}
          rightActions={[
            { icon: 'filter-outline', onPress: () => {}, accessibilityLabel: 'Filtrar' },
          ]}
        />

        {/* Filter tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
          style={styles.filterScroll}
        >
          {FILTER_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.id}
              onPress={() => setFilter(option.id as any)}
              style={[
                styles.filterTab,
                filter === option.id && styles.filterTabActive,
              ]}
            >
              <Ionicons
                name={option.icon}
                size={18}
                color={filter === option.id ? colors.primary : colors.textMuted}
              />
              <Text style={[
                styles.filterTabText,
                filter === option.id && styles.filterTabTextActive,
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={colors.primary}
              progressBackgroundColor={colors.surface}
            />
          }
        >
          {filteredActivity.map(renderActivityItem)}

          {/* Demo notice */}
          <View style={styles.demoNotice}>
            <Ionicons name="information-circle-outline" size={18} color={colors.warning} />
            <Text style={styles.demoNoticeText}>
              Modo demonstração — Dados simulados para preview da interface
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
  filterScroll: {
    borderBottomWidth: 1,
    borderBottomColor: '#263244',
  },
  filterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#263244',
  },
  filterTabActive: {
    backgroundColor: '#1677FF20',
    borderColor: '#1677FF',
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
  },
  filterTabTextActive: {
    color: '#1677FF',
    fontWeight: '600',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: '#111827',
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#263244',
  },
  activityIconContainer: {
    flexShrink: 0,
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityContent: {
    flex: 1,
    minWidth: 0,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    flex: 1,
    marginRight: 8,
  },
  activityTime: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    flexShrink: 0,
  },
  activityDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: '#94A3B8',
    marginBottom: 8,
    lineHeight: 20,
  },
  activityMeta: {
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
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