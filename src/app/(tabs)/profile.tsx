/**
 * REMOTE Profile Screen
 * User profile, settings, and account management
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
  Alert,
  Switch,
} , Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useDurations, useEasings } from '../../hooks/useTheme';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Button from '../../components/Button';
import StatusIndicator from '../../components/StatusIndicator';
import ConsumptionIndicator from '../../components/ConsumptionIndicator';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Demo user data
const DEMO_USER = {
  id: 'user_123',
  name: 'João Silva',
  email: 'joao@email.com',
  phone: '+244 9XX XXX XXX',
  avatar: null,
  createdAt: '2024-01-15T10:30:00Z',
  isVerified: true,
  totalShared: 15.2 * 1024 * 1024 * 1024, // 15.2 GB
  totalReceived: 8.7 * 1024 * 1024 * 1024, // 8.7 GB
  earnings: 1245.50,
  rating: 4.8,
  totalConnections: 47,
};

const SETTINGS_SECTIONS = [
  {
    id: 'account',
    title: 'Conta',
    items: [
      { id: 'edit_profile', label: 'Editar perfil', icon: 'person-outline', action: 'edit_profile' },
      { id: 'security', label: 'Segurança e login', icon: 'lock-closed-outline', action: 'security' },
      { id: 'verification', label: 'Verificação de identidade', icon: 'shield-checkmark-outline', action: 'verification' },
    ],
  },
  {
    id: 'preferences',
    title: 'Preferências',
    items: [
      { id: 'notifications', label: 'Notificações', icon: 'notifications-outline', action: 'notifications', hasSwitch: true },
      { id: 'dark_mode', label: 'Modo escuro', icon: 'moon-outline', action: 'dark_mode', hasSwitch: true },
      { id: 'data_saver', label: 'Economia de dados', icon: 'download-outline', action: 'data_saver', hasSwitch: true },
      { id: 'auto_connect', label: 'Conexão automática', icon: 'wifi-outline', action: 'auto_connect', hasSwitch: true },
      { id: 'language', label: 'Idioma', icon: 'language-outline', action: 'language', value: 'Português (AO)' },
      { id: 'currency', label: 'Moeda', icon: 'cash-outline', action: 'currency', value: 'AOA (Kwanza)' },
    ],
  },
  {
    id: 'app',
    title: 'Aplicativo',
    items: [
      { id: 'help', label: 'Ajuda e suporte', icon: 'help-circle-outline', action: 'help' },
      { id: 'terms', label: 'Termos de uso', icon: 'document-text-outline', action: 'terms' },
      { id: 'privacy', label: 'Política de privacidade', icon: 'shield-outline', action: 'privacy' },
      { id: 'about', label: 'Sobre o REMOTE', icon: 'information-circle-outline', action: 'about' },
    ],
  },
  {
    id: 'danger',
    title: '',
    items: [
      { id: 'logout', label: 'Sair da conta', icon: 'log-out-outline', action: 'logout', destructive: true },
      { id: 'delete', label: 'Excluir conta', icon: 'trash-outline', action: 'delete', destructive: true },
    ],
  },
];

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const durations = useDurations();
  const easings = useEasings();

  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    dataSaver: false,
    autoConnect: false,
  });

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

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleSettingPress = (action: string) => {
    switch (action) {
      case 'edit_profile':
        router.push('/(tabs)/profile/edit');
        break;
      case 'security':
        Alert.alert('Segurança', 'Funcionalidade em desenvolvimento');
        break;
      case 'verification':
        Alert.alert('Verificação', 'Funcionalidade em desenvolvimento');
        break;
      case 'notifications':
      case 'dark_mode':
      case 'data_saver':
      case 'auto_connect':
        // Handled by switch
        break;
      case 'language':
        Alert.alert('Idioma', 'Funcionalidade em desenvolvimento');
        break;
      case 'currency':
        Alert.alert('Moeda', 'Funcionalidade em desenvolvimento');
        break;
      case 'help':
        Alert.alert('Ajuda', 'Funcionalidade em desenvolvimento');
        break;
      case 'terms':
        Alert.alert('Termos', 'Funcionalidade em desenvolvimento');
        break;
      case 'privacy':
        Alert.alert('Privacidade', 'Funcionalidade em desenvolvimento');
        break;
      case 'about':
        Alert.alert('Sobre', 'REMOTE v1.0.0\nDesenvolvido por Lutchi Enterprise Systems');
        break;
      case 'logout':
        Alert.alert(
          'Sair da conta',
          'Tem certeza que deseja sair?',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Sair', style: 'destructive', onPress: () => router.replace('/(auth)/login') },
          ]
        );
        break;
      case 'delete':
        Alert.alert(
          'Excluir conta',
          'Esta ação é irreversível. Todos os seus dados serão permanentemente removidos.',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Excluir', style: 'destructive', onPress: () => Alert.alert('Confirmado', 'Conta excluída (demo)') },
          ]
        );
        break;
    }
  };

  // Type for settings items
type SettingItem = typeof SETTINGS_SECTIONS[number]['items'][number];

const handleSwitchChange = (key: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const renderSettingItem = (item: SettingItem, sectionId: string) => {
    const isDestructive = item.destructive === true;
    const hasSwitch = item.hasSwitch === true;
    const switchKey = item.id;

    return (
      <TouchableOpacity
        key={item.id}
        onPress={() => !hasSwitch && handleSettingPress(item.action)}
        style={[
          styles.settingItem,
          isDestructive && styles.settingItemDestructive,
        ]}
        activeOpacity={hasSwitch ? 1 : 0.8}
      >
        <View style={styles.settingIconContainer}>
          <Ionicons
            name={item.icon}
            size={22}
            color={isDestructive ? colors.error : colors.textSecondary}
          />
        </View>

        <View style={styles.settingContent} style={{ flex: 1 }}>
          <Text style={[
            styles.settingLabel,
            isDestructive && styles.settingLabelDestructive,
          ]}>
            {item.label}
          </Text>
          {item.value && (
            <Text style={styles.settingValue}>{item.value}</Text>
          )}
        </View>

        {hasSwitch ? (
          <Switch
            value={settings[switchKey as keyof typeof settings] || false}
            onValueChange={(value) => handleSwitchChange(switchKey, value)}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.textInverse}
            style={styles.settingSwitch}
          />
        ) : (
          <Ionicons
            name="chevron-forward-outline"
            size={20}
            color={isDestructive ? colors.error : colors.textDisabled}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Header
          title="Perfil"
          subtitle="Configurações da conta"
          rightActions={[
            { icon: 'settings-outline', onPress: () => {}, accessibilityLabel: 'Configurações avançadas' },
          ]}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Profile Header Card */}
          <Card variant="elevated" style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{DEMO_USER.name.charAt(0)}</Text>
                </View>
                {DEMO_USER.isVerified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="checkmark-sharp" size={14} color={colors.textInverse} />
                  </View>
                )}
              </View>

              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{DEMO_USER.name}</Text>
                <Text style={styles.profileEmail}>{DEMO_USER.email}</Text>
                <View style={styles.profileMeta}>
                  <View style={styles.metaItem}>
                    <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.metaText}>Membro desde {formatDate(DEMO_USER.createdAt)}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Ionicons name="star-outline" size={14} color={colors.warning} />
                    <Text style={styles.metaText}>{DEMO_USER.rating} · {DEMO_USER.totalConnections} conexões</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.profileStats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{formatBytes(DEMO_USER.totalShared)}</Text>
                <Text style={styles.statLabel}>Partilhados</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{formatBytes(DEMO_USER.totalReceived)}</Text>
                <Text style={styles.statLabel}>Recebidos</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{formatCurrency(DEMO_USER.earnings)}</Text>
                <Text style={styles.statLabel}>Ganhos</Text>
              </View>
            </View>
          </Card>

          {/* Settings Sections */}
          {SETTINGS_SECTIONS.map(section => (
            <View key={section.id} style={styles.settingsSection}>
              {section.title && (
                <Text style={styles.settingsSectionTitle}>{section.title}</Text>
              )}
              <Card variant="outlined" style={styles.settingsCard}>
                {section.items.map(item => renderSettingItem(item, section.id))}
              </Card>
            </View>
          ))}

          {/* App version */}
          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>REMOTE v1.0.0 (build 1)</Text>
            <Text style={styles.versionSubtext}>
              Modo demonstração — VPN não implementada nesta fase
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
  profileCard: {
    padding: 20,
    marginBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    flexShrink: 0,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#1677FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#080B12',
  },
  profileInfo: {
    flex: 1,
    minWidth: 0,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: '400',
    color: '#94A3B8',
    marginBottom: 12,
  },
  profileMeta: {
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#263244',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#263244',
  },
  settingsSection: {
    marginBottom: 20,
  },
  settingsSectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  settingsCard: {
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#263244',
  },
  settingItemDestructive: {
    backgroundColor: '#EF444410',
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1A2234',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
    minWidth: 0,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  settingLabelDestructive: {
    color: '#EF4444',
  },
  settingValue: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
  },
  settingSwitch: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#263244',
    marginTop: 8,
  },
  versionText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    fontWeight: '400',
    color: '#F59E0B',
  },
});