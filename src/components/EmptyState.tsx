/**
 * REMOTE Empty State Component
 * Consistent empty state patterns across the app
 */

import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, TextStyle, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useTextStyles, useSpacing, useComponentSizes } from '../hooks/useTheme';
import Button from './Button';

export type EmptyStateVariant = 'default' | 'noConnection' | 'noHistory' | 'noShares' | 'noReceived' | 'error' | 'offline';

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  illustration?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

const variantConfig = {
  default: {
    icon: 'cloud-offline-outline',
    title: 'Nada por aqui',
    message: 'Não há conteúdo para mostrar no momento.',
  },
  noConnection: {
    icon: 'wifi-off-outline',
    title: 'Sem conexões ativas',
    message: 'Você ainda não compartilhou ou recebeu internet.\nToque nos botões abaixo para começar.',
  },
  noHistory: {
    icon: 'time-outline',
    title: 'Histórico vazio',
    message: 'Suas conexões anteriores aparecerão aqui.',
  },
  noShares: {
    icon: 'share-social-outline',
    title: 'Nenhuma partilha criada',
    message: 'Crie sua primeira partilha de internet\ne ganhe recompensas por compartilhar.',
  },
  noReceived: {
    icon: 'download-outline',
    title: 'Nenhuma conexão recebida',
    message: 'Insira um código de acesso para\nconectar-se a uma partilha disponível.',
  },
  error: {
    icon: 'alert-circle-outline',
    title: 'Algo deu errado',
    message: 'Não foi possível carregar os dados.\nTente novamente mais tarde.',
  },
  offline: {
    icon: 'cloud-offline-outline',
    title: 'Você está offline',
    message: 'Verifique sua conexão com a internet\ne tente novamente.',
  },
} as const;

const EmptyState = ({
  variant = 'default',
  title,
  message,
  actionLabel,
  onAction,
  actionVariant = 'primary',
  illustration,
  style,
  testID,
}: EmptyStateProps) => {
  const colors = useColors();
  const textStyles = useTextStyles();
  const spacing = useSpacing();
  const componentSizes = useComponentSizes();

  const config = variantConfig[variant];

  const displayTitle = title || config.title;
  const displayMessage = message || config.message;
  const displayIllustration = illustration || (
    <Ionicons name={config.icon} size={componentSizes.icon['3xl']} color={colors.textMuted} />
  );

  const containerStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[8],
    backgroundColor: colors.background,
    ...style,
  };

  const contentStyle: ViewStyle = {
    alignItems: 'center',
    maxWidth: 320,
  };

  const titleStyle: TextStyle = {
    ...textStyles.headlineMedium,
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing[4],
    marginBottom: spacing[2],
  };

  const messageStyle: TextStyle = {
    ...textStyles.bodyMedium,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: textStyles.bodyMedium.lineHeight ? textStyles.bodyMedium.lineHeight * 1.2 : undefined,
  };

  return (
    <View style={containerStyle} testID={testID}>
      <View style={contentStyle}>
        <View
          style={{
            width: componentSizes.icon['3xl'] * 1.5,
            height: componentSizes.icon['3xl'] * 1.5,
            borderRadius: componentSizes.icon['3xl'] * 0.75,
            backgroundColor: colors.surface,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: spacing[3],
          }}
        >
          {displayIllustration}
        </View>
        <Text style={titleStyle}>{displayTitle}</Text>
        <Text style={messageStyle}>{displayMessage}</Text>
        {actionLabel && onAction && (
          <Button
            title={actionLabel}
            variant={actionVariant}
            size="md"
            onPress={onAction}
            style={{ marginTop: spacing[5], minWidth: 200 }}
            testID={`${testID}-action`}
          />
        )}
      </View>
    </View>
  );
};

export default EmptyState;