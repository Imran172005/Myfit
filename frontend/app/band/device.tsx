import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { Header } from '../../components/common/Header';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { SecondaryButton } from '../../components/common/SecondaryButton';
import { BatteryIndicator } from '../../components/common/BatteryIndicator';
import { useBandStore } from '../../store/bandStore';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function BandDeviceScreen() {
  const router = useRouter();
  const {
    connected,
    deviceName,
    battery,
    lastSync,
    firmware,
    syncNow,
    findMyBand,
    disconnectDevice,
    isDemoMode,
    toggleDemoMode,
  } = useBandStore();

  const [syncing, setSyncing] = useState(false);
  const [vibrating, setVibrating] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    await syncNow();
    setTimeout(() => {
      setSyncing(false);
      Alert.alert('Synchronized', 'All health telemetry updated successfully from MYFIT band.');
    }, 600);
  };

  const handleFindMyBand = async () => {
    setVibrating(true);
    await findMyBand();
    Alert.alert('Band Alert Triggered', 'Vibrating physical MYFIT band for 5 seconds...');
    setTimeout(() => setVibrating(false), 2000);
  };

  const handleDisconnect = async () => {
    Alert.alert(
      'Disconnect Band',
      'Are you sure you want to disconnect your screenless MYFIT band?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Disconnect',
          style: 'destructive',
          onPress: async () => {
            await disconnectDevice();
            router.replace('/band/scan');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Device" showBack />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Device Hero Card */}
        <View style={styles.heroCard}>
          <LinearGradient
            colors={['#141D30', '#0E1624']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            <View style={styles.bandIllustration}>
              <Ionicons name="watch" size={56} color={darkColors.secondaryAccent} />
            </View>

            <Text style={styles.bandName}>{deviceName}</Text>

            {/* Connection Status Pill */}
            <View style={styles.statusPill}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: connected ? darkColors.success : darkColors.danger },
                ]}
              />
              <Text style={styles.statusText}>
                {connected ? 'Connected via BLE' : 'Disconnected'}
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Device Telemetry Specs */}
        <View style={styles.specsSection}>
          <View style={styles.specItem}>
            <View style={styles.specIcon}>
              <Ionicons name="battery-charging-outline" size={20} color={darkColors.secondaryAccent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.specLabel}>Battery</Text>
              <Text style={styles.specValue}>{battery}%</Text>
            </View>
            <BatteryIndicator percentage={battery} showText={false} size="large" />
          </View>

          <View style={styles.specItem}>
            <View style={styles.specIcon}>
              <Ionicons name="sync-outline" size={20} color={darkColors.primaryAccent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.specLabel}>Last Synced</Text>
              <Text style={styles.specValue}>{lastSync}</Text>
            </View>
          </View>

          <View style={styles.specItem}>
            <View style={styles.specIcon}>
              <Ionicons name="hardware-chip-outline" size={20} color={darkColors.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.specLabel}>Firmware Version</Text>
              <Text style={styles.specValue}>{firmware}</Text>
            </View>
            <View style={styles.latestBadge}>
              <Text style={styles.latestBadgeText}>Up to date</Text>
            </View>
          </View>
        </View>

        {/* Demo Mode Notice Banner */}
        <View style={styles.demoModeCard}>
          <View style={styles.demoModeRow}>
            <Ionicons name="flask-outline" size={20} color={darkColors.secondaryAccent} />
            <Text style={styles.demoModeTitle}>
              {isDemoMode ? 'Hardware Simulation Mode (Active)' : 'Physical BLE Mode'}
            </Text>
          </View>
          <Text style={styles.demoModeText}>
            Generating continuous 11-byte sensor packets matching hardware telemetry specs.
          </Text>
          <SecondaryButton
            title={isDemoMode ? 'Switch to Real BLE Scan' : 'Switch to Demo Mode'}
            onPress={toggleDemoMode}
            style={{ marginTop: 8 }}
          />
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <PrimaryButton
            title="Sync Now"
            onPress={handleSync}
            loading={syncing}
            icon={<Ionicons name="refresh-outline" size={18} color="#FFFFFF" />}
          />

          <SecondaryButton
            title="Find My Band (Vibrate)"
            onPress={handleFindMyBand}
            disabled={!connected || vibrating}
            icon={<Ionicons name="radio-outline" size={18} color={darkColors.textPrimary} />}
          />

          <SecondaryButton
            title="Disconnect"
            onPress={handleDisconnect}
            textStyle={{ color: darkColors.danger }}
            icon={<Ionicons name="power-outline" size={18} color={darkColors.danger} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroCard: {
    marginHorizontal: 20,
    marginVertical: 12,
    borderRadius: BorderRadius.cardLarge,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: darkColors.border,
  },
  gradient: {
    padding: 24,
    alignItems: 'center',
  },
  bandIllustration: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(0, 217, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0, 217, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  bandName: {
    color: darkColors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    marginTop: 10,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    color: darkColors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  specsSection: {
    marginHorizontal: 20,
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginVertical: 8,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.04)',
    gap: 12,
  },
  specIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specLabel: {
    color: darkColors.textSecondary,
    fontSize: 12,
  },
  specValue: {
    color: darkColors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  latestBadge: {
    backgroundColor: 'rgba(53, 208, 127, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  latestBadgeText: {
    color: darkColors.success,
    fontSize: 11,
    fontWeight: '600',
  },
  demoModeCard: {
    marginHorizontal: 20,
    marginVertical: 10,
    backgroundColor: 'rgba(0, 217, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(0, 217, 255, 0.2)',
    borderRadius: BorderRadius.card,
    padding: 16,
  },
  demoModeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  demoModeTitle: {
    color: darkColors.secondaryAccent,
    fontSize: 14,
    fontWeight: '700',
  },
  demoModeText: {
    color: darkColors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  actions: {
    marginHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
});
