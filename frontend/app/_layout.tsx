import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { darkColors } from '../constants/colors';
import { useHealthStore } from '../store/healthStore';
import { useBandStore } from '../store/bandStore';
import { BleManager } from '../services/ble/BleManager';

export default function RootLayout() {
  const initTelemetryListener = useHealthStore((s) => s.initTelemetryListener);
  const connectDevice = useBandStore((s) => s.connectDevice);

  useEffect(() => {
    // Start listening for BLE / Simulator packets
    initTelemetryListener();

    // Auto-connect to simulator/hardware on initial launch for seamless testing
    BleManager.getInstance().connect({
      id: 'MF-BAND-88B2',
      name: 'MYFIT BAND',
      battery: 82,
      firmwareVersion: 'v1.0.0',
      lastSynced: 'Just now',
    });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={darkColors.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: darkColors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="splash" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="health/heart-rate" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="health/spo2" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="health/steps" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="health/sleep" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="health/calories" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="band/scan" options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
        <Stack.Screen name="band/device" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="workout/active" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="workout/summary" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="workout/history" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
