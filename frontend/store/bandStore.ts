import { create } from 'zustand';
import { BandConnectionState, BandDevice } from '../types/band';
import { BleManager } from '../services/ble/BleManager';

interface BandState {
  connected: boolean;
  connectionState: BandConnectionState;
  deviceId: string;
  deviceName: string;
  battery: number;
  lastSync: string;
  firmware: string;
  signalStrength: string;
  isScanning: boolean;
  discoveredDevices: BandDevice[];
  isDemoMode: boolean;

  // Actions
  setConnectionState: (state: BandConnectionState) => void;
  setBattery: (battery: number) => void;
  setLastSync: (lastSync: string) => void;
  scanForDevices: () => Promise<BandDevice[]>;
  connectDevice: (device: BandDevice) => Promise<boolean>;
  disconnectDevice: () => Promise<void>;
  findMyBand: () => Promise<boolean>;
  syncNow: () => Promise<void>;
  toggleDemoMode: () => void;
}

export const useBandStore = create<BandState>((set, get) => ({
  connected: true, // Auto-connect default for smooth demo UX
  connectionState: 'connected',
  deviceId: 'MF-BAND-88B2',
  deviceName: 'MYFIT BAND',
  battery: 82,
  lastSync: 'Just now',
  firmware: 'v1.0.0',
  signalStrength: 'Excellent',
  isScanning: false,
  discoveredDevices: [],
  isDemoMode: true,

  setConnectionState: (state) =>
    set({
      connectionState: state,
      connected: state === 'connected',
    }),

  setBattery: (battery) => set({ battery }),
  setLastSync: (lastSync) => set({ lastSync }),

  scanForDevices: async () => {
    set({ isScanning: true });
    try {
      const devices = await BleManager.getInstance().scanForBands(2.5);
      set({ discoveredDevices: devices, isScanning: false });
      return devices;
    } catch {
      set({ isScanning: false });
      return [];
    }
  },

  connectDevice: async (device) => {
    set({ connectionState: 'connecting' });
    try {
      const success = await BleManager.getInstance().connect(device);
      if (success) {
        set({
          connected: true,
          connectionState: 'connected',
          deviceId: device.id,
          deviceName: device.name,
          battery: device.battery,
          lastSync: 'Just now',
        });
      }
      return success;
    } catch {
      set({ connectionState: 'disconnected', connected: false });
      return false;
    }
  },

  disconnectDevice: async () => {
    await BleManager.getInstance().disconnect();
    set({
      connected: false,
      connectionState: 'disconnected',
    });
  },

  findMyBand: async () => {
    return await BleManager.getInstance().findMyBand();
  },

  syncNow: async () => {
    const packet = await BleManager.getInstance().syncNow();
    set({
      lastSync: 'Just now',
      battery: packet.battery,
    });
  },

  toggleDemoMode: () => {
    const next = !get().isDemoMode;
    BleManager.getInstance().setDemoMode(next);
    set({ isDemoMode: next });
  },
}));
