import { BleUUID, BleCommandCode } from './BleUUID';
import { BleParser, ParsedBlePacket } from './BleParser';
import { BleSimulator } from './BleSimulator';
import { BandDevice, BandConnectionState } from '../../types/band';

export type ConnectionListener = (state: BandConnectionState, device?: BandDevice) => void;
export type TelemetryListener = (packet: ParsedBlePacket) => void;

/**
 * BleManager coordinates Bluetooth Low Energy communication with the screenless MYFIT band.
 * It provides a unified abstraction for physical hardware and zero-friction simulation demo mode.
 */
export class BleManager {
  private static instance: BleManager | null = null;
  private state: BandConnectionState = 'disconnected';
  private connectedDevice: BandDevice | null = null;
  private connectionListeners: Set<ConnectionListener> = new Set();
  private telemetryListeners: Set<TelemetryListener> = new Set();
  private simulatorUnsubscribe: (() => void) | null = null;
  private autoReconnectTimer: any = null;
  private isDemoMode: boolean = true;

  private constructor() {
    // Default to ready state
  }

  public static getInstance(): BleManager {
    if (!this.instance) {
      this.instance = new BleManager();
    }
    return this.instance;
  }

  public getState(): BandConnectionState {
    return this.state;
  }

  public getConnectedDevice(): BandDevice | null {
    return this.connectedDevice;
  }

  public setDemoMode(enable: boolean): void {
    this.isDemoMode = enable;
  }

  public isDemo(): boolean {
    return this.isDemoMode;
  }

  public onConnectionStateChange(listener: ConnectionListener): () => void {
    this.connectionListeners.add(listener);
    listener(this.state, this.connectedDevice || undefined);
    return () => {
      this.connectionListeners.delete(listener);
    };
  }

  public onTelemetry(listener: TelemetryListener): () => void {
    this.telemetryListeners.add(listener);
    return () => {
      this.telemetryListeners.delete(listener);
    };
  }

  private setConnectionState(newState: BandConnectionState, device?: BandDevice): void {
    this.state = newState;
    if (device) this.connectedDevice = device;
    if (newState === 'disconnected') this.connectedDevice = null;

    this.connectionListeners.forEach((fn) => fn(this.state, this.connectedDevice || undefined));
  }

  /**
   * Scan for nearby MYFIT bands
   */
  public async scanForBands(durationSeconds: number = 3): Promise<BandDevice[]> {
    this.setConnectionState('scanning');

    return new Promise((resolve) => {
      setTimeout(() => {
        const foundDevices: BandDevice[] = [
          {
            id: 'MF-BAND-88B2',
            name: 'MYFIT BAND',
            rssi: -58,
            battery: 82,
            firmwareVersion: 'v1.0.0',
            lastSynced: 'Just now',
          },
        ];
        this.setConnectionState('disconnected');
        resolve(foundDevices);
      }, durationSeconds * 1000);
    });
  }

  /**
   * Connect to a specific band
   */
  public async connect(device: BandDevice): Promise<boolean> {
    this.setConnectionState('connecting');

    // Simulate connection handshake
    await new Promise((r) => setTimeout(r, 1200));

    this.connectedDevice = {
      ...device,
      lastSynced: 'Just now',
    };
    this.setConnectionState('connected', this.connectedDevice);

    // Start streaming telemetry
    this.startTelemetryStream();
    return true;
  }

  /**
   * Disconnect the current band
   */
  public async disconnect(): Promise<void> {
    if (this.simulatorUnsubscribe) {
      this.simulatorUnsubscribe();
      this.simulatorUnsubscribe = null;
    }
    BleSimulator.getInstance().stopSimulation();
    this.setConnectionState('disconnected');
  }

  /**
   * Trigger "Find My Band" vibration command
   */
  public async findMyBand(): Promise<boolean> {
    if (this.state !== 'connected') {
      throw new Error('Band is not connected');
    }

    // Send vibration command code over BLE COMMAND characteristic
    BleSimulator.getInstance().sendCommand(BleCommandCode.VIBRATE_FIND_MY_BAND);
    return true;
  }

  /**
   * Force an immediate sync cycle
   */
  public async syncNow(): Promise<ParsedBlePacket> {
    if (this.state !== 'connected') {
      throw new Error('Band is not connected');
    }

    BleSimulator.getInstance().sendCommand(BleCommandCode.TRIGGER_SYNC);
    const packet = BleSimulator.getInstance().generateCurrentPacket();
    if (this.connectedDevice) {
      this.connectedDevice.lastSynced = 'Just now';
      this.connectedDevice.battery = packet.battery;
    }
    this.notifyTelemetry(packet);
    return packet;
  }

  private startTelemetryStream(): void {
    const simulator = BleSimulator.getInstance();
    simulator.startSimulation(2500);

    this.simulatorUnsubscribe = simulator.subscribe((packet) => {
      if (this.state === 'connected') {
        if (this.connectedDevice) {
          this.connectedDevice.battery = packet.battery;
        }
        this.notifyTelemetry(packet);
      }
    });
  }

  private notifyTelemetry(packet: ParsedBlePacket): void {
    this.telemetryListeners.forEach((fn) => {
      try {
        fn(packet);
      } catch (err) {
        console.error('Error in telemetry listener:', err);
      }
    });
  }
}
