import AsyncStorage from '@react-native-async-storage/async-storage';
import { ParsedBlePacket } from '../ble/BleParser';
import { healthApi } from './health';

const QUEUE_KEY = '@myfit_sync_queue';

export class SyncQueue {
  private static isSyncing = false;

  public static async enqueue(packet: ParsedBlePacket): Promise<void> {
    try {
      const existing = await this.getQueue();
      existing.push(packet);
      // Keep queue bounded to last 100 packets
      const trimmed = existing.slice(-100);
      await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(trimmed));
    } catch (e) {
      console.error('Failed to enqueue telemetry:', e);
    }
  }

  public static async getQueue(): Promise<ParsedBlePacket[]> {
    try {
      const raw = await AsyncStorage.getItem(QUEUE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public static async flush(): Promise<void> {
    if (this.isSyncing) return;
    this.isSyncing = true;

    try {
      const queue = await this.getQueue();
      if (queue.length === 0) {
        this.isSyncing = false;
        return;
      }

      // Try sending latest packet
      const latest = queue[queue.length - 1];
      const result = await healthApi.syncTelemetry(latest);
      if (result) {
        // Successfully synced with backend, clear queue
        await AsyncStorage.removeItem(QUEUE_KEY);
      }
    } catch {
      // Backend unavailable, retain queue for next attempt
    } finally {
      this.isSyncing = false;
    }
  }
}
