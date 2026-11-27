/**
 * REMOTE Tabs Layout
 * Main tab navigation with bottom tabs
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { useColors } from '../../hooks/useTheme';
import BottomNavigation from '../../components/BottomNavigation';

export default function TabsLayout() {
  const colors = useColors();

  const tabs = [
    { name: 'index', label: 'Início', icon: 'home-outline', focusedIcon: 'home' },
    { name: 'share', label: 'Partilhar', icon: 'share-social-outline', focusedIcon: 'share-social' },
    { name: 'receive', label: 'Receber', icon: 'download-outline', focusedIcon: 'download' },
    { name: 'history', label: 'Atividade', icon: 'time-outline', focusedIcon: 'time' },
    { name: 'profile', label: 'Perfil', icon: 'person-outline', focusedIcon: 'person' },
  ];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 72,
          paddingBottom: 0,
        },
        tabBarItemStyle: {
          flex: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
        }}
      />
      <Tabs.Screen
        name="share"
        options={{
          title: 'Partilhar',
        }}
      />
      <Tabs.Screen
        name="receive"
        options={{
          title: 'Receber',
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Atividade',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
        }}
      />
    </Tabs>
  );
}