import { BleParser, ParsedBlePacket } from './BleParser';
import { BleCommandCode } from './BleUUID';

export type BlePacketCallback = (packet: ParsedBlePacket) => void;
export type BleCommandCallback = (command: BleCommandCode, extra?: any) => void;

/**
 * BleSimulator creates realistic hardware streaming packets for MYFIT
 * when physical nRF52832 hardware is not yet in proximity.
 * Follows specification Section 56 (Demo Mode).
 */
export class BleSimulator {
  private static instance: BleSimulator | null = null;
  private intervalTimer: any = null;
  private listeners: Set<BlePacketCallback> = new Set();
  private commandListeners: Set<BleCommandCallback> = new Set();

  // Current simulation state
  private heartRate = 76;
  private spo2 = 98;
  private steps = 7842;
  private calories = 1820;
  private distanceKm = 5.6;
  private battery = 82;
  private isWorkoutActive = false;

  private constructor() {}

  public static getInstance(): BleSimulator {
    if (!this.instance) {
      this.instance = new BleSimulator();
    }
    return this.instance;
  }

  public startSimulation(intervalMs: number = 2500): void {
    if (this.intervalTimer) return;

    this.intervalTimer = setInterval(() => {
      this.tick();
    }, intervalMs);
  }

  public stopSimulation(): void {
    if (this.intervalTimer) {
      clearInterval(this.intervalTimer);
      this.intervalTimer = null;
    }
  }

  public setWorkoutMode(active: boolean): void {
    this.isWorkoutActive = active;
  }

  public subscribe(callback: BlePacketCallback): () => void {
    this.listeners.add(callback);
    // Send immediate initial packet
    const current = this.generateCurrentPacket();
    callback(current);

    return () => {
      this.listeners.delete(callback);
    };
  }

  public onCommand(callback: BleCommandCallback): () => void {
    this.commandListeners.add(callback);
    return () => {
      this.commandListeners.delete(callback);
    };
  }

  public sendCommand(code: BleCommandCode, extra?: any): void {
    this.commandListeners.forEach((fn) => fn(code, extra));
  }

  private tick(): void {
    if (this.isWorkoutActive) {
      // Elevated workout heart rate: 130 - 155 BPM
      const hrDelta = Math.floor(Math.random() * 7) - 3;
      this.heartRate = Math.min(160, Math.max(128, this.heartRate + hrDelta));

      // Fast step increments
      this.steps += Math.floor(Math.random() * 8) + 12;
      this.calories += 1;
      this.distanceKm += 0.015;
    } else {
      // Resting / regular day variance: 72 - 82 BPM
      const hrDelta = Math.floor(Math.random() * 5) - 2;
      this.heartRate = Math.min(84, Math.max(70, this.heartRate + hrDelta));

      // Occasional step increment
      if (Math.random() > 0.4) {
        this.steps += Math.floor(Math.random() * 4) + 1;
        this.distanceKm += 0.001;
      }
      if (this.steps % 50 === 0) {
        this.calories += 1;
      }
    }

    // Stable SpO2: 97 - 99%
    if (Math.random() > 0.8) {
      this.spo2 = Math.random() > 0.5 ? 98 : 99;
    }

    const packet = this.generateCurrentPacket();
    this.listeners.forEach((callback) => {
      try {
        callback(packet);
      } catch (err) {
        console.error('Error in BleSimulator callback:', err);
      }
    });
  }

  public generateCurrentPacket(): ParsedBlePacket {
    // Generate binary 11-byte array first to ensure 100% parser fidelity
    const binary = BleParser.encode(
      this.heartRate,
      this.spo2,
      this.steps,
      this.calories,
      this.distanceKm,
      this.battery
    );
    return BleParser.parse(binary);
  }
}
