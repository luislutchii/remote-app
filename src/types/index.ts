/**
 * REMOTE Type Definitions
 */

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  createdAt: string;
  isVerified: boolean;
  totalShared: number; // bytes
  totalReceived: number; // bytes
  earnings: number; // in local currency
}

export interface ShareOffer {
  id: string;
  name: string;
  accessCode: string;
  password: string;
  dataLimit: number; // bytes
  duration: number; // minutes
  maxReceivers: number;
  currentReceivers: number;
  isFree: boolean;
  price?: number; // per MB or per session
  status: 'active' | 'pending' | 'expired' | 'disabled';
  createdAt: string;
  expiresAt?: string;
  qrCode?: string;
}

export interface Connection {
  id: string;
  offerId: string;
  offerName: string;
  receiverId: string;
  receiverName: string;
  status: 'connecting' | 'connected' | 'disconnected' | 'failed';
  dataUsed: number; // bytes
  dataLimit: number; // bytes
  startedAt: string;
  endedAt?: string;
  duration: number; // seconds
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface ActivityItem {
  id: string;
  type: 'share_created' | 'share_received' | 'connection_started' | 'connection_ended' | 'payment_received' | 'payment_sent';
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
  icon: string;
  color: string;
}

export interface NetworkStats {
  currentSpeed: number; // Mbps
  latency: number; // ms
  signalStrength: number; // 0-100
  isConnected: boolean;
  connectionType: 'wifi' | 'cellular' | 'ethernet' | 'unknown';
}

export interface AppSettings {
  notifications: boolean;
  darkMode: boolean;
  dataSaver: boolean;
  autoConnect: boolean;
  language: 'pt' | 'en';
  currency: 'AOA' | 'USD' | 'EUR';
  biometricAuth: boolean;
}

export type RootStackParamList = {
  '(auth)': undefined;
  '(tabs)': undefined;
  'onboarding': undefined;
  'splash': undefined;
  'share/create': { draft?: Partial<ShareOffer> };
  'receive/connect': { code?: string };
  'connection/detail': { connectionId: string };
  'profile/settings': undefined;
  'profile/edit': undefined;
};