/**
 * MYFIT Binary BLE Telemetry Packet Parser
 * 
 * -------------------------------------------------------------
 * 11-BYTE COMPACT BINARY PACKET SPECIFICATION:
 * -------------------------------------------------------------
 * Byte 0:    Heart Rate in BPM (uint8, e.g. 76)
 * Byte 1:    SpO2 percentage (uint8, e.g. 98)
 * Byte 2-4:  Cumulative Daily Steps (uint24 Big-Endian, 0..16,777,215)
 * Byte 5-6:  Cumulative Calories in kcal (uint16 Big-Endian, 0..65,535)
 * Byte 7-9:  Distance in Meters (uint24 Big-Endian, e.g. 5600 = 5.6 km)
 * Byte 10:   Battery Level Percentage (uint8, 0..100)
 * -------------------------------------------------------------
 * Total Size: 11 Bytes
 */

export interface ParsedBlePacket {
  heartRate: number;      // BPM
  spo2: number;           // %
  steps: number;          // count
  calories: number;       // kcal
  distanceKm: number;     // km
  battery: number;        // %
  rawHex: string;
  timestamp: string;
}

export class BleParser {
  public static readonly PACKET_LENGTH = 11;

  /**
   * Parse an 11-byte Uint8Array or ArrayBuffer into structured health metrics
   */
  public static parse(buffer: Uint8Array | number[]): ParsedBlePacket {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

    if (bytes.length < this.PACKET_LENGTH) {
      throw new Error(
        `Invalid MYFIT BLE packet length: Expected ${this.PACKET_LENGTH} bytes, received ${bytes.length}`
      );
    }

    // Byte 0: Heart Rate (0 - 255 BPM)
    const heartRate = bytes[0];

    // Byte 1: SpO2 (0 - 100%)
    const spo2 = bytes[1];

    // Bytes 2-4: Steps (24-bit Big-Endian)
    const steps = (bytes[2] << 16) | (bytes[3] << 8) | bytes[4];

    // Bytes 5-6: Calories (16-bit Big-Endian)
    const calories = (bytes[5] << 8) | bytes[6];

    // Bytes 7-9: Distance in meters (24-bit Big-Endian) -> Convert to kilometers
    const distanceMeters = (bytes[7] << 16) | (bytes[8] << 8) | bytes[9];
    const distanceKm = Math.round((distanceMeters / 1000) * 100) / 100;

    // Byte 10: Battery (0 - 100%)
    const battery = Math.min(100, Math.max(0, bytes[10]));

    // Format raw hex string for debugging/telemetry log
    const rawHex = Array.from(bytes.slice(0, 11))
      .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
      .join(' ');

    return {
      heartRate,
      spo2,
      steps,
      calories,
      distanceKm,
      battery,
      rawHex,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Encodes health metrics into an 11-byte binary packet for firmware / simulation
   */
  public static encode(
    heartRate: number,
    spo2: number,
    steps: number,
    calories: number,
    distanceKm: number,
    battery: number
  ): Uint8Array {
    const buffer = new Uint8Array(11);

    // Byte 0: Heart Rate
    buffer[0] = Math.min(255, Math.max(0, Math.round(heartRate)));

    // Byte 1: SpO2
    buffer[1] = Math.min(100, Math.max(0, Math.round(spo2)));

    // Bytes 2-4: Steps (24-bit big endian)
    const clampedSteps = Math.min(0xffffff, Math.max(0, Math.round(steps)));
    buffer[2] = (clampedSteps >> 16) & 0xff;
    buffer[3] = (clampedSteps >> 8) & 0xff;
    buffer[4] = clampedSteps & 0xff;

    // Bytes 5-6: Calories (16-bit big endian)
    const clampedCal = Math.min(0xffff, Math.max(0, Math.round(calories)));
    buffer[5] = (clampedCal >> 8) & 0xff;
    buffer[6] = clampedCal & 0xff;

    // Bytes 7-9: Distance in meters (24-bit big endian)
    const distanceMeters = Math.min(0xffffff, Math.max(0, Math.round(distanceKm * 1000)));
    buffer[7] = (distanceMeters >> 16) & 0xff;
    buffer[8] = (distanceMeters >> 8) & 0xff;
    buffer[9] = distanceMeters & 0xff;

    // Byte 10: Battery
    buffer[10] = Math.min(100, Math.max(0, Math.round(battery)));

    return buffer;
  }

  /**
   * Helper to parse from Base64 string (often returned by BLE libraries)
   */
  public static parseBase64(base64Str: string): ParsedBlePacket {
    // Cross-platform base64 decode
    const binaryStr = typeof atob === 'function' ? atob(base64Str) : Buffer.from(base64Str, 'base64').toString('binary');
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    return this.parse(bytes);
  }
}
