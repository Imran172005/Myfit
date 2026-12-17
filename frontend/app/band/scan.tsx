import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkColors } from '../../constants/colors';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useBandStore } from '../../store/bandStore';
import { BandDevice } from '../../types/band';
import { BorderRadius } from '../../constants/spacing';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Path } from 'react-native-svg';

export default function BandScanScreen() {
  const router = useRouter();
  const { isScanning, scanForDevices, connectDevice, connected } = useBandStore();
  const [devices, setDevices] = useState<BandDevice[]>([]);
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [connectedSuccess, setConnectedSuccess] = useState(false);

  const handleStartScan = async () => {
    const found = await scanForDevices();
    setDevices(found);
  };

  const handleSelectDevice = async (device: BandDevice) => {
    setConnectingId(device.id);
    const success = await connectDevice(device);
    setConnectingId(null);
    if (success) {
      setConnectedSuccess(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.replace('/(tabs)')}>
          <Ionicons name="close" size={24} color={darkColors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Large Bluetooth Radar Animation */}
        <View style={styles.radarContainer}>
          <View style={[styles.radarWave, styles.radarWave3]} />
          <View style={[styles.radarWave, styles.radarWave2]} />
          <View style={[styles.radarWave, styles.radarWave1]} />
          <View style={styles.radarCenter}>
            <Svg width={40} height={40} viewBox="0 0 24 24" fill="none">
              <Path
                d="M7 7L17 17L12 22V2L17 7L7 17"
                stroke={connectedSuccess ? darkColors.success : darkColors.secondaryAccent}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        </View>

        <Text style={styles.title}>
          {connectedSuccess ? 'Band Connected ✓' : 'Connect Your MYFIT Band'}
        </Text>
        <Text style={styles.subtitle}>
          {connectedSuccess
            ? 'Your screenless wearable is linked and transmitting live biometric telemetry.'
            : 'Make sure your MYFIT band is charged and nearby.'}
        </Text>

        {/* Device List or Empty State */}
        {devices.length > 0 && !connectedSuccess ? (
          <View style={styles.deviceList}>
            <Text style={styles.listHeader}>Nearby Devices</Text>
            {devices.map((d) => (
              <TouchableOpacity
                key={d.id}
                style={styles.deviceItem}
                activeOpacity={0.7}
                onPress={() => handleSelectDevice(d)}
                disabled={connectingId !== null}
              >
                <View style={styles.deviceInfo}>
                  <View style={styles.deviceIconCircle}>
                    <Ionicons name="watch-outline" size={22} color={darkColors.secondaryAccent} />
                  </View>
                  <View>
                    <Text style={styles.deviceName}>{d.name}</Text>
                    <Text style={styles.deviceSub}>
                      Battery: {d.battery}% • Signal: Excellent
                    </Text>
                  </View>
                </View>

                {connectingId === d.id ? (
                  <ActivityIndicator size="small" color={darkColors.primaryAccent} />
                ) : (
                  <View style={styles.connectPill}>
                    <Text style={styles.connectPillText}>Connect</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
      </View>

      <View style={styles.footer}>
        {connectedSuccess ? (
          <PrimaryButton
            title="Continue"
            onPress={() => router.replace('/(tabs)')}
          />
        ) : (
          <PrimaryButton
            title={isScanning ? 'Scanning...' : 'Scan for Bands'}
            onPress={handleStartScan}
            loading={isScanning}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkColors.background,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingVertical: 10,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: darkColors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  radarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 220,
    height: 220,
    marginBottom: 28,
  },
  radarWave: {
    position: 'absolute',
    borderRadius: 9999,
    borderWidth: 1,
  },
  radarWave3: {
    width: 220,
    height: 220,
    borderColor: 'rgba(108, 99, 255, 0.1)',
    backgroundColor: 'rgba(108, 99, 255, 0.02)',
  },
  radarWave2: {
    width: 160,
    height: 160,
    borderColor: 'rgba(0, 217, 255, 0.2)',
    backgroundColor: 'rgba(0, 217, 255, 0.04)',
  },
  radarWave1: {
    width: 110,
    height: 110,
    borderColor: 'rgba(0, 217, 255, 0.35)',
  },
  radarCenter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: darkColors.card,
    borderWidth: 2,
    borderColor: darkColors.secondaryAccent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: darkColors.secondaryAccent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    color: darkColors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: darkColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 8,
    paddingHorizontal: 20,
  },
  deviceList: {
    width: '100%',
    marginTop: 28,
  },
  listHeader: {
    color: darkColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: darkColors.card,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: darkColors.border,
    padding: 14,
    marginBottom: 10,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deviceIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceName: {
    color: darkColors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  deviceSub: {
    color: darkColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  connectPill: {
    backgroundColor: darkColors.primaryAccent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  connectPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    paddingBottom: 32,
  },
});
