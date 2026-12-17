import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useBandStore } from '../../store/bandStore';
import { darkColors } from '../../constants/colors';

interface BandStatusProps {
  showName?: boolean;
  interactive?: boolean;
}

export const BandStatus: React.FC<BandStatusProps> = ({ showName = false, interactive = true }) => {
  const router = useRouter();
  const { connected, connectionState, deviceName } = useBandStore();

  const getStatusColor = () => {
    if (connected) return darkColors.success;
    if (connectionState === 'connecting' || connectionState === 'scanning') return darkColors.secondaryAccent;
    return darkColors.textMuted;
  };

  const getLabel = () => {
    if (connected) return 'Connected';
    if (connectionState === 'connecting') return 'Connecting...';
    if (connectionState === 'scanning') return 'Scanning...';
    return 'Disconnected';
  };

  const content = (
    <View style={styles.container}>
      <View style={[styles.dotWrapper, { backgroundColor: `${getStatusColor()}20` }]}>
        <View style={[styles.dot, { backgroundColor: getStatusColor() }]} />
      </View>
      <Text style={styles.statusText}>{showName ? `${deviceName} • ${getLabel()}` : getLabel()}</Text>
    </View>
  );

  if (interactive) {
    return (
      <TouchableOpacity
        onPress={() => router.push('/band/device')}
        activeOpacity={0.7}
        accessibilityLabel={`Band status: ${getLabel()}`}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(21, 31, 49, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  dotWrapper: {
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    color: darkColors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
});
