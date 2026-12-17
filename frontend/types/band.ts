export type BandConnectionState = 'disconnected' | 'scanning' | 'connecting' | 'connected';

export interface BandDevice {
  id: string;             // BLE UUID / MAC
  name: string;           // "MYFIT BAND"
  rssi?: number;          // Signal dBm
  battery: number;        // %
  firmwareVersion: string;
  lastSynced: string;
}
